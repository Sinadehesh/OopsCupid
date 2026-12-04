"use server";

import { cookies } from "next/headers";
import { ACCESS_COOKIE, readAccessToken } from "@/lib/stripe/access";
import { paidBody, paidTaste } from "@/lib/report/paidBodies";
import { isPaidReportKind } from "@/lib/report/paidKinds";

/**
 * Render one of the hand-built paid reports for the visitor asking.
 *
 * The access cookie is checked first; only a buyer gets the rendered
 * report back. The browser sends what the quiz saved on her device, which
 * is used to build this one response and not stored.
 */
export async function renderPaidReport(kind: unknown, saved: unknown) {
  const claims = readAccessToken((await cookies()).get(ACCESS_COOKIE)?.value);
  if (!claims?.premiumReport) return { status: "locked" as const };
  if (!isPaidReportKind(kind) || !saved || typeof saved !== "object") return { status: "error" as const };
  try {
    const node = await paidBody(kind, saved as Record<string, unknown>);
    return node ? { status: "ready" as const, node } : { status: "missing" as const };
  } catch {
    return { status: "unreadable" as const };
  }
}

/**
 * The free taste of a paid report: one real section of her own report,
 * built from what her quiz saved. Free, so no cookie check.
 */
export async function renderTaste(kind: unknown, saved: unknown) {
  if (!isPaidReportKind(kind) || !saved || typeof saved !== "object") return null;
  try {
    return await paidTaste(kind, saved as Record<string, unknown>);
  } catch {
    return null;
  }
}
