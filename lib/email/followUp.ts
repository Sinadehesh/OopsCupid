import { funnelQuiz } from "@/lib/funnel/registry";
import { isFunnelSlug, type FunnelSlug } from "@/lib/funnel/slugs";
import { head, money } from "@/lib/email/content";
import { MANUAL_LINES, isManualSlug, makeManualLabel, manualBullets, manualPath } from "@/lib/manual/catalogue";
import { BUCKET_OFFER, priceOf } from "@/lib/pricing";
import { esc, INK, MUTED, p, PINK, SANS, SERIF, SITE, SOFT, tag } from "@/lib/email/resultEmail";

/**
 * FOLLOW-UP EMAILS after a funnel quiz (Panel, Dec 9; docs/growth/PANEL.md).
 *
 * Two emails, only to people on the list who asked for a funnel quiz result
 * and haven't bought anything (app/api/cron/follow-up):
 *   1. Day 3: what the paid breakdown adds, the price, the refund.
 *   2. Day 10: a new quiz that fits the one she took, with the breakdown as a P.S.
 * A joke quiz sells no breakdown (lib/pricing.ts), so its email 1 is about its
 * Owner's Manual, or the 2-player challenge where it has none (Dec 22).
 * The pop-up promises "new quizzes and the odd offer, max 1 a week", so two
 * list emails never go within 7 days of each other. Nothing is sent until
 * MAIL_POSTAL_ADDRESS is set (US CAN-SPAM). No result is stored or used, only
 * the quiz (Lead.quizType), so the words are per quiz, not per verdict.
 *
 * Same look as the result email: a plain note, one button, a reply sign-off.
 */

const DAY = 24 * 60 * 60 * 1000;
/** Days after she asked for her result (Lead.quizAt) that email 1 and email 2 go. */
export const FOLLOW_DAYS = [3, 10] as const;
/** "Max 1 a week": the least time between two list emails. */
export const MIN_GAP_DAYS = 7;
/** Past this many days after the quiz, an email that hasn't gone is skipped (it would read oddly late). */
export const STALE_DAYS = [14, 30] as const;

/** The quiz email 2 suggests, per funnel quiz. Only real fits; none means email 2 isn't sent. */
export const FOLLOW_NEXT: Partial<Record<FunnelSlug, { path: string; title?: string; meta?: string }>> = {
  "is-my-boyfriend-stupid": { path: "/is-he-a-mamas-boy" },
  "is-he-a-mamas-boy": { path: "/is-he-avoidant" },
  "is-he-avoidant": { path: "/partners-attachment-style", title: "What's his attachment style?", meta: "60 questions, about 8 minutes" },
  "is-my-friend-a-pick-me": { path: "/am-i-a-pick-me", title: "Am I a pick-me girl?", meta: "A 40-second checklist" },
};

/** Title and length of the suggested quiz. Funnel quizzes read theirs from the quiz itself. */
export function nextQuizOf(slug: FunnelSlug): { path: string; title: string; meta: string } | null {
  const n = FOLLOW_NEXT[slug];
  if (!n) return null;
  const q = funnelQuiz(n.path.slice(1));
  const title = n.title ?? q?.shortName ?? q?.title;
  const meta = n.meta ?? (q ? `${q.questions.length} questions, about 2 minutes` : undefined);
  return title && meta ? { path: n.path, title, meta } : null;
}

export interface FollowLead {
  quizType: string;
  quizAt: Date | null;
  followQuiz: string | null;
  followStep: number;
  followAt: Date | null;
}

/** Which follow-up (1 or 2) is due for this lead now, or null. A new funnel quiz starts the two over. */
export function dueFollowUp(lead: FollowLead, now: Date): 1 | 2 | null {
  if (!lead.quizAt || !isFunnelSlug(lead.quizType)) return null;
  const sent = lead.followQuiz === lead.quizType ? lead.followStep : 0;
  const next = (sent + 1) as 1 | 2;
  if (next > 2) return null;
  if (next === 2 && !nextQuizOf(lead.quizType)) return null;
  const age = now.getTime() - lead.quizAt.getTime();
  if (age < FOLLOW_DAYS[next - 1] * DAY || age > STALE_DAYS[next - 1] * DAY) return null;
  if (lead.followAt && now.getTime() - lead.followAt.getTime() < MIN_GAP_DAYS * DAY) return null;
  return next;
}

