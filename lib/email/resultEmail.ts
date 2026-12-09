import type { ResultMail } from "@/lib/email/content";

export const SITE = "https://www.oopscupid.com";

export const INK = "#1A1033";
export const SOFT = "#4A4060";
export const MUTED = "#7A7290";
export const PINK = "#E8358C";
export const SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
export const SERIF = "Georgia,'Times New Roman',Times,serif";

export const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export const tag = (url: string, medium: string) => `${url}${url.includes("?") ? "&" : "?"}utm_source=email&utm_medium=${medium}`;

export const p = (html: string, style = "") =>
  `<p style="margin:0 0 16px;font-family:${SANS};font-size:16px;line-height:1.6;color:${INK};${style}">${html}</p>`;

/**
 * The email someone asks for from the pop-up after a quiz.
 *
 * Written to read like a note from a person, not a newsletter, because that
 * is what Gmail sorts into Primary rather than Promotions (Dec 7: the
 * designed version with a coloured offer card landed in Promotions). So: a
 * white page, plain paragraphs, few links, one button, a sign-off that
 * invites a reply (replies go to hello@, which forwards to the owner), and no
 * List-Unsubscribe header on this one. Someone on the list still gets an
 * unsubscribe link in the footer.
 *
 * Contents: her result, a link back to it, and when the quiz has one the paid
 * next step with a buy button that goes straight to checkout.
 */
export function resultEmail(mail: ResultMail, opts: { unsubscribeUrl?: string; buyToken?: string } = {}) {
  const { unsubscribeUrl, buyToken } = opts;
  const back = tag(`${SITE}${mail.path}`, "result");
  const buy = mail.offer ? tag(`${SITE}${mail.offer.buyPath}${buyToken ? `&t=${encodeURIComponent(buyToken)}` : ""}`, "result_buy") : "";
  const preheader = mail.blurb ?? mail.summary ?? `Your ${mail.quizName} result, saved for you.`;
  const listLine = "You'll also get a new quiz like this about once a week, and now and then an offer.";
  const why = unsubscribeUrl
    ? "You're getting this because you asked for your result at oopscupid.com and joined our list."
    : "You're getting this because you asked for your result at oopscupid.com.";

  /* ---------------------------------------------------------------- text */
  const text = [
    "Hi,",
    "",
    `Here's your result from the "${mail.quizName}" quiz.`,
    "",
    ...(mail.label ? [`${mail.label}:`] : []),
    mail.title,
    ...(mail.blurb ? ["", `"${mail.blurb}"`] : []),
    ...(mail.summary ? ["", mail.summary] : []),
    ...(mail.points ?? []).flatMap((x) => ["", `${x.heading}: ${x.text}`]),
    "",
    `Your full result is here: ${back}`,
    ...(mail.offer
      ? [
          "",
          `${mail.offer.kicker} ${mail.offer.pitch ?? ""}`.trim(),
          "",
          `${mail.offer.name} (${mail.offer.price}):`,
          ...mail.offer.bullets.map((b) => `- ${b}`),
          "",
          `${mail.offer.button}: ${buy}`,
          mail.offer.fine,
        ]
      : []),
    "",
    "If anything in your result surprised you, just reply. It comes straight to us.",
    "",
    "Talk soon,",
    "OopsCupid",
    ...(unsubscribeUrl ? ["", listLine] : []),
    "",
    why,
    ...(unsubscribeUrl ? [`Unsubscribe: ${unsubscribeUrl}`] : []),
    `Privacy: ${SITE}/privacy`,
  ].join("\n");

  /* ---------------------------------------------------------------- html */
  const points = (mail.points ?? [])
    .map((x) => p(`<strong>${esc(x.heading)}:</strong> ${esc(x.text)}`, "margin:0 0 10px;font-size:15px"))
    .join("");

  const offer = mail.offer
    ? `
<hr style="border:none;border-top:1px solid #ECE7F2;margin:26px 0 22px">
${p(`<strong>${esc(mail.offer.kicker)}</strong> ${mail.offer.pitch ? esc(mail.offer.pitch) : ""}`)}
${p(`<strong>${esc(mail.offer.name)}</strong> (${esc(mail.offer.price)}) gives you:`, "margin-bottom:8px")}
<ul style="margin:0 0 20px;padding:0 0 0 20px;font-family:${SANS};font-size:15px;line-height:1.55;color:${INK}">
${mail.offer.bullets.map((b) => `<li style="margin:0 0 6px">${esc(b)}</li>`).join("\n")}
</ul>
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${PINK}" style="background:${PINK};border-radius:10px">
<a href="${esc(buy)}" style="display:inline-block;padding:13px 22px;font-family:${SANS};font-size:16px;font-weight:700;color:#ffffff;text-decoration:none;border-radius:10px">${esc(mail.offer.button)}</a>
</td></tr></table>
${p(esc(mail.offer.fine), `font-size:13px;color:${MUTED};margin:12px 0 0`)}`
    : "";

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(mail.subject)}</title></head>
<body style="margin:0;padding:0;background:#ffffff">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(preheader)}&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" style="padding:24px 16px 32px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px"><tr><td>

${p("Hi,")}
${p(`Here's your result from the “${esc(mail.quizName)}” quiz.`)}

${mail.label ? `<p style="margin:22px 0 4px;font-family:${SANS};font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:${PINK}">${esc(mail.label)}</p>` : ""}
<h1 style="margin:${mail.label ? "0" : "22px"} 0 14px;font-family:${SERIF};font-size:28px;line-height:1.2;font-weight:700;color:${INK}">${esc(mail.title)}</h1>
${mail.blurb ? p(`“${esc(mail.blurb)}”`, "font-size:17px;font-weight:600") : ""}
${mail.summary ? p(esc(mail.summary), `color:${SOFT}`) : ""}
${points}
${p(`<a href="${esc(back)}" style="color:${PINK};font-weight:700">See your full result →</a>`, "margin-top:4px")}
${offer}

<div style="height:26px;line-height:26px">&nbsp;</div>
${p("If anything in your result surprised you, just reply. It comes straight to us.")}
${p("Talk soon,<br>OopsCupid")}
${unsubscribeUrl ? p(esc(listLine), `font-size:14px;color:${SOFT}`) : ""}

<p style="margin:26px 0 0;font-family:${SANS};font-size:12px;line-height:1.6;color:${MUTED}">
${esc(why)}<br>
${unsubscribeUrl ? `<a href="${esc(unsubscribeUrl)}" style="color:${MUTED}">Unsubscribe</a> · ` : ""}<a href="${SITE}/privacy" style="color:${MUTED}">Privacy</a>
</p>

</td></tr></table>
</td></tr></table>
</body></html>`;

  return { subject: mail.subject, html, text };
}
