import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, readAccessToken } from "@/lib/stripe/access";
import { isFunnelSlug } from "@/lib/funnel/slugs";
import { PAID } from "@/lib/funnel/paid";

export const dynamic = "force-dynamic";

/**
 * The paid part of a funnel quiz, released only to a buyer.
 *
 * Reads the server-signed httpOnly cookie (the browser cannot forge it):
 * the playbooks need the breakdown for this quiz (or the $19.99 report, or
 * a Quick Read bought on this page before it became a funnel quiz); the
 * script pack needs that quiz's scripts (or the $19.99 report).
 */
export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("slug");
  if (!isFunnelSlug(slug)) return NextResponse.json({ error: "Unknown quiz." }, { status: 404 });

  const claims = readAccessToken(req.cookies.get(ACCESS_COOKIE)?.value);
  const reads = claims?.reads ?? [];
  const breakdown = Boolean(claims && (claims.premiumReport || reads.includes(`${slug}:breakdown`) || reads.includes(slug)));
  const scripts = Boolean(claims && (claims.premiumReport || reads.includes(`${slug}:scripts`)));
  if (!breakdown && !scripts) return NextResponse.json({ error: "Not unlocked." }, { status: 403 });

  const paid = PAID[slug];
  return NextResponse.json(
    { playbooks: breakdown ? paid.playbooks : null, scriptPack: scripts ? paid.scriptPack : null },
    { headers: { "Cache-Control": "private, no-store" } }
  );
}
