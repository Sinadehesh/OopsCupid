import assert from "node:assert/strict";
import { chatbotSource, FUNNEL_SOURCES } from "../../lib/funnelCount";

// Visits from chatbots are counted under their own name, not as Google, Bing or "other".
const cases: [string, string][] = [
  ["chatgpt.com", "chatgpt"],
  ["chat.openai.com", "chatgpt"],
  ["www.perplexity.ai", "perplexity"],
  ["gemini.google.com", "gemini"],
  ["copilot.microsoft.com", "copilot"],
  ["claude.ai", "claude"],
  ["chatgpt", "chatgpt"], // a bare utm_source value
  ["www.google.com", ""],
  ["www.bing.com", ""],
  ["notchatgpt.com", ""],
  ["tiktok", ""],
];
for (const [input, want] of cases) assert.equal(chatbotSource(input), want, input);

// The counter's API only stores sources on this list, so every chatbot name must be on it.
for (const [, want] of cases) if (want) assert.ok((FUNNEL_SOURCES as readonly string[]).includes(want), want);

console.log("sources.test: ok");

// The "What brought you here?" answers must be on the counter's list, or the API drops them.
const { FUNNEL_EVENTS } = await import("../../lib/funnelCount");
for (const e of ["who_woman", "who_man", "who_other", "who_skip", "age_u18", "age_18_24", "age_25_34", "age_35_44", "age_45_plus", "age_skip", "why_fun", "why_bugging", "why_decide", "why_send", "checkout_open", "nobuy_price", "nobuy_unsure", "nobuy_fun", "nobuy_trust", "nobuy_euros", "paywall_cta_seen", "rate_yes", "rate_partly", "rate_no"]) assert.ok((FUNNEL_EVENTS as readonly string[]).includes(e), e);
console.log("why-poll events: ok");
