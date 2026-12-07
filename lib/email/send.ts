/**
 * Sends email through Resend's REST API (no SDK, nothing extra to install).
 * The key lives only in Vercel as RESEND_API_KEY. Without it, emailEnabled()
 * is false and the site simply hides the "Email me my result" box.
 *
 * From address: hello@oopscupid.com, on the domain verified in Resend.
 */
export const FROM = "OopsCupid <hello@oopscupid.com>";
/** Replies reach a person: hello@ forwards to the owner (Cloudflare Email Routing). Replies also teach Gmail this is mail people want. */
export const REPLY_TO = "hello@oopscupid.com";

export function emailEnabled(): boolean {
  return Boolean(process.env.RESEND_API_KEY);
}

export interface OutgoingEmail {
  to: string;
  subject: string;
  html: string;
  text: string;
  headers?: Record<string, string>;
}

/** True when Resend accepted the email. Never throws, never logs the address. */
export async function sendEmail(mail: OutgoingEmail): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: FROM, to: [mail.to], reply_to: REPLY_TO, subject: mail.subject, html: mail.html, text: mail.text, headers: mail.headers }),
    });
    if (!res.ok) console.error("[email] Resend refused", res.status, (await res.text().catch(() => "")).slice(0, 200));
    return res.ok;
  } catch (e) {
    console.error("[email] send failed", e instanceof Error ? e.message : e);
    return false;
  }
}
