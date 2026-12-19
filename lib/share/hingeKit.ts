import type { Deck, KitEntry } from "./kit";
import { blurb, caption, type SixPs } from "./sixPs";
import { exampleCount, promptBySlug } from "@/lib/prompts/library";
import { WRITER_QUESTIONS } from "@/lib/prompts/questions";
import { tripsRoast } from "@/lib/prompts/roast";
import { priceOf } from "@/lib/pricing";

/**
 * Posts for the Hinge pages (Dec 18, 2026), for the January rush on the
 * apps (Dating Sunday is Jan 3, 2027). Built from the pages' own text: the
 * examples are the library's, the red-flag verdicts are the roast's own
 * lines, so a post never shows something the page doesn't.
 * tests/funnel/prompts.test.ts checks both.
 */
const SITE = "https://www.oopscupid.com";
const INK = "#1A1033";
const TAGS = "#hinge #hingeprompts #datingapps #datingadvice";
const N = exampleCount();

/** A library example, exactly as the page shows it. */
function example(slug: string, tone: "funny" | "flirty" | "sincere", i: number): { prompt: string; text: string } {
  const p = promptBySlug(slug);
  if (!p) throw new Error(`hingeKit: no prompt ${slug}`);
  return { prompt: p.prompt, text: p.examples[tone][i] };
}

/** "I go crazy for: surprise picnics. Hint, hint." */
const asLine = (x: { prompt: string; text: string }) => `${x.prompt}: ${/^I[ ']/.test(x.text) ? x.text : x.text.charAt(0).toLowerCase() + x.text.slice(1)}`;

/** The roast's own line for a clichéd answer (empty if the roast doesn't catch it). */
const roastLine = (answer: string) => tripsRoast(answer)[0] ?? "";

const red = (prompt: string, answer: string) => ({ text: `${prompt}: ${answer}`, flag: "red" as const, why: roastLine(answer) });
const green = (slug: string, tone: "funny" | "flirty" | "sincere", i: number, why: string) => ({ text: asLine(example(slug, tone, i)), flag: "green" as const, why });

/** Red: clichés, with the roast's own verdict. Green: examples from the library. */
export const HINGE_FLAG_CARDS = [
  red("Typical Sunday", "Netflix and chill"),
  green("i-want-someone-who", "sincere", 0, "Specific, kind and easy to say yes to."),
  red("Two truths and a lie", "Just ask 😉"),
  green("i-go-crazy-for", "flirty", 0, "A real detail and a hint he can act on."),
  red("I'm looking for", "my partner in crime"),
  green("together-we-could", "sincere", 0, "Says what you want, warmly, with a plan in it."),
];

const playPs: SixPs = {
  hook: "Hinge prompts: red flag or green flag? 🚩💚",
  people: "If you're on Hinge and your prompts make you cringe",
  cta: "call each one before you swipe and comment your score 👇",
  product: "Get your own Hinge prompts roasted and scored out of 10",
  place: "oopscupid.com/roast",
  process: "Paste your 3 answers, about 1 minute",
  price: "Free, no sign-up, nothing you type leaves your phone",
};

/** The play-along: call each answer before the verdict, comment your score. */
export const HINGE_PLAY: Deck = {
  slug: "hinge-red-or-green",
  url: `${SITE}/hinge-profile-roast`,
  title: "Hinge prompts: red flag or green flag?",
  emoji: "🔥",
  bg: "#FFE68A",
  slides: [
    { kind: "hook", emoji: "🔥", title: "Hinge prompts: red flag or green flag?", sub: "Call each one before you swipe. Keep score 👇" },
    ...HINGE_FLAG_CARDS.flatMap((c, i) => [
      { kind: "flag" as const, n: `${i + 1}/${HINGE_FLAG_CARDS.length}`, text: c.text },
      { kind: "verdict" as const, flag: c.flag, why: c.why },
    ]),
    { kind: "end", title: "How many did you get right?", sub: "Comment your score 👇 Then get yours scored out of 10, free:", cta: "oopscupid.com/roast" },
  ],
  ps: playPs,
  tiktok: caption(playPs, TAGS),
};

function entry(d: Omit<KitEntry, "fg" | "pinStyle" | "tiktok" | "pinDescription"> & { lead: string }): KitEntry {
  const { lead, ...rest } = d;
  return {
    ...rest,
    fg: INK,
    pinStyle: "type",
    tiktok: caption(d.ps, TAGS),
    pinTitle: d.pinTitle.slice(0, 100),
    pinDescription: `${lead} ${blurb(d.ps)}`.slice(0, 500),
  };
}

