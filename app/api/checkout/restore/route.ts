import crypto from "crypto";
import { NextRequest, NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe } from "@/lib/stripe/server";
import { STRIPE_PRODUCTS, isSku, type Sku } from "@/lib/stripe/products";
import {
  ACCESS_COOKIE,
  ACCESS_COOKIE_OPTIONS,
  mintAccessToken,
  readAccessToken,
  type Entitlements,
} from "@/lib/stripe/access";
import { provesPurchase, readSlugFor, wasReversed } from "@/lib/stripe/readSlug";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

/**
 * Gets a purchase back on a new device, a new browser, or after cookies
 * were cleared: the buyer gives the email they paid with and either the
 * receipt number from the Stripe receipt or the card's last 4 digits. Stripe is the record, so this works even for sales
 * the webhook never saw.
 *
 * Privacy: whether an email bought anything is sensitive on a site like
 * this, so every miss gets the same answer, and attempts are limited per
 * email and per IP (stored only as hashes).
 */
const NOT_FOUND =
  "We couldn't find a payment with those details. Check the email and the receipt number (or the card's last 4 digits) and try again.";
const PER_EMAIL = 5;
const PER_IP = 15;

const hash = (s: string) => crypto.createHash("sha256").update(s).digest("hex");

async function overLimit(emailKey: string, ipKey: string): Promise<boolean> {
  try {
    await prisma.$executeRaw`DELETE FROM "RestoreAttempt" WHERE "at" < now() - interval '1 day'`;
    const rows = await prisma.$queryRaw<{ key: string; n: bigint }[]>`
      SELECT "key", count(*) AS n FROM "RestoreAttempt"
      WHERE "at" > now() - interval '1 hour' AND "key" IN (${emailKey}, ${ipKey})
      GROUP BY "key"`;
    const n = (k: string) => Number(rows.find((r) => r.key === k)?.n ?? 0);
    if (n(emailKey) >= PER_EMAIL || n(ipKey) >= PER_IP) return true;
    await prisma.$executeRaw`INSERT INTO "RestoreAttempt" ("key") VALUES (${emailKey}), (${ipKey})`;
    return false;
  } catch (e) {
    // No database, no guessing: fail closed.
    console.error("[checkout/restore] rate limit unavailable", e instanceof Error ? e.message : e);
    return true;
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json().catch(() => null)) as { email?: unknown; proof?: unknown } | null;
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const proof = typeof body?.proof === "string" ? body.proof.trim().slice(0, 40) : "";
    const digits = proof.replace(/\D/g, "");
    if (!/^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/.test(email) || !(/^\d{4}$/.test(proof) || digits.length >= 6)) {
      return NextResponse.json(
        { ok: false, error: "Enter the email you paid with, and the receipt number or the card's last 4 digits." },
        { status: 400 }
      );
    }

    const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
    if (await overLimit(`e:${hash(email.toLowerCase())}`, `i:${hash(ip)}`)) {
      return NextResponse.json({ ok: false, error: "Too many tries. Please wait an hour, then try again." }, { status: 429 });
    }

    // Stripe matches the email as it was typed at checkout, so try it as
    // given and in lower case.
    const stripe = getStripe();
    const seen = new Map<string, Stripe.Checkout.Session>();
    for (const e of new Set([email, email.toLowerCase()])) {
      const list = await stripe.checkout.sessions.list({
        customer_details: { email: e },
        status: "complete",
        limit: 100,
        expand: ["data.payment_intent.latest_charge"],
      });
      for (const s of list.data) seen.set(s.id, s);
    }

    const owned = [...seen.values()]
      .filter((s) => s.payment_status === "paid" && isSku(s.metadata?.sku) && !wasReversed(s) && provesPurchase(s, proof))
      .sort((a, b) => a.created - b.created);

    if (owned.length === 0) {
      return NextResponse.json({ ok: false, error: NOT_FOUND }, { status: 404 });
    }

    // Fold every purchase into the cookie this browser already has.
    let claims: Entitlements | null = readAccessToken(req.cookies.get(ACCESS_COOKIE)?.value);
    let token = "";
    for (const s of owned) {
      token = mintAccessToken(s.id, s.metadata!.sku as Sku, claims, readSlugFor(s));
      claims = readAccessToken(token);
    }

    const items = owned.map((s) => ({
      name: STRIPE_PRODUCTS[s.metadata!.sku as Sku].name,
      href: (s.metadata?.returnTo ?? "/").startsWith("/") ? s.metadata!.returnTo ?? "/" : "/",
      programme: s.metadata?.sku === "report-programme" && s.metadata?.programme ? `/workbook/${s.metadata.programme}` : undefined,
    }));
    const res = NextResponse.json({ ok: true, items });
    res.cookies.set(ACCESS_COOKIE, token, ACCESS_COOKIE_OPTIONS);
    return res;
  } catch (err) {
    console.error("[checkout/restore]", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: "Restoring isn't working right now. Please try again in a few minutes." }, { status: 500 });
  }
}
