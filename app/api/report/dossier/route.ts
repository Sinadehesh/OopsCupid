import { NextRequest, NextResponse } from "next/server";
import { ACCESS_COOKIE, readAccessToken } from "@/lib/stripe/access";
import { REPORT_BUILDERS } from "@/lib/report/builders";
import { isReportKey } from "@/lib/report/reportKeys";

export const dynamic = "force-dynamic";

const NO_STORE = { "Cache-Control": "private, no-store" };

/**
 * POST { report, raw }: build a paid report from her saved quiz result.
 *
 * The access cookie is checked before anything else, so the report text
 * only ever leaves the server for someone who has paid for it. Nothing is
 * stored: the result is used to build the report and then forgotten.
 */
export async function POST(req: NextRequest) {
  const claims = readAccessToken(req.cookies.get(ACCESS_COOKIE)?.value);
  if (!claims?.premiumReport) {
    return NextResponse.json({ error: "locked" }, { status: 403, headers: NO_STORE });
  }

  if (Number(req.headers.get("content-length") ?? 0) > 200_000) {
    return NextResponse.json({ error: "too large" }, { status: 413, headers: NO_STORE });
  }

  let body: { report?: unknown; raw?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "bad request" }, { status: 400, headers: NO_STORE });
  }
  if (!isReportKey(body.report) || !body.raw || typeof body.raw !== "object") {
    return NextResponse.json({ error: "bad request" }, { status: 400, headers: NO_STORE });
  }

  try {
    const dossier = REPORT_BUILDERS[body.report](body.raw);
    return NextResponse.json({ dossier }, { headers: NO_STORE });
  } catch {
    // Usually a result saved by an older version of the quiz.
    return NextResponse.json({ error: "unreadable" }, { status: 422, headers: NO_STORE });
  }
}
