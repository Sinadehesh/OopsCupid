/**
 * The site's own funnel counter (app/api/funnel/event): how many people
 * reached each step, per quiz and traffic source, per day. Aggregates only.
 * Plain data and a tiny sender, safe for the browser.
 */

export const FUNNEL_EVENTS = [
  "visit",
  "quiz_start",
  "quiz_halfway",
  "quiz_complete",
  "email_submit",
  "result_view",
  "paywall_view",
  "checkout_open",
  "checkout_click",
  "purchase",
  "share",
  "home_click",
] as const;

export const FUNNEL_SOURCES = ["google", "bing", "tiktok", "instagram", "pinterest", "facebook", "x", "reddit", "youtube", "creator", "email", "direct", "other", "slides", "kit"] as const;

const KEY = "oc_src";

/** Where this visit came from, decided once per browser session. */
export function sessionSource(): string {
  try {
    const saved = sessionStorage.getItem(KEY);
    if (saved) return saved;
    const url = new URL(window.location.href);
    const utm = (url.searchParams.get("utm_source") ?? "").toLowerCase();
    let src = "";
    if (url.searchParams.get("via")) src = "creator";
    else if (utm) src = (FUNNEL_SOURCES as readonly string[]).includes(utm) ? utm : "other";
    else {
      const ref = document.referrer ? new URL(document.referrer).hostname : "";
      if (!ref) src = "direct";
      else if (ref.endsWith(window.location.hostname.replace(/^www\./, ""))) src = "direct";
      else if (/(^|\.)google\./.test(ref)) src = "google";
      else if (/bing\.com$/.test(ref)) src = "bing";
      else if (/tiktok\.com$/.test(ref)) src = "tiktok";
      else if (/instagram\.com$/.test(ref)) src = "instagram";
      else if (/pinterest\./.test(ref)) src = "pinterest";
      else if (/(facebook\.com|fb\.com)$/.test(ref)) src = "facebook";
      else if (/(^|\.)(t\.co|x\.com|twitter\.com)$/.test(ref)) src = "x";
      else if (/reddit\.com$/.test(ref)) src = "reddit";
      else if (/youtube\.com$/.test(ref)) src = "youtube";
      else src = "other";
    }
    sessionStorage.setItem(KEY, src);
    return src;
  } catch {
    return "";
  }
}

/** Adds one to today's count for this step. Fire and forget. */
export function countStep(event: string, quiz = "") {
  try {
    const body = JSON.stringify({ e: event, q: quiz, s: sessionSource() });
    if (navigator.sendBeacon) {
      navigator.sendBeacon("/api/funnel/event", new Blob([body], { type: "application/json" }));
    } else {
      void fetch("/api/funnel/event", { method: "POST", body, headers: { "content-type": "application/json" }, keepalive: true });
    }
  } catch {
    // Counting must never break a page.
  }
}
