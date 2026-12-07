import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { readEmailToken } from "@/lib/email/token";

export const dynamic = "force-dynamic";

/** One-click unsubscribe. GET from the link in an email, POST from mail apps' own unsubscribe button. */
async function unsubscribe(req: NextRequest) {
  const email = readEmailToken("unsubscribe", req.nextUrl.searchParams.get("t"));
  if (!email) return null;
  await prisma.lead.updateMany({ where: { email }, data: { marketingConsent: false, unsubscribedAt: new Date() } });
  return email;
}

export async function GET(req: NextRequest) {
  const to = (done: string) => NextResponse.redirect(new URL(`/email-preferences?done=${done}`, "https://www.oopscupid.com"), 303);
  try {
    return to((await unsubscribe(req)) ? "unsubscribed" : "invalid");
  } catch (e) {
    console.error("[email/unsubscribe]", e instanceof Error ? e.message : e);
    return to("error");
  }
}

export async function POST(req: NextRequest) {
  try {
    return (await unsubscribe(req)) ? new NextResponse(null, { status: 200 }) : new NextResponse(null, { status: 400 });
  } catch {
    return new NextResponse(null, { status: 500 });
  }
}
