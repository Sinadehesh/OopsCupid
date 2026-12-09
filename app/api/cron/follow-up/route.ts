import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { FUNNEL_SLUGS } from "@/lib/funnel/slugs";
import { cleanPostal, dueFollowUp, followUpMail } from "@/lib/email/followUp";
import { emailEnabled, sendEmail } from "@/lib/email/send";
import { signEmailToken } from "@/lib/email/token";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** Resend's free plan sends 100 a day; the result emails need room too. */
const MAX_PER_RUN = 60;

/**
 * DAILY FOLLOW-UP EMAILS (lib/email/followUp.ts), 15:00 UTC by vercel.json
 * (10 am on the US east coast).
 *
 * Off until MAIL_POSTAL_ADDRESS is set in Vercel: US law (CAN-SPAM) needs a
 * postal address in every marketing email. Also off without RESEND_API_KEY.
 * Protected by CRON_SECRET like the purge job. Sends only to people on the
 * list (consent, not unsubscribed) whose last quiz was a funnel quiz, and to
 * nobody who has bought anything. Each email carries a one-tap unsubscribe
 * and the List-Unsubscribe headers. Counts follow1_sent / follow2_sent.
 */
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return NextResponse.json({ error: "Not configured." }, { status: 500 });
  if (req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const postal = cleanPostal(process.env.MAIL_POSTAL_ADDRESS);
  if (!postal) return NextResponse.json({ skipped: "MAIL_POSTAL_ADDRESS is not set" });
  if (!emailEnabled()) return NextResponse.json({ skipped: "RESEND_API_KEY is not set" });

  const now = new Date();
  const leads = await prisma.lead.findMany({
    where: { marketingConsent: true, unsubscribedAt: null, quizAt: { not: null }, quizType: { in: [...FUNNEL_SLUGS] } },
    select: { id: true, email: true, quizType: true, quizAt: true, followQuiz: true, followStep: true, followAt: true },
    orderBy: { quizAt: "asc" },
    take: 1000,
  });
  // Anyone who has bought anything gets no sales emails. Few purchases, so one read.
  const buyers = new Set(
    (await prisma.purchase.findMany({ where: { email: { not: null } }, select: { email: true } })).map((x) => (x.email ?? "").toLowerCase())
  );

  let sent = 0;
  let failed = 0;
  for (const lead of leads) {
    if (sent + failed >= MAX_PER_RUN) break;
    if (buyers.has(lead.email.toLowerCase())) continue;
    const step = dueFollowUp(lead, now);
    if (!step) continue;
    const unsubscribeUrl = `https://www.oopscupid.com/api/email/unsubscribe?t=${encodeURIComponent(signEmailToken("unsubscribe", lead.email))}`;
    const mail = followUpMail(step, lead.quizType as (typeof FUNNEL_SLUGS)[number], {
      unsubscribeUrl,
      buyToken: signEmailToken("buy", lead.email),
      postal,
    });
    if (!mail) continue;
    const ok = await sendEmail({
      to: lead.email,
      ...mail,
      headers: { "List-Unsubscribe": `<${unsubscribeUrl}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
    });
    if (!ok) {
      failed++;
      continue;
    }
    sent++;
    await prisma.lead.update({ where: { id: lead.id }, data: { followQuiz: lead.quizType, followStep: step, followAt: now } });
    await prisma.$executeRaw`
      INSERT INTO "FunnelCount" ("day", "event", "quiz", "source", "n")
      VALUES (CURRENT_DATE, ${`follow${step}_sent`}, ${lead.quizType}, 'email', 1)
      ON CONFLICT ("day", "event", "quiz", "source") DO UPDATE SET "n" = "FunnelCount"."n" + 1`.catch(() => 0);
  }
  return NextResponse.json({ checked: leads.length, sent, failed });
}
