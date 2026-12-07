import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { readEmailToken } from "@/lib/email/token";

export const dynamic = "force-dynamic";

/** The "Yes, sign me up" button in the result email: the only thing that sets marketingConsent. */
export async function GET(req: NextRequest) {
  const email = readEmailToken("confirm", req.nextUrl.searchParams.get("t"));
  const to = (done: string) => NextResponse.redirect(new URL(`/email-preferences?done=${done}`, "https://www.oopscupid.com"), 303);
  if (!email) return to("invalid");
  try {
    const now = new Date();
    await prisma.lead.upsert({
      where: { email },
      update: { marketingConsent: true, confirmedAt: now, unsubscribedAt: null },
      create: { email, quizType: "newsletter", marketingConsent: true, confirmedAt: now },
    });
    return to("confirmed");
  } catch (e) {
    console.error("[email/confirm]", e instanceof Error ? e.message : e);
    return to("error");
  }
}
