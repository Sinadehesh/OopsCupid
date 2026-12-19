/**
 * The Hinge Prompt Writer's questions (Dec 18, 2026). Browser-safe: these
 * are only the questions and the tap-to-use examples. The answers she types
 * are turned into prompts on the server (lib/prompts/engine.ts).
 *
 * Every text question is a sentence for her to finish ("I'd fight someone
 * for..."), so whatever she types fits the grammar the engine puts it in.
 * That is why the lead-in is shown, and why the engine strips it again if
 * she types it herself.
 */

export type Looking = "serious" | "open" | "fun";
export type Humour = "dry" | "chaotic" | "warm" | "flirty";

export type SlotId = "sunday" | "food" | "hill" | "skill" | "greenflag" | "pleasures" | "fact" | "geek" | "goal" | "date";

export interface PickQuestion {
  kind: "pick";
  id: "looking" | "humour";
  title: string;
  options: { value: string; label: string; emoji: string }[];
}

export interface TextQuestion {
  kind: "text";
  id: SlotId;
  title: string;
  /** The start of the sentence she finishes, shown before the box. */
  lead: string;
  placeholder: string;
  /** Tap one to start, then make it hers. */
  chips: string[];
}

export type WriterQuestion = PickQuestion | TextQuestion;

/** Max characters per answer. Short inputs keep every written answer under Hinge's 150. */
export const MAX_INPUT = 70;

export const WRITER_QUESTIONS: WriterQuestion[] = [
  {
    kind: "pick",
    id: "looking",
    title: "What are you on the apps for?",
    options: [
      { value: "serious", label: "Something real", emoji: "💍" },
      { value: "open", label: "Open, let's see", emoji: "🌱" },
      { value: "fun", label: "Fun first", emoji: "🍸" },
    ],
  },
  {
    kind: "pick",
    id: "humour",
    title: "Your texting style is...",
    options: [
      { value: "dry", label: "Dry and deadpan", emoji: "😐" },
      { value: "chaotic", label: "Chaotic and loud", emoji: "🤪" },
      { value: "warm", label: "Warm and sweet", emoji: "🥰" },
      { value: "flirty", label: "Flirty", emoji: "😏" },
    ],
  },
  {
    kind: "text",
    id: "sunday",
    title: "Your perfect lazy Sunday",
    lead: "Typical Sunday:",
    placeholder: "farmers market, then a nap I'm not sorry about",
    chips: ["a long walk and a very big coffee", "brunch that turns into dinner", "reading in bed until noon", "a hike, then pizza on the couch"],
  },
  {
    kind: "text",
    id: "food",
    title: "A food you'd fight someone for",
    lead: "I'd fight someone for",
    placeholder: "the last dumpling",
    chips: ["spicy vodka pasta", "a really good breakfast burrito", "the crispy corner of the lasagna", "hot fries at 2am"],
  },
  {
    kind: "text",
    id: "hill",
    title: "A hot take you'll defend forever",
    lead: "Hot take:",
    placeholder: "breakfast for dinner is elite",
    chips: ["cereal is soup", "the window seat is the best seat", "a hot dog is a sandwich", "being early is being on time"],
  },
  {
    kind: "text",
    id: "skill",
    title: "Something you're weirdly good at",
    lead: "I'm weirdly good at",
    placeholder: "parallel parking first try",
    chips: ["remembering everyone's birthday", "Mario Kart", "finding the best taco place in any city", "building IKEA furniture without the instructions"],
  },
  {
    kind: "text",
    id: "greenflag",
    title: "A green flag that gets you every time",
    lead: "Someone who",
    placeholder: "texts back in full sentences",
    chips: ["is kind to waiters", "makes a plan and sticks to it", "remembers the small stuff", "laughs at their own bad jokes"],
  },
  {
    kind: "text",
    id: "pleasures",
    title: "Two or three small things that make your day",
    lead: "My simple pleasures:",
    placeholder: "fresh sheets, a window seat, the first sip of coffee",
    chips: ["fresh sheets and a clean kitchen", "sunsets, iced coffee and a good playlist", "a hot bath and a long phone call", "cancelled plans and takeout"],
  },
  {
    kind: "text",
    id: "fact",
    title: "A fun fact people never guess about you",
    lead: "Fun fact: I",
    placeholder: "have seen Mamma Mia 14 times",
    chips: ["was a competitive swimmer", "can't whistle", "have been to 20 countries", "know every word to every Shrek song"],
  },
  {
    kind: "text",
    id: "geek",
    title: "Something you could talk about for hours",
    lead: "I could talk for hours about",
    placeholder: "true crime podcasts",
    chips: ["reality TV reunions", "ancient Rome", "skincare ingredients", "my sourdough starter"],
  },
  {
    kind: "text",
    id: "goal",
    title: "Something you want to do this year",
    lead: "This year I really want to",
    placeholder: "run my first half marathon",
    chips: ["learn to make pasta from scratch", "go somewhere I've never been", "read 20 books", "finally learn to ski"],
  },
  {
    kind: "text",
    id: "date",
    title: "A first date you'd actually enjoy",
    lead: "A first date I'd enjoy:",
    placeholder: "a dive bar with a good jukebox",
    chips: ["mini golf, loser buys tacos", "a bookshop, then coffee", "a cheap ramen spot", "a walk with an iced coffee"],
  },
];

export const TEXT_SLOTS: SlotId[] = WRITER_QUESTIONS.filter((q): q is TextQuestion => q.kind === "text").map((q) => q.id);

/** What the writer sends to /api/prompts. */
export interface WriterAnswers {
  looking?: Looking;
  humour?: Humour;
  slots: Partial<Record<SlotId, string>>;
}

/** The fewest text answers that make a pack worth reading. */
export const MIN_SLOTS = 4;

/** How many text answers she has given. */
export function filledCount(a: WriterAnswers): number {
  return TEXT_SLOTS.filter((id) => (a.slots[id] ?? "").trim().length > 0).length;
}

/** Her profile vibe from the two taps, for the result card and the Story card (our words only, never hers). */
export const VIBES: Record<Humour, { title: string; line: string }> = {
  dry: { title: "Dry wit, soft centre", line: "Deadpan on the outside. Your prompts should make him laugh before he's sure you're joking." },
  chaotic: { title: "Chaotic good", line: "Loud, fun, a little unhinged in the best way. Your prompts should feel like a voice note from you." },
  warm: { title: "Golden retriever energy", line: "Warm, open and easy to talk to. Your prompts should feel like the start of a good conversation." },
  flirty: { title: "Main character flirt", line: "Confident and a bit cheeky. Your prompts should leave him wanting to reply straight away." },
};
