import type { QuizDefinition, QuizResult } from "@/lib/funnel/types";

const SITE = "https://www.oopscupid.com";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * The email she asked for: her free result, a link back to it, and (only if
 * she ticked the box) a button to confirm she wants new quizzes and the
 * occasional offer. It's a transactional email: nothing else is sold in it
 * beyond one plain line about the optional scorecard.
 */
export function resultEmail(opts: { quiz: QuizDefinition; result: QuizResult; slug: string; confirmUrl?: string }) {
  const { quiz, result, slug, confirmUrl } = opts;
  const name = quiz.shortName ?? quiz.title;
  const link = `${SITE}/${slug}?utm_source=email&utm_medium=result`;
  const subject = `Your result: ${result.title}`;
  const price = `€${quiz.unlock.price.toFixed(2)}`;

  const text = [
    `Here's your result from the "${name}" quiz on OopsCupid.`,
    "",
    `${result.title} (${result.label})`,
    "",
    result.blurb,
    "",
    result.summary,
    "",
    `Back to your result: ${link}`,
    `(It opens on the phone or browser you took the quiz on. Anywhere else, it takes 2 minutes to retake.)`,
    "",
    `Want the full picture? ${quiz.unlock.name} is ${price}, one payment, with a 7-day refund.`,
    ...(confirmUrl
      ? ["", "You also asked for new quizzes and the occasional offer. To confirm, open this link:", confirmUrl, "If you didn't ask, ignore this and you won't hear from us again."]
      : []),
    "",
    "You're getting this because you asked for your result at oopscupid.com.",
    `Privacy: ${SITE}/privacy`,
  ].join("\n");

  const p = (s: string, style = "") => `<p style="margin:0 0 14px;font-size:16px;line-height:1.55;color:#1A1033;${style}">${s}</p>`;
  const button = (href: string, label: string, bg: string, fg: string) =>
    `<a href="${esc(href)}" style="display:inline-block;background:${bg};color:${fg};font-weight:800;font-size:16px;text-decoration:none;padding:12px 22px;border-radius:999px;border:2px solid #1A1033">${esc(label)}</a>`;

  const html = `<!doctype html><html><body style="margin:0;background:#FFF4FA;padding:24px 12px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif">
<div style="max-width:560px;margin:0 auto;background:#ffffff;border:2px solid #1A1033;border-radius:22px;padding:24px">
${p(`Here's your result from the “${esc(name)}” quiz.`, "color:#1A1033b3")}
<p style="margin:0 0 4px;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#FF4FA3">${esc(result.label)}</p>
<h1 style="margin:0 0 14px;font-size:28px;line-height:1.15;color:#1A1033">${esc(result.title)}</h1>
${p(esc(result.blurb), "font-weight:700")}
${p(esc(result.summary))}
<div style="margin:20px 0">${button(link, "Back to my result", "#FF4FA3", "#ffffff")}</div>
${p("It opens on the phone or browser you took the quiz on. Anywhere else, it takes 2 minutes to retake.", "font-size:13px;color:#1A1033a6")}
${p(`Want the full picture? <strong>${esc(quiz.unlock.name)}</strong> is ${price}, one payment, with a 7-day refund.`, "font-size:14px")}
${
  confirmUrl
    ? `<div style="margin:22px 0 6px;padding:16px;border-radius:16px;background:#FFE68A;border:2px solid #1A1033">
${p("You also asked for new quizzes and the occasional offer. Tap to confirm:", "font-weight:700")}
<div style="margin:8px 0 10px">${button(confirmUrl, "Yes, sign me up", "#1A1033", "#ffffff")}</div>
${p("If you didn't ask, ignore this and you won't hear from us again.", "font-size:13px;margin:0")}
</div>`
    : ""
}
<hr style="border:none;border-top:1px solid #1A103322;margin:22px 0 14px">
${p(`You're getting this because you asked for your result at oopscupid.com. <a href="${SITE}/privacy" style="color:#1A1033">Privacy</a>`, "font-size:12px;color:#1A103399;margin:0")}
</div></body></html>`;

  return { subject, html, text };
}
