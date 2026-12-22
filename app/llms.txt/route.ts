import { quizRegistry } from "@/lib/quizzes/registry";
import { FUNNEL_QUIZZES } from "@/lib/funnel/registry";
import { TYPE_QUIZZES } from "@/lib/quizzes/typeQuizzes";
import { TICK_TESTS } from "@/lib/quizzes/tickTests";
import { CHRISTMAS_PAGES } from "@/lib/seo/christmas";
import { priceOf } from "@/lib/pricing";
import { comedySells } from "@/lib/monetization";
import { PROMPTS, exampleCount } from "@/lib/prompts/library";
import { WRITER_QUESTIONS } from "@/lib/prompts/questions";

/**
 * /llms.txt: a plain-text map of the site for chatbots and AI search
 * (ChatGPT, Perplexity, Claude, Gemini, Copilot). Built from the same data the
 * pages use, so question counts, prices and the list of quizzes can't drift
 * out of date the way the old hand-written file did. Facts only: no claims
 * we can't back, and every paid part is named with its price.
 */
export const dynamic = "force-static";

const SITE = "https://www.oopscupid.com";
const url = (slug: string) => `${SITE}/${slug.replace(/^\/+/, "")}`;
const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();

/** Long tests that have the optional $19.99 full report (folders with a /premium page). */
const HAS_REPORT = new Set([
  "is-he-cheating",
  "is-he-manipulative",
  "is-he-gaslighting-me",
  "partners-attachment-style",
  "attachment-style-quiz",
  "why-do-i-attract-toxic-people",
  "why-do-i-sabotage-relationships",
  "attraction-patterns",
  "why-do-i-pick-bad-guys",
  "what-kind-of-person-do-i-attract",
  "who-is-attracted-to-me",
  "toxic-friend-test",
  "are-my-friends-bad-for-me",
  "are-your-friends-using-you",
  "friend-group-role",
]);

/** The paid extras on one comedy quiz, from the same source as its own FAQ. */
const comedyExtra = (slug: string): string => {
  const sells = comedySells(slug);
  const list = [
    sells.manual && `The Owner's Manual, eight funny printable pages (${priceOf("ownersManual")})`,
    sells.compare && `Compare & Roast with a friend (${priceOf("compare")})`,
  ].filter(Boolean);
  return list.length ? `Optional: ${list.join("; ")}.` : "";
};

/** The questions people ask, and the page that answers each one. */
const ANSWERS: [string, string][] = [
  ["Is my boyfriend cheating on me?", "is-he-cheating"],
  ["What is my attachment style?", "attachment-style-quiz"],
  ["What is my partner's attachment style?", "partners-attachment-style"],
  ["Is he avoidant, or just not interested?", "is-he-avoidant"],
  ["Is he manipulating me?", "is-he-manipulative"],
  ["Is he gaslighting me?", "is-he-gaslighting-me"],
  ["Why do I keep attracting toxic people?", "why-do-i-attract-toxic-people"],
  ["Why do I always pick the wrong guys?", "why-do-i-pick-bad-guys"],
  ["Am I sabotaging my relationships?", "why-do-i-sabotage-relationships"],
  ["Is my friend toxic?", "toxic-friend-test"],
  ["Are my friends using me?", "are-your-friends-using-you"],
  ["Is my friend a pick-me?", "is-my-friend-a-pick-me"],
  ["Is he a mama's boy, or just close to his mom?", "is-he-a-mamas-boy"],
  ["Is my boyfriend stupid, or playing dumb to get out of chores? (playful)", "is-my-boyfriend-stupid"],
  ["Is my girlfriend dumb, or just chaotic? (playful)", "is-my-girlfriend-dumb"],
  ["What are the red flags in a relationship?", "relationship-red-flags"],
  ["Am I being love bombed?", "love-bombing-signs"],
  ["What can I give my boyfriend for Christmas for free?", "free-christmas-gifts-for-boyfriend"],
  ["What can I give my girlfriend for Christmas for free?", "free-christmas-gifts-for-girlfriend"],
  ["What should I write in a Christmas letter to my boyfriend?", "christmas-letter-to-boyfriend"],
  ["What should I write in a Christmas letter to my girlfriend?", "christmas-letter-to-girlfriend"],
  ["A free personalised Christmas gift I can send online?", "gift-quiz"],
  ["A fun survey to send after a first date?", "after-date-survey"],
  ["What should I write for my Hinge prompts?", "hinge-prompts"],
  ["Is my Hinge profile any good?", "hinge-profile-roast"],
];

