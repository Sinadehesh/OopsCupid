import crypto from "node:crypto";
import type { Sku } from "./products";
import { STRIPE_PRODUCTS } from "./products";
import { isFunnelSlug } from "@/lib/funnel/slugs";
import { compareKindOf } from "@/lib/monetization";
import { DECK_READ } from "@/lib/replies/catalogue";
import { manualReturn } from "@/lib/manual/catalogue";

/**
 * ENTITLEMENTS
 *
 * After Stripe confirms a payment we mint a signed token describing what
 * the buyer is allowed to see, and store it in an httpOnly cookie. The
 * premium pages ask the server what the cookie grants, so a visitor
 * cannot unlock a paid report by editing localStorage or the DOM.
 *
 * The signing secret is separate from the Stripe keys so it can be
 * rotated independently (rotating it simply invalidates outstanding
 * access tokens; buyers can re-unlock from their receipt link).
 */

export const ACCESS_COOKIE = "oc_access";
/** What the Hinge Prompt Pack is recorded as in the cookie's reads. */
export const PROMPT_PACK_READ = "prompts:pack";
// A year: long enough to finish every programme and come back to it.
// Browsers cap cookie lifetimes at around 400 days, so "lifetime" access
// is not something a cookie can honestly promise.
const TTL_DAYS = 365;

export interface Entitlements {
  /** Stripe Checkout Session that paid for this. */
  sid: string;
  sku: Sku;
  premiumReport: boolean;
  workbook: boolean;
  coaching: boolean;
  /** Quick tests whose written read has been bought, by slug. */
  reads?: string[];
  /** Unix seconds. */
  exp: number;
}

function secret(): string {
  const s = process.env.ACCESS_TOKEN_SECRET ?? process.env.STRIPE_SECRET_KEY;
  if (!s) {
    throw new Error(
      "ACCESS_TOKEN_SECRET is not set. Add it in the Vercel project's environment variables."
    );
  }
  return s;
}

function sign(payload: string): string {
  return crypto.createHmac("sha256", secret()).update(payload).digest("base64url");
}

/**
 * Purchases add up. This used to mint from the new product alone, so a
 * buyer who owned the $49 bundle and then booked a call lost the bundle:
 * the new cookie replaced the old one. Everything already held is kept,
 * and a read bought on a quick test is added to the list of reads.
 */
export function mintAccessToken(
  sessionId: string,
  sku: Sku,
  existing?: Entitlements | null,
  readSlug?: string
): string {
  const grants = STRIPE_PRODUCTS[sku].grants;
  const reads = new Set(existing?.reads ?? []);
  // A $1.99 guide may only unlock a guide, and an $8.99 read only a test's
  // read: the product decides what the path it was bought from can open.
  if (grants.read && readSlug && readSlug !== DECK_READ) {
    const isGuide = readSlug.startsWith("guides/");
    if ((sku === "guide") === isGuide) reads.add(readSlug);
  }
  // A funnel quiz's breakdown and script pack are recorded as "<slug>:breakdown"
  // and "<slug>:scripts", and only for the funnel quiz page they were bought on,
  // so neither can open a Quick Read, a guide or another quiz.
  // A single programme is recorded as "programmes/<slug>", for the programme
  // page it was bought on (the checkout route only allows live programmes).
  const programme = readSlug?.match(/^workbook\/([a-z0-9-]+)/)?.[1];
  if (grants.programme && programme) reads.add(`programmes/${programme}`);
  if (grants.kit) reads.add(`kits/first-date-kit`);
  if (grants.replyDeck && readSlug === "reply-deck") reads.add(DECK_READ);
  // The Hinge Prompt Pack: one entitlement, whatever answers she writes from.
  if (grants.promptPack) reads.add(PROMPT_PACK_READ);
  // An OopsCupid Private kit: "private/<kit>", only when it was bought on that
  // kit's own page (the checkout route refuses any other page anyway).
  if (grants.privateKit && readSlug === `private/kits/${grants.privateKit}`) reads.add(`private/${grants.privateKit}`);
  if (readSlug && isFunnelSlug(readSlug)) {
    if (grants.breakdown) reads.add(`${readSlug}:breakdown`);
    if (grants.scripts) reads.add(`${readSlug}:scripts`);
  }
  // Compare & Roast: "<slug>:compare", only for a comedy page that sells it.
  if (grants.compare && readSlug && compareKindOf(readSlug)) reads.add(`${readSlug}:compare`);
  // The Owner's Manual: "<quiz>:manual", only when bought on that manual's page.
  // It opens every result of that quiz, so a second try at it isn't a second sale.
  const manual = grants.manual && readSlug ? manualReturn(readSlug) : null;
  if (manual) reads.add(`${manual.slug}:manual`);
  const claims: Entitlements = {
    sid: sessionId,
    sku,
    premiumReport: grants.premiumReport || Boolean(existing?.premiumReport),
    workbook: grants.workbook || Boolean(existing?.workbook),
    coaching: grants.coaching || Boolean(existing?.coaching),
    reads: [...reads].slice(-60),
    exp: Math.floor(Date.now() / 1000) + TTL_DAYS * 24 * 60 * 60,
  };
  const body = Buffer.from(JSON.stringify(claims)).toString("base64url");
  return `${body}.${sign(body)}`;
}

export function readAccessToken(token: string | undefined): Entitlements | null {
  if (!token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;

  // Fail closed, never throw: a missing signing secret must read as "no
  // access", not as a 500 on every page view.
  let expected: string;
  try {
    // Constant-time comparison below, a fast-exit string compare leaks
    // the signature one byte at a time.
    expected = sign(body);
  } catch {
    return null;
  }
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  try {
    const claims = JSON.parse(Buffer.from(body, "base64url").toString()) as Entitlements;
    if (typeof claims.exp !== "number" || claims.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return claims;
  } catch {
    return null;
  }
}

export const ACCESS_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: true,
  sameSite: "lax" as const,
  path: "/",
  maxAge: TTL_DAYS * 24 * 60 * 60,
};

/** Can this visitor use weeks 2-4 of a programme? The Pattern Pass, or that programme on its own. */
export function ownsProgramme(claims: Entitlements | null, slug: string): boolean {
  if (!claims) return false;
  return claims.workbook || Boolean(claims.reads?.includes(`programmes/${slug}`));
}

/** Can this visitor see the written read for a quick test? */
export function canRead(claims: Entitlements | null, slug: string): boolean {
  if (!claims) return false;
  // The $19.99 report unlocks every report on the site, reads included.
  return claims.premiumReport || Boolean(claims.reads?.includes(slug));
}

/** Can this visitor see the whole Hinge Prompt Pack (/api/prompts)? */
export function ownsPromptPack(claims: Entitlements | null): boolean {
  return Boolean(claims?.reads?.includes(PROMPT_PACK_READ));
}

/** Can this visitor open The Owner's Manual for this quiz (/api/manual)? */
export function ownsManual(claims: Entitlements | null, slug: string): boolean {
  return Boolean(claims?.reads?.includes(`${slug}:manual`));
}

/**
 * Does this visitor own an OopsCupid Private kit? Only that kit's own
 * purchase opens it: the $19.99 report and the Pattern Pass do not.
 */
export function ownsPrivateKit(claims: Entitlements | null, slug: string): boolean {
  return Boolean(claims?.reads?.includes(`private/${slug}`));
}
