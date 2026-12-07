import type { ResultMail } from "@/lib/email/content";

const SITE = "https://www.oopscupid.com";

const INK = "#1A1033";
const PINK = "#FF4FA3";
const YELLOW = "#FFE68A";
const CREAM = "#FFF8EC";
const BLUSH = "#FFF4FA";
const SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";
const SERIF = "Georgia,'Times New Roman',Times,serif";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const tag = (url: string, medium: string) => `${url}${url.includes("?") ? "&" : "?"}utm_source=email&utm_medium=${medium}`;

/** A button that survives Outlook: the colour sits on the table cell, the link fills it. */
function button(href: string, label: string, o: { bg: string; fg: string; size?: number }) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td align="center" bgcolor="${o.bg}" style="background:${o.bg};border:2px solid ${INK};border-radius:14px">
<a href="${esc(href)}" style="display:block;padding:15px 18px;font-family:${SANS};font-size:${o.size ?? 17}px;line-height:1.25;font-weight:800;color:${o.fg};text-decoration:none;border-radius:14px">${esc(label)}</a>
</td></tr></table>`;
}

const p = (html: string, style = "") =>
  `<p style="margin:0 0 14px;font-family:${SANS};font-size:16px;line-height:1.55;color:${INK};${style}">${html}</p>`;

/**
 * The email someone asks for from the pop-up after a quiz: her result, a way
 * back to it, and (when the quiz has one) the paid next step as a real buy
 * button that goes straight to checkout. If she is on the list it says so and
 * carries a one-tap unsubscribe link.
 */
export function resultEmail(mail: ResultMail, opts: { unsubscribeUrl?: string; buyToken?: string } = {}) {
  const { unsubscribeUrl, buyToken } = opts;
  const back = tag(`${SITE}${mail.path}`, "result");
  const buy = mail.offer ? tag(`${SITE}${mail.offer.buyPath}${buyToken ? `&t=${encodeURIComponent(buyToken)}` : ""}`, "result_buy") : "";
  const preheader = mail.blurb ?? mail.summary ?? `Your ${mail.quizName} result, saved for you.`;

  /* ---------------------------------------------------------------- text */
  const text = [
    `Your result from "${mail.quizName}" on OopsCupid`,
    "",
    ...(mail.label ? [`${mail.label}:`] : []),
    mail.title,
    ...(mail.blurb ? ["", `"${mail.blurb}"`] : []),
    ...(mail.summary ? ["", mail.summary] : []),
    ...(mail.points ?? []).flatMap((x) => ["", `${x.heading}: ${x.text}`]),
    "",
    `Back to your result: ${back}`,
    ...(mail.offer
      ? [
          "",
          mail.offer.kicker.toUpperCase(),
          `${mail.offer.name}, ${mail.offer.price}`,
          ...(mail.offer.pitch ? [mail.offer.pitch] : []),
          ...mail.offer.bullets.map((b) => `+ ${b}`),
          "",
          `${mail.offer.button}: ${buy}`,
          mail.offer.fine,
        ]
      : []),
    ...(unsubscribeUrl ? ["", "You're on the list too: a new quiz like this about once a week, plus the odd offer."] : []),
    "",
    unsubscribeUrl
      ? "You're getting this because you asked for your result at oopscupid.com and joined our list."
      : "You're getting this because you asked for your result at oopscupid.com.",
    ...(unsubscribeUrl ? [`Unsubscribe with one click: ${unsubscribeUrl}`] : []),
    `Privacy: ${SITE}/privacy`,
  ].join("\n");

  /* ---------------------------------------------------------------- html */
  const points = (mail.points ?? [])
    .map(
      (x) => `<tr><td style="padding:0 0 12px">
<p style="margin:0 0 2px;font-family:${SANS};font-size:13px;font-weight:800;letter-spacing:.04em;color:${INK}">${esc(x.heading)}</p>
<p style="margin:0;font-family:${SANS};font-size:15px;line-height:1.5;color:${INK}">${esc(x.text)}</p>
</td></tr>`
    )
    .join("");

  const offer = mail.offer
    ? `<tr><td style="padding:18px 0 0">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${YELLOW}" style="background:${YELLOW};border:2px solid ${INK};border-radius:22px">