/** One line, plain text, for the footer. */
export function cleanPostal(v: string | undefined): string {
  return (v ?? "").replace(/\s+/g, " ").trim().slice(0, 200);
}

function button(href: string, label: string) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${PINK}" style="background:${PINK};border-radius:10px">
<a href="${esc(href)}" style="display:inline-block;padding:13px 22px;font-family:${SANS};font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:10px">${esc(label)}</a>
</td></tr></table>`;
}

function page(subject: string, preheader: string, body: string) {
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(subject)}</title></head>
<body style="margin:0;padding:0;background:#ffffff">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preheader)}&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="padding:24px 16px 32px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px"><tr><td>
${body}
</td></tr></table>
</td></tr></table>
</body></html>`;
}

const WHY = "You're getting this because you asked for your quiz result at oopscupid.com and joined our list (new quizzes and the odd offer, max 1 a week).";

/** What email 1 is about on a joke quiz, the P.S. of email 2, and the page both open: the manual's own, or her saved result with the challenge on it. */
function comedyPitch(slug: FunnelSlug): { path: string; subject: string; preheader: string; intro: string; bullets: string[]; button: string; fine: string; ps: string; psLink: string } {
  if (isManualSlug(slug)) {
    const she = MANUAL_LINES[slug].who === "she";
    const price = priceOf("ownersManual");
    return {
      path: manualPath(slug),
      subject: `${she ? "She" : "He"} didn't come with a manual`,
      preheader: `Now ${she ? "she" : "he"} does: eight printable pages, made from your answers. ${price}.`,
      intro: `Your answers can also be turned into The Owner's Manual: eight funny printable pages with ${she ? "her" : "his"} name on the cover. Inside:`,
      bullets: manualBullets(slug),
      button: `${makeManualLabel(slug)} · ${price}`,
      fine: "It's made from your answers, so open it on the phone you took the quiz on (anywhere else, take the quiz again first). One payment, no subscription. Not funny? Full refund within 7 days, no questions asked.",
      ps: `P.S. ${she ? "Her" : "His"} Owner's Manual is still there if you want it (${price}, full refund within 7 days).`,
      psLink: "See the cover",
    };
  }
  const roast = `${BUCKET_OFFER.pure_comedy.name} is ${priceOf("compare")}, one payment, with a full refund within 7 days.`;
  return {
    path: `/${slug}`,
    subject: "Would someone else answer the same?",
    preheader: "Send them the same twelve questions. It's free to send.",
    intro: "Here's a good way to check your result: send the same quiz to someone who knows her too. Then you can see:",
    bullets: ["How many answers you two disagreed on", "Which question split you first", `Every other disagreement, side by side and roasted (${priceOf("compare")}, if you want it)`],
    button: "Send the challenge",
    fine: `The button opens your result on the phone you took the quiz on (anywhere else, take the quiz again first). The link you send carries your answers, so you two can compare. Free to send. ${roast}`,
    ps: `P.S. You can still send the last one to a friend and compare answers. ${roast}`,
    psLink: "Open my result",
  };
}

