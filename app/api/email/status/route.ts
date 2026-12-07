import { NextResponse } from "next/server";
import { emailEnabled } from "@/lib/email/send";

export const dynamic = "force-dynamic";

/** Whether "Email me my result" should be shown. True once RESEND_API_KEY is set in Vercel. */
export function GET() {
  return NextResponse.json({ enabled: emailEnabled() }, { headers: { "Cache-Control": "no-store" } });
}
