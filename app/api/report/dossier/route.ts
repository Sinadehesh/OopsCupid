import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, readAccessToken } from "@/lib/stripe/access";
import { REPORT_BUILDERS, teaserOf } from "@/lib/report/builders";
import { isReportKey } from "@/lib/report/reportKeys";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };

/**
 * POST { report, raw, mode? }: build a report from her saved quiz result.
 *
 * mode "full" (the default) is the paid report: the access cookie is
 * checked before anything else, so its text only ever leaves the server
 * for someone who has paid. mode "teaser" is the free summary shown on the
 * result page: score, band, profile and dimension scores, plus real counts
 * of what the full report contains. Nothing is stored either way: the
 * result is used to build the page and then forgotten.
 */
export async function POST(req: NextRequest) {
  if (Number(req.headers.get("content-length") ?? 0) > 200_000) {
    return NextResponse.json({ error: "too large" }, { status: 413, headers: NO_STORE });
  }

  let body: { report?: unknown; raw?: unknown; mode?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad request" }, { status: 400, headers: NO_STORE });
  }
  if (!isReportKey(body.report) || !body.raw || typeof body.raw !== "object") {
    return NextResponse.json({ error: "bad request" }, { status: 400, headers: NO_STORE });
  }

  const teaser = body.mode === "teaser";
  if (!teaser) {
    const claims = readAccessToken(req.cookies.get(ACCESS_COOKIE)?.value);
    if (!claims?.premiumReport) {
      return NextResponse.json({ error: "locked" }, { status: 403, headers: NO_STORE });
    }
  }

  try {
    const dossier = REPORT_BUILDERS[body.report](body.raw);
    return NextResponse.json(teaser ? { teaser: teaserOf(dossier) } : { dossier }, { headers: NO_STORE });
  } catch {
    // Usually a result saved by an older version of the quiz.
    return NextResponse.json({ error: "unreadable" }, { status: 422, headers: NO_STORE });
  }
}