const Q = WRITER_QUESTIONS.length;
const asks = WRITER_QUESTIONS.filter((q) => q.kind === "text").slice(0, 3).map((q) => q.title);
const writerLines = [example("i-go-crazy-for", "flirty", 0), example("i-want-someone-who", "sincere", 0), example("first-round-is-on-me-if", "flirty", 0), example("dating-me-is-like", "sincere", 2)].map(asLine);
const twoTruths = promptBySlug("two-truths-and-a-lie")!;
const byLength = (xs: string[]) => [...xs].sort((a, b) => a.length - b.length);

export const HINGE_KIT: KitEntry[] = [
  entry({
    slug: "hinge-prompts",
    url: `${SITE}/hinge-prompts`,
    title: "Hinge prompt answers that sound like you",
    emoji: "💘",
    bg: "#C9B6FF",
    badge: "Free writer · 3 minutes",
    pinLines: writerLines,
    pinMore: `+ ${N - writerLines.length} more examples, or get yours written`,
    pinCta: "Write mine, free →",
    pinTitle: `Hinge Prompt Answers: Free Writer + ${N} Examples`,
    pinKeywords: "hinge prompts, hinge prompt answers, hinge prompt ideas, funny hinge prompts, hinge profile tips, dating profile tips",
    lead: `Stuck on your Hinge prompts? Answer ${Q} quick questions and get three answers written from your own words, or copy one of ${N} funny, flirty and sincere examples.`,
    slides: [
      { kind: "hook", emoji: "💘", title: "Stuck on your Hinge prompts?", sub: "Answer a few questions. Get answers that sound like you 👇" },
      { kind: "list", heading: "It asks you things like", lines: asks },
      { kind: "list", heading: "Examples to copy", lines: writerLines.slice(0, 3) },
      { kind: "end", title: "Your 3 best answers, free", sub: `Or copy one of ${N} examples:`, cta: "oopscupid.com/prompts" },
    ],
    ps: {
      hook: "Hinge prompts that actually sound like you 💘",
      people: "If you've rewritten your Hinge prompts five times",
      cta: `tap the link and answer ${Q} quick questions 👇`,
      product: "Get three Hinge answers written from your own words",
      place: "oopscupid.com/prompts",
      process: `${Q} quick questions, about 3 minutes, then copy them into Hinge`,
      price: `Free for your 3 best answers, no sign-up (the full Prompt Pack is ${priceOf("promptPack")})`,
    },
  }),
  entry({
    slug: "hinge-two-truths",
    url: `${SITE}/hinge-prompts/two-truths-and-a-lie`,
    title: "Two truths and a lie ideas for Hinge",
    emoji: "🤥",
    bg: "#B8F2D8",
    badge: "9 to copy · free",
    pinLines: byLength(Object.values(twoTruths.examples).flat()).slice(0, 3),
    pinMore: "+ 6 more, and a free writer that makes yours",
    pinCta: "Copy one, free →",
    pinTitle: "Two Truths and a Lie for Hinge: 9 Examples to Copy (Free)",
    pinKeywords: "two truths and a lie hinge, two truths and a lie examples, hinge prompts, hinge prompt answers, dating app prompts",
    lead: "Two truths and a lie examples for your Hinge profile: funny, flirty and sincere, all under 150 characters.",
    slides: [
      { kind: "hook", emoji: "🤥", title: "Two truths and a lie ideas for Hinge", sub: "Steal one, swap in your details 👇" },
      { kind: "list", heading: "Funny", lines: byLength(twoTruths.examples.funny).slice(0, 2) },
      { kind: "list", heading: "Flirty", lines: byLength(twoTruths.examples.flirty).slice(0, 2) },
      { kind: "list", heading: "Sincere", lines: byLength(twoTruths.examples.sincere).slice(0, 2) },
      { kind: "end", title: "3 more, free to copy", sub: "Plus a writer that builds yours from your answers:", cta: "oopscupid.com/2truths" },
    ],
    ps: {
      hook: "Two truths and a lie ideas for your Hinge 🤥",
      people: "If you want a Hinge prompt that's easy to reply to",
      cta: "save this and steal one for your profile 👇",
      product: "Copy any of the 9 two truths and a lie answers",
      place: "oopscupid.com/2truths",
      process: "9 answers in 3 tones, tap one to copy it, takes a minute",
      price: "Free, no sign-up",
    },
  }),
];