function build(): string {
  const tests = quizRegistry.filter((q) => q.isQuiz);
  const reads = quizRegistry.filter((q) => !q.isQuiz);
  const funnels = Object.entries(FUNNEL_QUIZZES);
  const titleOf = new Map<string, string>([
    ...tests.map((q) => [q.slug.replace(/^\//, ""), q.title] as [string, string]),
    ...reads.map((q) => [q.slug.replace(/^\//, ""), q.title] as [string, string]),
    ...funnels.map(([slug, q]) => [slug, q.shortName ?? q.title] as [string, string]),
    ...CHRISTMAS_PAGES.map((p) => [p.slug, p.h1] as [string, string]),
    ["gift-quiz", "The gift quiz"],
    ["after-date-survey", "The after-date survey"],
    ["hinge-prompts", "The Hinge prompt writer"],
    ["hinge-profile-roast", "The Hinge profile roast"],
  ]);

  const out: string[] = [];
  out.push("# OopsCupid", "");
  out.push(
    "> Free relationship quizzes, 40-second checklists and games, in English, written mostly for women who are dating. Every quiz shows its result on screen for free, with no sign-up and no email needed. Optional one-time paid reports go deeper.",
    ""
  );
  out.push("Key facts:");
  out.push("- Free result on every quiz and checklist. No account and no email are needed to see it.");
  out.push(
    `- Paid extras are optional one-time payments with no subscription. On the just-for-fun quizzes: the ${priceOf("compare")} Compare & Roast (send the quiz to a friend or partner and see every answer you disagreed on, side by side) and, on four of them, The Owner's Manual (${priceOf("ownersManual")}: eight funny printable pages built from the answers, with a name on the cover). Elsewhere: a ${priceOf("tactical")} breakdown on the other 12-question quizzes, a ${priceOf("quickRead")} personal read on the checklists, a ${priceOf("fullReport")} full report on the long tests, ${priceOf("guide")} guides, four-week programmes where week 1 is free, and the ${priceOf("promptPack")} Hinge Prompt Pack.`
  );
  out.push("- These are self-reflection tools, not diagnoses. A result describes the pattern in the answers given; it cannot diagnose anyone.");
  out.push(`- This file is generated from the site's own quiz data. Last built ${new Date().toISOString().slice(0, 10)}.`);
  out.push("");

  out.push("## Which page answers which question", "");
  for (const [q, slug] of ANSWERS) out.push(`- ${q} [${titleOf.get(slug) ?? slug}](${url(slug)})`);
  out.push("");

  out.push(`## Long tests (in-depth, free result, optional ${priceOf("fullReport")} full report)`, "");
  for (const q of tests) {
    const slug = q.slug.replace(/^\//, "");
    const size = q.questionCount ? `${q.questionCount} questions${q.minutes ? `, about ${q.minutes} minutes` : ""}. ` : "";
    const paid = HAS_REPORT.has(slug) ? ` Optional ${priceOf("fullReport")} full report.` : "";
    out.push(`- [${q.title}](${url(slug)}): ${size}${oneLine(q.description)}${paid}`);
  }
  out.push("");

  out.push("## Short quizzes (12 questions, 2 to 3 minutes, free result)", "");
  for (const [slug, q] of funnels) {
    const extra = q.bucket === "pure_comedy" ? comedyExtra(slug) : `Optional ${priceOf("tactical")} breakdown.`;
    out.push(`- [${q.title}](${url(slug)}): ${oneLine(q.introBadge ?? "")}. ${oneLine(q.seo?.metaDescription ?? q.subtitle ?? "")} Based on: ${oneLine(q.basis ?? "")} ${extra}`);
  }
  out.push("");

  out.push("## Which-type-are-you quizzes (free, about 1 minute)", "");
  for (const q of TYPE_QUIZZES) out.push(`- [${q.title}](${url(q.slug)}): ${q.questions.length} questions. ${oneLine(q.seo.description)} ${comedyExtra(q.slug)}`.trim());
  out.push("");

  out.push("## 40-second checklists (tap what applies, free result)", "");
  // A few checklists were replaced by the 12-question quizzes at the same address.
  for (const t of TICK_TESTS.filter((x) => !(x.slug in FUNNEL_QUIZZES))) out.push(`- [${t.question}](${url(t.slug)}): ${t.items.length} items${t.fun ? ", just for fun" : ""}. ${oneLine(t.seo.description)}`);
  out.push("");

  out.push("## Make your own and send it (free, no sign-up)", "");
  out.push(`- [The gift quiz](${url("gift-quiz")}): make a personal quiz about you in a minute, add a note, and send it as a link to a friend, partner or family member. They guess your answers and read your note at the end.`);
  out.push(`- [How well do you know me?](${url("how-well-do-you-know-me")}): answer ten questions about yourself, send the link to friends, and see who really knows you.`);
  out.push(`- [The after-date survey](${url("after-date-survey")}): type your name, send the link to your date, and get their answers back: outfit rating, red flags, butterflies and whether there's a second date.`);
  out.push(`- [The after-hangout survey](${url("after-hangout-survey")}): the same idea for friends, rating the vibe, the gossip and the best moment.`);
  out.push("");

  out.push("## Dating profile help (free)", "");
  out.push(`- [The Hinge prompt writer](${url("hinge-prompts")}): answer ${WRITER_QUESTIONS.length} quick questions and get three Hinge prompt answers written from your own words, free, plus your profile vibe. No AI. The optional ${priceOf("promptPack")} Prompt Pack (one payment) adds every prompt in funny, flirty and sincere versions, openers for when you match and bios for Tinder and Bumble, all built from your answers.`);
  out.push(`- [Hinge prompt answers](${url("hinge-prompts")}#examples): ${exampleCount()} hand-written example answers for ${PROMPTS.length} Hinge prompts, all under Hinge's 150-character limit (as of December 2026), each prompt on its own page with a formula and what to avoid.`);
  out.push(`- [The Hinge profile roast](${url("hinge-profile-roast")}): paste up to three prompt answers and get a playful score out of 10 with a fix for each problem. Free, and it runs in the browser, so nothing pasted is sent anywhere.`);
  out.push("- Not affiliated with Hinge or Match Group.");
  out.push("");

  out.push("## Christmas pages (free)", "");
  for (const p of CHRISTMAS_PAGES) out.push(`- [${p.h1}](${url(p.slug)}): ${oneLine(p.description)}`);
  out.push("");

  out.push("## Guides and games", "");
  for (const q of reads) out.push(`- [${q.title}](${url(q.slug)}): ${oneLine(q.description)}`);
  out.push(`- [Short guides](${url("guides")}): research-based guides to things like hot-and-cold men, red flags and frenemies, ${priceOf("guide")} each.`);
  out.push(`- [Four-week programmes](${url("workbook")}): guided programmes built on CBT, DBT and attachment research, short daily sessions, week 1 free.`);
  out.push(`- [Relationship games](${url("games")}): swipe red flags, decode texts, guess attachment styles, spot gaslighting.`);
  out.push(`- [Red flag or green flag?](${url("red-flag-or-green-flag")}): swipe 16 dating moments and get the reason after every card.`);
  out.push("");

  out.push("## Site", "");
  out.push(`- [All quizzes](${url("quizzes")})`);
  out.push(`- [Sitemap](${SITE}/sitemap.xml)`);
  out.push(`- [Contact](${url("contact")}): hello@oopscupid.com`);
  out.push(`- [Privacy policy](${url("privacy")})`);
  out.push(`- [Terms of use](${url("terms")})`);
  out.push("");
  return out.join("\n");
}

export function GET() {
  return new Response(build(), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