<tr><td style="padding:24px 22px 22px">
<p style="margin:0 0 6px;font-family:${SANS};font-size:12px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${INK}">${esc(mail.offer.kicker)}</p>
<h2 style="margin:0 0 10px;font-family:${SERIF};font-size:26px;line-height:1.15;font-weight:700;color:${INK}">${esc(mail.offer.name)}</h2>
${mail.offer.pitch ? p(esc(mail.offer.pitch), "font-size:15px") : ""}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 18px">
${mail.offer.bullets
  .map(
    (b) => `<tr><td width="28" valign="top" style="padding:3px 0 7px;font-family:${SANS};font-size:16px;font-weight:800;color:${PINK}">✓</td>
<td valign="top" style="padding:3px 0 7px;font-family:${SANS};font-size:15px;line-height:1.45;font-weight:600;color:${INK}">${esc(b)}</td></tr>`
  )
  .join("")}
</table>
${button(buy, mail.offer.button, { bg: PINK, fg: "#ffffff", size: 18 })}
<p style="margin:12px 0 0;font-family:${SANS};font-size:12px;line-height:1.5;color:#4A4060">${esc(mail.offer.fine)}</p>
</td></tr></table>
</td></tr>`
    : "";

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${esc(mail.subject)}</title></head>
<body style="margin:0;padding:0;background:${BLUSH}">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:${BLUSH}">${esc(preheader)}&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;&#8199;&#847;</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${BLUSH}" style="background:${BLUSH}"><tr><td align="center" style="padding:26px 12px 34px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px">

<tr><td align="center" style="padding:0 0 18px">
<a href="${tag(SITE, "logo")}" style="text-decoration:none;font-family:${SANS};font-size:26px;font-weight:900;color:${INK}">Oops<span style="font-family:${SERIF};font-style:italic;font-weight:400;color:${PINK}">Cupid</span></a>
</td></tr>

<tr><td>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#ffffff" style="background:#ffffff;border:2px solid ${INK};border-radius:22px">
<tr><td bgcolor="${YELLOW}" style="background:${YELLOW};border-bottom:2px solid ${INK};border-radius:20px 20px 0 0;padding:12px 22px">
<p style="margin:0;font-family:${SANS};font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:${INK}">${esc(mail.quizName)}</p>
</td></tr>
<tr><td style="padding:24px 22px 22px">
${mail.label ? `<p style="margin:0 0 8px"><span style="display:inline-block;border:2px solid ${INK};border-radius:8px;background:${CREAM};padding:3px 9px;font-family:${SANS};font-size:12px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:${INK}">${esc(mail.label)}</span></p>` : ""}
<h1 style="margin:6px 0 14px;font-family:${SERIF};font-size:32px;line-height:1.1;font-weight:700;color:${INK}">${esc(mail.title)}</h1>
${mail.blurb ? p(`“${esc(mail.blurb)}”`, "font-size:18px;font-weight:700;line-height:1.45") : ""}
${mail.summary ? p(esc(mail.summary), "color:#4A4060") : ""}
${points ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:6px 0 8px;border-top:1px solid #E6E0EE"><tr><td style="height:14px;line-height:14px">&nbsp;</td></tr>${points}</table>` : ""}
<div style="height:6px;line-height:6px">&nbsp;</div>
${button(back, "Back to my result →", { bg: "#ffffff", fg: INK, size: 16 })}
</td></tr></table>
</td></tr>

${offer}

${
  unsubscribeUrl
    ? `<tr><td align="center" style="padding:20px 10px 0">${p("💌 You're on the list too: a new quiz like this about once a week, plus the odd offer.", "font-size:14px;font-weight:700;text-align:center;margin:0")}</td></tr>`
    : ""
}

<tr><td align="center" style="padding:22px 16px 0">
<p style="margin:0;font-family:${SANS};font-size:12px;line-height:1.6;color:#6E6680;text-align:center">
${unsubscribeUrl ? "You're getting this because you asked for your result at oopscupid.com and joined our list." : "You're getting this because you asked for your result at oopscupid.com."}<br>
${unsubscribeUrl ? `<a href="${esc(unsubscribeUrl)}" style="color:#6E6680">Unsubscribe</a> · ` : ""}<a href="${SITE}/privacy" style="color:#6E6680">Privacy</a> · <a href="${tag(SITE, "footer")}" style="color:#6E6680">oopscupid.com</a>
</p>
</td></tr>

</table>
</td></tr></table>
</body></html>`;

  return { subject: mail.subject, html, text };
}
