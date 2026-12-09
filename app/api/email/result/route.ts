import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { emailEnabled, sendEmail } from "@/lib/email/send";
import { buildResultMail } from "@/lib/email/content";
import { resultEmail } from "@/lib/email/resultEmail";
import { signEmailToken } from "@/lib/email/token";

export const dynamic = "force-dynamic";

/**
 * The email pop-up after every quiz on the site (Dec 7): 12-question quizzes
 * (kind "funnel"), 40-second checklists ("tick"), which-type quizzes ("type")
 * and the long tests ("test").
 *
 * Only ever sends our own text: lib/email/content.ts looks the quiz and result
 * up from their ids (a long test's result name is checked to be a short plain
 * name), so this can't be used to send anything else. Limited
 * to 3 emails an hour per address and 10 per IP (stored as hashes in the
 * RestoreAttempt table), so nobody can flood someone else's inbox.
 *
 * Joining the list is single opt-in (owner's call, Dec 7): newsletter=true sets
 * marketingConsent at once, no confirm step. Outside the UK/EU the pop-up says so
 * under the button; in the UK/EU it is her own unticked box. Every email to
 * someone on the list carries a one-tap unsubscribe link.
 */
const PER_EMAIL = 3;
const PER_IP = 10;
const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;
const hash = (s: string) => crypto.createHash("sha256").update(s).digest("hex");

async function overLimit(emailKey: string, ipKey: string): Promise<boolean> {
  try {
    const rows = await prisma.$queryRaw<{ key: string; n: bigint }[]>`
      SELECT "key", count(*) AS n FROM "RestoreAttempt"
      WHERE "at" > now() - interval '1 hour' AND "key" IN (${emailKey}, ${ipKey})
      GROUP BY "key"`;
    const n = (k: string) => Number(rows.find((r) => r.key === k)?.n ?? 0);
    if (n(emailKey) >= PER_EMAIL || n(ipKey) >= PER_IP) return true;
    await prisma.$executeRaw`INSERT INTO "RestoreAttempt" ("key") VALUES (${emailKey}), (${ipKey})`;
    return false;
  } catch (e) {
    console.error("[email/result] rate limit unavailable", e instanceof Error ? e.message : e);
    return true; // no database, no sending
  }
}

export async function POST(req: NextRequest) {
  if (!emailEnabled()) return NextResponse.json({ error: "Email isn't available right now." }, { status: 503 });
  const body = (await req.json().catch(() => null)) as
    | { email?: unknown; kind?: unknown; quiz?: unknown; result?: unknown; count?: unknown; title?: unknown; newsletter?: unknown }
    | null;
  const email = typeof body?.email === "string" ? body.email.trim().toLowerCase().slice(0, 254) : "";
  const newsletter = body?.newsletter === true;

  if (!EMAIL.test(email)) return NextResponse.json({ error: "Please check your email address." }, { status: 400 });
  const content = buildResultMail(body ?? {});
  if (!content) return NextResponse.json({ error: "Unknown quiz or result." }, { status: 400 });
  const slug = content.slug;

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (await overLimit(`email-result:${hash(email)}`, `email-ip:${hash(ip)}`)) {
    return NextResponse.json({ error: "That's a few emails in a row. Please try again in an hour." }, { status: 429 });
  }

  let onList = false;
  try {
    // confirmedAt = when she joined the list (the column predates single opt-in).
    const join = newsletter ? { marketingConsent: true, confirmedAt: new Date(), unsubscribedAt: null } : {};
    const lead = await prisma.lead.upsert({
      where: { email },
      update: { quizType: slug, quizAt: new Date(), ...join },
      create: { email, quizType: slug, quizAt: new Date(), ...join },
      select: { marketingConsent: true, unsubscribedAt: true },
    });
    onList = lead.marketingConsent && !lead.unsubscribedAt;
  } catch (e) {
    console.error("[email/result] could not save", e instanceof Error ? e.message : e);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }

  const unsubscribeUrl = onList
    ? `https://www.oopscupid.com/api/email/unsubscribe?t=${encodeURIComponent(signEmailToken("unsubscribe", email))}`
    : undefined;
  const mail = resultEmail(content, { unsubscribeUrl, buyToken: content.offer ? signEmailToken("buy", email) : undefined });
  // No List-Unsubscribe header here: this is the one email she asked for, and that
  // header is what marks a message as a newsletter for Gmail's Promotions tab. Her
  // unsubscribe link is in the footer. The list's own emails must carry the header.
  const ok = await sendEmail({ to: email, ...mail });
  if (!ok) return NextResponse.json({ error: "We couldn't send it just now. Please try again in a minute." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