/** Email 1 or 2 for a funnel quiz. Null when the quiz has no email 2. */
export function followUpMail(
  step: 1 | 2,
  slug: FunnelSlug,
  opts: { unsubscribeUrl: string; buyToken: string; postal: string }
): { subject: string; html: string; text: string } | null {
  const quiz = funnelQuiz(slug);
  if (!quiz) return null;
  const short = quiz.shortName ?? quiz.title;
  const unlock = quiz.unlock;
  const price = money(unlock.price);
  const the = unlock.name.replace(/^The /, "the ");
  const back = tag(`${SITE}/${slug}`, `follow${step}`);
  const joke = quiz.bucket === "pure_comedy" ? comedyPitch(slug) : null;
  const buy = joke ? tag(`${SITE}${joke.path}`, `follow${step}`) : tag(`${SITE}/api/email/buy?k=funnel&q=${encodeURIComponent(slug)}&t=${encodeURIComponent(opts.buyToken)}`, `follow${step}_buy`);
  const next = nextQuizOf(slug);
  const postal = cleanPostal(opts.postal);

  const footerText = ["", WHY, `Unsubscribe: ${opts.unsubscribeUrl}`, `Privacy: ${SITE}/privacy`, `OopsCupid, ${postal}`];
  const footerHtml = `<p style="margin:26px 0 0;font-family:${SANS};font-size:12px;line-height:1.6;color:${MUTED}">
${esc(WHY)}<br>
<a href="${esc(opts.unsubscribeUrl)}" style="color:${MUTED}">Unsubscribe</a> · <a href="${SITE}/privacy" style="color:${MUTED}">Privacy</a><br>
OopsCupid, ${esc(postal)}
</p>`;
  const signOff = (line: string) => `<div style="height:22px;line-height:22px">&nbsp;</div>
${p(esc(line))}
${p("Talk soon,<br>OopsCupid")}`;

  if (step === 1) {
    const subject = joke?.subject ?? `The rest of your result: ${short}`;
    const preheader = joke?.preheader ?? `${unlock.name}: what's inside, ${price}, and a 7-day refund.`;
    const intro = joke?.intro ?? `Your free result showed where things stand. ${unlock.name} shows the rest:`;
    const bullets = joke?.bullets ?? unlock.bullets.slice(0, 4).map(head);
    const label = joke?.button ?? `Get ${the} · ${price}`;
    const fine = joke?.fine ?? "One payment, no subscription. It opens on the phone you took the quiz on (anywhere else, retake the quiz and it opens at the end). Not useful? Full refund within 7 days, no questions asked.";
    const later = next ? "Not for you right now? That's fine. Next week we'll send you a new quiz instead." : "That's the only email we'll send about this quiz.";
    const ask = "Got a question before you decide? Just reply. It comes straight to us.";
    const text = [
      "Hi,",
      "",
      `You took the "${quiz.title}" quiz recently. ${intro}`,
      "",
      ...bullets.map((b) => `- ${b}`),
      "",
      `${label}: ${buy}`,
      fine,
      "",
      // A joke quiz's button already opens what her result leads to.
      ...(joke ? [] : [`Your free result should still be on that phone: ${back}`, ""]),
      later,
      "",
      ask,
      "",
      "Talk soon,",
      "OopsCupid",
      ...footerText,
    ].join("\n");
    const html = page(
      subject,
      preheader,
      `${p("Hi,")}
${p(`You took the “${esc(quiz.title)}” quiz recently. ${esc(intro)}`)}
<ul style="margin:0 0 20px;padding:0 0 0 20px;font-family:${SANS};font-size:15px;line-height:1.55;color:${INK}">
${bullets.map((b) => `<li style="margin:0 0 6px">${esc(b)}</li>`).join("\n")}
</ul>
${button(buy, label)}
${p(esc(fine), `font-size:13px;color:${MUTED};margin:12px 0 22px`)}
${joke ? "" : p(`Your free result should still be on that phone: <a href="${esc(back)}" style="color:${PINK};font-weight:700">see my result →</a>`)}
${p(esc(later), `color:${SOFT}`)}
${signOff(ask)}
${footerHtml}`
    );
    return { subject, html, text };
  }

  if (!next) return null;
  const go = tag(`${SITE}${next.path}`, "follow2");
  const subject = `A new quiz for you: ${next.title}`;
  const preheader = `${next.meta}. Free result on screen, no sign-up.`;
  const ps = joke?.ps ?? `P.S. ${unlock.name} is still there if you want it (${price}, full refund within 7 days).`;
  const text = [
    "Hi,",
    "",
    `Since you took the "${quiz.title}" quiz, here's one we think you'll like:`,
    "",
    next.title,
    `${next.meta}. Free result on screen, no sign-up.`,
    "",
    `Take it: ${go}`,
    "",
    "Talk soon,",
    "OopsCupid",
    "",
    `${ps} ${buy}`,
    ...footerText,
  ].join("\n");
  const html = page(
    subject,
    preheader,
    `${p("Hi,")}
${p(`Since you took the “${esc(quiz.title)}” quiz, here's one we think you'll like:`)}
<h1 style="margin:18px 0 8px;font-family:${SERIF};font-size:26px;line-height:1.2;font-weight:700;color:${INK}">${esc(next.title)}</h1>
${p(`${esc(next.meta)}. Free result on screen, no sign-up.`, `color:${SOFT}`)}
${button(go, "Take the quiz →")}
<div style="height:22px;line-height:22px">&nbsp;</div>
${p("Talk soon,<br>OopsCupid")}
${p(`${esc(ps)} <a href="${esc(buy)}" style="color:${PINK};font-weight:700">${joke?.psLink ?? "Get it here"}</a>`, `font-size:14px;color:${SOFT}`)}
${footerHtml}`
  );
  return { subject, html, text };
}
