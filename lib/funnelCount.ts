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
  // Result email form requested, then closed without sending.
  "email_prompt",
  "email_skip",
  "result_view",
  "paywall_view",
  // At least half of the primary purchase button in view. Catalogue links are counted separately.
  "paywall_cta_seen",
  // One per tab session across quizzes. Tests marked ?oc_test=1 are excluded.
  "offer_session",
  "checkout_ready",
  "checkout_failed",
  "pin_landing",
  "checkout_open",
  "checkout_click",
  "purchase",
  "share",
  "products_open",
  "product_select",
  "home_click",
  // "What brought you here today?" (components/features/WhyPoll.tsx)
  "why_fun",
  "why_bugging",
  "why_decide",
  "why_send",
  // "What stopped you?" after "No thanks" on a funnel paywall (the Pivot Survey, docs/growth/PANEL.md)
  "nobuy_price",
  "nobuy_unsure",
  "nobuy_fun",
  "nobuy_trust",
  // OopsCupid Private's pivot poll adds a fourth reason (Dec 19, docs/growth/PANEL.md).
  "nobuy_partner",
  // "What would help you most from here?" on a free check with nothing to buy yet
  // (components/private/WantPoll.tsx, Dec 30): the answers choose what gets made.
  "want_words",
  "want_month",
  "want_listen",
  "want_enough",
  // The free quiz offered next on that check's result.
  "next_quiz",
  // "Did we get it right?" under a funnel result (Dec 9). Accuracy = rate_yes / all three.
  "rate_yes",
  "rate_partly",
  "rate_no",
  // The viral loop (Dec 17, lib/analytics.ts): a story card saved, a challenge link sent,
  // and a challenge link opened by the second player.
  "share_card",
  "challenge_shared",
  "challenge_opened",
  // The Owner's Manual (Dec 22): a name typed on the offer (the name itself is never sent), a PDF made after paying.
  "manual_named",
  "manual_made",
  // "Who's playing?" (components/features/WhoPoll.tsx, Dec 19): self-reported, anonymous.
  "who_woman",
  "who_man",
  "who_other",
  "who_skip",
  "age_u18",
  "age_18_24",
  "age_25_34",
  "age_35_44",
  "age_45_plus",
  "age_skip",
  // Asked until Dec 8, 2026, when prices moved to dollars; kept so old rows still read.
  "nobuy_euros",
] as const;

export const FUNNEL_SOURCES = ["google", "bing", "tiktok", "instagram", "pinterest", "facebook", "x", "reddit", "youtube", "creator", "email", "direct", "other", "slides", "kit", "chatgpt", "perplexity", "gemini", "copilot", "claude"] as const;

/**
 * Chatbots that link to us. ChatGPT tags its links with utm_source=chatgpt.com;
 * the others show up as the referrer. Checked before the search engines because
 * gemini.google.com would otherwise count as Google and copilot as Bing.
 */
const CHATBOTS: [RegExp, string][] = [
  [/(^|\.)(chatgpt\.com|chat\.openai\.com|openai\.com)$/, "chatgpt"],
  [/(^|\.)perplexity\.ai$/, "perplexity"],
  [/^gemini\.google\.com$|(^|\.)bard\.google\.com$/, "gemini"],
  [/(^|\.)copilot\.microsoft\.com$|(^|\.)copilot\.cloud\.microsoft$/, "copilot"],
  [/(^|\.)claude\.ai$/, "claude"],
];

/** "chatgpt" for chatgpt.com, a bare host or a utm value; "" when it isn't a chatbot. */
export function chatbotSource(hostOrUtm: string): string {
  const h = hostOrUtm.toLowerCase().replace(/^https?:\/\//, "").split("/")[0];
  for (const [re, name] of CHATBOTS) if (re.test(h)) return name;
  return CHATBOTS.some(([, n]) => n === h) ? h : "";
}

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
    else if (utm) src = chatbotSource(utm) || ((FUNNEL_SOURCES as readonly string[]).includes(utm) ? utm : "other");
    else {
      const ref = document.referrer ? new URL(document.referrer).hostname : "";
      if (!ref) src = "direct";
      else if (chatbotSource(ref)) src = chatbotSource(ref);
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

/** Test mode suppresses our step counter only. Stripe checkout stays live. */
export function isTestVisit() {
  const mode = new URLSearchParams(window.location.search).get("oc_test");
  try {
    if (mode === "1") sessionStorage.setItem("oc_test", "1");
    if (mode === "0") sessionStorage.removeItem("oc_test");
    return sessionStorage.getItem("oc_test") === "1";
  } catch {
    return mode === "1";
  }
}

/** Adds one to today's count for this step. Fire and forget. */
export function countStep(event: string, quiz = "") {
  try {
    if (isTestVisit()) return;
    if (event === "paywall_cta_seen" && document.visibilityState === "visible") {
      try {
        if (!sessionStorage.getItem("oc_offer_session")) {
          sessionStorage.setItem("oc_offer_session", "1");
          countStep("offer_session", quiz);
        }
      } catch {
        // Without session storage we cannot deduplicate. Keep the raw view only.
      }
    }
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
