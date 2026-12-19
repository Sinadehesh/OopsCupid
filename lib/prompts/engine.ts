import "server-only";
import { TONES, promptBySlug, type PromptKind, type Tone } from "./library";
import { MAX_INPUT, MIN_SLOTS, TEXT_SLOTS, VIBES, type Humour, type Looking, type SlotId, type WriterAnswers } from "./questions";
import type { FreePreview, PackAnswer, PackBio, PackCounts, PackPrompt, PromptPack } from "./types";

/**
 * THE PROMPT WRITER (Dec 18, 2026): turns her answers into Hinge prompt
 * answers, openers and bios. Server only, so the paid pack never ships in
 * a page bundle: /api/prompts sends the free preview to everyone and the
 * whole pack only to someone whose cookie holds "prompts:pack".
 *
 * No AI and no cost per use: every answer is a hand-written sentence with
 * her own words dropped in. Each template names the answers it needs and is
 * skipped when she left one out, and nothing longer than Hinge's 150
 * characters is ever returned.
 *
 * Copy rules: British spelling, US words (fries, couch, resume), no em or en
 * dashes, nothing on the roast's cliché list (lib/prompts/roast.ts).
 * tests/funnel/prompts.test.ts holds all of that to account.
 */

/** Hinge's answer limit at the time of writing (Dec 2026). */
export const HINGE_LIMIT = 150;

type Vars = Record<SlotId | Capitalize<SlotId>, string>;

interface Ctx {
  v: Vars;
  looking: Looking;
  /** "cereal is soup" (a full sentence) rather than "pineapple on pizza". */
  hillClause: boolean;
  /** "is a hot dog a sandwich?": kept as a question, never put after "you agree that". */
  hillQuestion: boolean;
  seed: number;
}

interface Template {
  needs: SlotId[];
  w: (c: Ctx) => string;
  /** When it reads well: a date with a comma in it ("mini golf, loser buys tacos") can't sit mid-sentence. */
  ok?: (c: Ctx) => boolean;
}

const t = (needs: SlotId[], w: (c: Ctx) => string, ok?: (c: Ctx) => boolean): Template => ({ needs, w, ok });
/** Her first date idea has no comma, so it can sit in the middle of a sentence. */
const dateMid = (c: Ctx) => !c.v.date.includes(",");
/** Her hot take is a statement, not a question. */
const hillSays = (c: Ctx) => !c.hillQuestion;
const by = (c: Ctx, m: Record<Looking, string>) => m[c.looking];

// ---------------------------------------------------------------------------
// Cleaning what she typed
// ---------------------------------------------------------------------------

/** The lead-in she may type herself ("Typical Sunday: ..."), taken off again. */
const LEADS: Record<SlotId, RegExp[]> = {
  sunday: [/^(a |my )?typical sundays?( is| looks like)?\s*[:,]?\s*/i],
  food: [/^(i'?d|i would|i will|i'?ll) (fight|kill|fist ?fight) (someone|anyone|you|a man|somebody) for\s*/i],
  hill: [/^(hot take|unpopular opinion|controversial opinion|controversial take)\s*[:,]?\s*/i],
  skill: [/^(i'?m |i am )?(weirdly |really |very |surprisingly |super |oddly )?good at\s+/i],
  greenflag: [/^(someone|somebody|anyone|a (man|guy|woman|girl|person|partner))\s+who\s+/i],
  pleasures: [/^(my )?simple pleasures( are| include)?\s*[:,]?\s*/i],
  fact: [/^fun fact\s*[:,]?\s*/i],
  geek: [/^(i could talk (for hours )?about|i geek out on|i won'?t shut up about|about)\s+/i],
  goal: [/^(this year,? )?(i )?(really )?(want|wanna|hope|plan|need|would love|'?d love) to\s+/i, /^(i'?m |i am )?(going|gonna) to\s+/i, /^to\s+/i],
  date: [/^(a |my )?(ideal |perfect |dream )?first date( i'?d| i would)?( actually)?( enjoy| love| like| is)?\s*[:,]?\s*/i],
};

/** Plural lead-ins ("people who text back"): the verb is turned singular for "someone who". */
const PLURAL_LEAD = /^(people|men|guys|women|girls|partners|those|they)\s+who\s+|^when (they|people|men|guys)\s+/i;
const SINGULAR_LEAD = /^when (he|she|someone|somebody|a (man|guy|woman|girl|person|partner))\s+/i;
const ADVERBS = new Set(["always", "never", "actually", "really", "still", "just", "genuinely", "truly", "also", "usually", "rarely", "openly", "happily"]);
const ADJECTIVES = new Set(["kind", "funny", "loyal", "honest", "smart", "confident", "patient", "ambitious", "generous", "thoughtful", "polite", "respectful", "curious", "emotionally", "nice", "gentle", "consistent", "reliable", "secure", "passionate", "driven"]);
const AM_WORDS = new Set(["allergic", "afraid", "scared", "obsessed", "terrified", "fluent", "bilingual", "trilingual", "vegan", "vegetarian", "left-handed", "right-handed", "double-jointed", "colourblind", "colorblind", "ambidextrous", "a", "an", "the", "one", "from", "originally", "addicted", "related", "named", "6ft", "tall", "short"]);
/** Single words that are almost never names, so a phone's capital letter can go. */
const COMMON = new Set(["chess", "sushi", "pizza", "tacos", "pasta", "karaoke", "pilates", "yoga", "tennis", "golf", "bowling", "trivia", "puzzles", "crosswords", "sudoku", "cheese", "chocolate", "wine", "coffee", "tea", "dumplings", "noodles", "ramen", "burgers", "fries", "brunch", "poker", "darts", "pool", "volleyball", "basketball", "football", "soccer", "baseball", "hockey", "astrology", "history", "science", "space", "dinosaurs", "sharks", "plants", "skincare", "makeup", "fashion", "music", "podcasts", "books", "movies", "films", "anime", "crochet", "pickleball", "bagels", "croissants", "nachos", "wings", "cereal", "pancakes", "waffles", "gelato", "ice", "cake", "cookies", "candy", "popcorn", "steak", "curry", "pho", "tapas", "dessert", "breakfast"]);

/** Common verbs she might type in their plain form ("text back", "make pasta"). */
const BASE_VERBS = new Set(["text", "call", "plan", "listen", "remember", "laugh", "make", "cook", "read", "love", "know", "ask", "show", "keep", "take", "give", "treat", "respect", "communicate", "open", "hold", "tell", "send", "reply", "respond", "say", "work", "care", "check", "follow", "pay", "offer", "notice", "try", "get", "let", "bring", "buy", "choose", "value", "want", "like", "smile", "hug", "kiss", "dance", "sing", "clean", "wash", "help", "support", "encourage", "celebrate", "apologise", "apologize", "admit", "own", "mean", "stay", "wait", "lead", "initiate", "compliment", "prioritise", "prioritize", "enjoy", "play", "run", "walk", "drive", "write", "bake", "fix", "build", "draw", "paint", "juggle", "swim", "speak", "parallel", "find", "pick", "guess", "beat", "win", "solve", "plant", "grow", "sew", "knit", "dress", "style", "pack", "organise", "organize", "budget", "sleep", "eat", "pour", "mix", "flirt", "answer", "admit", "put", "go", "do", "have", "be"]);

/** "juggling" from "juggle", "running" from "run". */
function gerund(w: string): string {
  const lower = w.toLowerCase();
  if (lower === "be") return "being";
  if (/ie$/.test(lower)) return `${w.slice(0, -2)}ying`;
  if (/[^e]e$/.test(lower) && lower.length > 2) return `${w.slice(0, -1)}ing`;
  if (/^[^aeiou]*[aeiou][^aeiouwxy]$/.test(lower) && lower.length <= 4) return `${w}${w.slice(-1)}ing`;
  return `${w}ing`;
}

/** "texts" from "text", "is" from "are": for a verb after "people who". */
function singular(phrase: string): string {
  const words = phrase.split(" ");
  let i = 0;
  while (i < words.length - 1 && ADVERBS.has(words[i].toLowerCase())) i++;
  const w = words[i];
  const lower = w.toLowerCase();
  const map: Record<string, string> = { are: "is", have: "has", do: "does", go: "goes", "don't": "doesn't", "aren't": "isn't", "haven't": "hasn't", were: "was" };
  let out: string;
  if (map[lower]) out = map[lower];
  else if (/(s|sh|ch|x|z|o)$/i.test(w)) out = /s$/i.test(w) ? w : `${w}es`;
  else if (/[^aeiou]y$/i.test(w)) out = `${w.slice(0, -1)}ies`;
  else out = `${w}s`;
  words[i] = out;
  return words.join(" ");
}

/** What she typed for one question, ready to go into a sentence. */
export function cleanSlot(id: SlotId, raw: string): string {
  let s = raw
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/[\u2013\u2014]/g, ", ")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^["']+|["']+$/g, "")
    .trim();
  for (const re of LEADS[id]) s = s.replace(re, "");
  if (id === "greenflag") {
    if (PLURAL_LEAD.test(s)) s = singular(s.replace(PLURAL_LEAD, ""));
    else {
      s = s.replace(SINGULAR_LEAD, "");
      const words = s.split(" ");
      let i = 0;
      while (i < words.length - 1 && ADVERBS.has(words[i].toLowerCase())) i++;
      const w = (words[i] ?? "").toLowerCase();
      if (ADJECTIVES.has(w)) s = `is ${s}`;
      else if (BASE_VERBS.has(w)) s = singular(s);
      else if (!/(s|n't)$/.test(w) && !["can", "will", "would", "could", "should", "never", "always"].includes(w)) s = `values ${s}`;
    }
  }
  if (id === "skill") {
    s = s.replace(/^(i )?can\s+/i, "");
    const [w, ...rest] = s.split(" ");
    if (w && BASE_VERBS.has(w.toLowerCase()) && w.toLowerCase() !== "parallel") s = [gerund(w), ...rest].join(" ");
  }
  if (id === "goal" && /^(a|an|the|my|more|less)\s/i.test(s)) s = `plan ${s}`;
  if (id === "fact") {
    s = s
      .replace(/^i'?m\s+/i, "am ")
      .replace(/^i am\s+/i, "am ")
      .replace(/^i'?ve\s+/i, "have ")
      .replace(/^i'?d\s+/i, "would ")
      .replace(/^i'?ll\s+/i, "will ")
      .replace(/^i\s+/i, "");
    const first = s.split(" ")[0]?.toLowerCase() ?? "";
    if (AM_WORDS.has(first)) s = `am ${s}`;
  }
  if (id === "geek") s = s.replace(/\s+for hours$/i, "");
  const question = id === "hill" && (/\?\s*$/.test(s) || /^(is|are|does|do|can|should|would|could|why|what|how|who|which|will)\b/i.test(s));
  s = s
    .replace(/^[\s,.;:!?-]+/, "")
    .replace(/[\s.!?,;:\u2026]+$/, "")
    .replace(/\s+,/g, ",")
    .replace(/,\s*,/g, ",")
    .trim();
  if (s.length > MAX_INPUT) {
    const cut = s.slice(0, MAX_INPUT);
    s = (cut.includes(" ") ? cut.slice(0, cut.lastIndexOf(" ")) : cut).replace(/[\s,.;:!?-]+$/, "");
  }
  return question && s ? `${s}?` : s;
}

/** "I'm a twin", "I've seen Mamma Mia 14 times": her fun fact with the I put back. */
export function iSay(fact: string): string {
  const [w, next = ""] = fact.split(" ");
  const participle = /^(been|seen|done|read|run|met|had|never|always|got|gone|eaten|won|made|sung|swum|flown|driven|ridden|broken|written|lived|visited|watched|travelled|traveled|played|worked|climbed|cooked|baked)$/i;
  if (/^am$/i.test(w)) return `I'm${fact.slice(2)}`;
  if (/^have$/i.test(w) && participle.test(next)) return `I've${fact.slice(4)}`;
  if (/^would$/i.test(w)) return `I'd${fact.slice(5)}`;
  if (/^will$/i.test(w)) return `I'll${fact.slice(4)}`;
  return `I ${fact}`;
}

const VERB_SLOTS: SlotId[] = ["greenflag", "fact", "goal"];

/** Her words as they sit mid-sentence: a phone's capital letter taken off, names kept. */
export function mid(id: SlotId, s: string): string {
  const words = s.split(" ");
  const first = words[0] ?? "";
  if (!first) return s;
  if (/^I($|')/.test(first)) return s;
  if (/[A-Z]/.test(first.slice(1))) return s; // NBA, iPhone, McDonald's
  if (VERB_SLOTS.includes(id)) return first.charAt(0).toLowerCase() + s.slice(1);
  if (words.length === 1) {
    const bare = first.toLowerCase().replace(/[^a-z]/g, "");
    return COMMON.has(bare) || /ing$/.test(bare) ? first.charAt(0).toLowerCase() + s.slice(1) : s;
  }
  if (/^[A-Z]/.test(words[1] ?? "")) return s; // Mario Kart, Taylor Swift
  return first.charAt(0).toLowerCase() + s.slice(1);
}

/** Capital letter for the start of a sentence. */
export function cap(s: string): string {
  return s.replace(/^([^A-Za-z0-9]*)([a-z])/, (_, pre: string, ch: string) => pre + ch.toUpperCase());
}

const CLAUSE = /\b(is|are|was|were|isn'?t|aren'?t|should|shouldn'?t|belongs?|can|can'?t|could|will|won'?t|would|does|doesn'?t|do|don'?t|has|have|beats?|wins?|ruins?|deserves?|needs?|makes?|tastes?|goes|counts?|matters?|sucks?|slaps?|works?|deserves)\b|\w's\b/i;

function tidy(s: string): string {
  return cap(
    s
      .replace(/\s+/g, " ")
      .replace(/\s+([.,!?:])/g, "$1")
      .replace(/([.!?])\./g, "$1")
      .replace(/,\./g, ".")
      .replace(/\.,/g, ",")
      .trim()
  );
}

function hash(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

// ---------------------------------------------------------------------------
// The answers
// ---------------------------------------------------------------------------

const LIES: Record<Tone, string[]> = {
  funny: ["I've never been late to anything.", "I can fold a fitted sheet.", "I've never cried at a dog video."],
  flirty: ["I'm very hard to impress.", "I always text back straight away.", "I'm a terrible kisser."],
  sincere: ["I've never been homesick.", "I don't like surprises.", "I've never cried at a wedding."],
};

const TRUTHS: Partial<Record<SlotId, (v: Vars) => string>> = {
  fact: (v) => `${iSay(v.fact)}.`,
  skill: (v) => `I'm weirdly good at ${v.skill}.`,
  geek: (v) => `I could talk for hours about ${v.geek}.`,
  food: (v) => `I'd fight someone for ${v.food}.`,
};

/** Two truths from her answers and a lie that sounds true, the lie never in the same place twice. */
function twoTruths(tone: Tone): Template[] {
  const pairs: [SlotId, SlotId][] = [
    ["fact", "skill"],
    ["fact", "geek"],
    ["skill", "geek"],
    ["fact", "food"],
    ["skill", "food"],
  ];
  return pairs.map(([a, b]) =>
    t([a, b], (c) => {
      const lie = LIES[tone][c.seed % LIES[tone].length];
      const x = TRUTHS[a]!(c.v);
      const y = TRUTHS[b]!(c.v);
      const order = [
        [x, lie, y],
        [lie, x, y],
        [x, y, lie],
      ][c.seed % 3];
      return order.join(" ");
    })
  );
}

interface EnginePrompt {
  slug: string;
  tones: Record<Tone, Template[]>;
}

const ENGINE: EnginePrompt[] = [
  {
    slug: "typical-sunday",
    tones: {
      funny: [
        t(["sunday"], ({ v }) => `${v.Sunday}. Then I tell everyone I had a productive weekend.`),
        t(["sunday"], ({ v }) => `${v.Sunday}. Phone on do not disturb, snacks within reach.`),
      ],
      flirty: [
        t(["sunday"], ({ v }) => `${v.Sunday}. Better with company, if you're applying.`),
        t(["sunday"], ({ v }) => `${v.Sunday}. You can come, but you're on snack duty.`),
      ],
      sincere: [
        t(["sunday"], ({ v }) => `${v.Sunday}. It's how I reset for the week.`),
        t(["sunday"], ({ v }) => `${v.Sunday}, ideally with someone who loves slow mornings too.`),
      ],
    },
  },
  {
    slug: "my-simple-pleasures",
    tones: {
      funny: [
        t(["pleasures"], ({ v }) => `${v.Pleasures}. Very easy to please, very hard to rush.`),
        t(["pleasures"], ({ v }) => `${v.Pleasures}. Low maintenance, high standards for snacks.`),
      ],
      flirty: [
        t(["pleasures"], ({ v }) => `${v.Pleasures}. Add a good kiss goodnight and that's the perfect day.`),
        t(["pleasures"], ({ v }) => `${v.Pleasures}. You could make the list.`),
      ],
      sincere: [
        t(["pleasures"], ({ v }) => `${v.Pleasures}. The small stuff is the big stuff.`),
        t(["pleasures"], ({ v }) => `${v.Pleasures}. I notice the little things, and I hope you do too.`),
      ],
    },
  },
  {
    slug: "i-go-crazy-for",
    tones: {
      funny: [
        t(["food"], ({ v }) => `${v.Food}. Not a personality trait, a lifestyle.`),
        t(["food"], ({ v }) => `${v.Food}. My friends staged an intervention. It didn't work.`),
      ],
      flirty: [
        t(["food"], ({ v }) => `${v.Food}, and people who share theirs.`),
        t(["food"], ({ v }) => `${v.Food}. Buy me some and see what happens.`),
      ],
      sincere: [
        t(["food"], ({ v }) => `${v.Food}. I know the best spot in town and I'm happy to share it.`),
        t(["food"], ({ v }) => `${v.Food}. Feeding people is how I show I care, so expect leftovers.`),
      ],
    },
  },
  {
    slug: "lets-debate-this-topic",
    tones: {
      funny: [
        t(["hill"], ({ v }) => `${v.Hill}. I've thought about this more than I'd like to admit.`),
        t(["hill"], ({ v }) => `${v.Hill}. Come prepared, I have notes.`),
      ],
      flirty: [
        t(["hill"], ({ v }) => `${v.Hill}. Loser buys the first round.`),
        t(["hill"], ({ v }) => `${v.Hill}. Change my mind, I dare you.`),
      ],
      sincere: [
        t(["hill"], ({ v }) => `${v.Hill}. I'll hear you out, but I'm not budging.`),
        t(["hill"], ({ v }) => `${v.Hill}. I genuinely want to hear your side over a drink.`),
      ],
    },
  },
  {
    slug: "unusual-skills",
    tones: {
      funny: [
        t(["skill"], ({ v }) => `${v.Skill}. Not useful, but deeply impressive.`),
        t(["skill"], ({ v }) => `${v.Skill}. My resume doesn't mention it, but it should.`),
      ],
      flirty: [
        t(["skill"], ({ v }) => `${v.Skill}. I'll show you on our second date.`),
        t(["skill"], ({ v }) => `${v.Skill}. I'd teach you, if you're nice to me.`),
      ],
      sincere: [
        t(["skill"], ({ v }) => `${v.Skill}. It's a small thing, but I'm quietly proud of it.`),
        t(["skill"], ({ v }) => `${v.Skill}. Tell me yours and we'll swap.`),
      ],
    },
  },
  {
    slug: "im-weirdly-attracted-to",
    tones: {
      funny: [
        t(["greenflag"], ({ v }) => `Someone who ${v.greenflag}. My standards are high and very specific.`),
        t(["greenflag"], ({ v }) => `Someone who ${v.greenflag}. Apparently that's a lot to ask.`),
      ],
      flirty: [
        t(["greenflag"], ({ v }) => `Someone who ${v.greenflag}. Is that you? Prove it.`),
        t(["greenflag"], ({ v }) => `Someone who ${v.greenflag}. If that's you, say hi.`),
      ],
      sincere: [
        t(["greenflag"], ({ v }) => `Someone who ${v.greenflag}. It tells me everything.`),
        t(["greenflag"], ({ v }) => `Someone who ${v.greenflag}. The small things say the most.`),
      ],
    },
  },
  {
    slug: "i-want-someone-who",
    tones: {
      funny: [
        t(["greenflag", "food"], ({ v }) => `${v.Greenflag}, and doesn't judge my relationship with ${v.food}.`),
        t(["greenflag"], ({ v }) => `${v.Greenflag}. Is that too much to ask? My friends say yes.`),
      ],
      flirty: [
        t(["greenflag"], ({ v }) => `${v.Greenflag}, and still wants to kiss me at the end of the night.`),
        t(["greenflag"], ({ v }) => `${v.Greenflag}. If that's you, I'm listening.`),
      ],
      sincere: [
        t(["greenflag"], (c) =>
          by(c, {
            serious: `${c.v.Greenflag}, and is ready for something real.`,
            open: `${c.v.Greenflag}, and is curious where this could go.`,
            fun: `${c.v.Greenflag}, and knows how to have fun without the games.`,
          })
        ),
        t(["greenflag"], ({ v }) => `${v.Greenflag}. The rest we can figure out together.`),
      ],
    },
  },
  {
    slug: "green-flags-i-look-for",
    tones: {
      funny: [
        t(["greenflag"], ({ v }) => `Someone who ${v.greenflag}. Also owns at least one plant that's still alive.`),
        t(["greenflag"], ({ v }) => `Someone who ${v.greenflag}. That's it. That's the list.`),
      ],
      flirty: [
        t(["greenflag"], ({ v }) => `Someone who ${v.greenflag}. Bonus points if you're a good kisser.`),
        t(["greenflag"], ({ v }) => `Someone who ${v.greenflag}, and isn't scared to make the first move.`),
      ],
      sincere: [
        t(["greenflag"], ({ v }) => `Someone who ${v.greenflag}. Consistency beats grand gestures.`),
        t(["greenflag"], ({ v }) => `Someone who ${v.greenflag}. The little things tell you who someone is.`),
      ],
    },
  },
  {
    slug: "two-truths-and-a-lie",
    tones: { funny: twoTruths("funny"), flirty: twoTruths("flirty"), sincere: twoTruths("sincere") },
  },
  {
    slug: "i-geek-out-on",
    tones: {
      funny: [
        t(["geek"], ({ v }) => `${v.Geek}. Start me on it and clear your evening.`),
        t(["geek"], ({ v }) => `${v.Geek}. I have opinions and I've made a ranking.`),
      ],
      flirty: [
        t(["geek"], ({ v }) => `${v.Geek}. Impress me with a fact I don't know.`),
        t(["geek"], ({ v }) => `${v.Geek}. Get me talking about it over a drink and see what happens.`),
      ],
      sincere: [
        t(["geek"], ({ v }) => `${v.Geek}. I love people who get excited about things, so tell me yours.`),
        t(["geek"], ({ v }) => `${v.Geek}. I'll happily listen to your thing too.`),
      ],
    },
  },
  {
    slug: "i-wont-shut-up-about",
    tones: {
      funny: [
        t(["geek"], ({ v }) => `${v.Geek}. My friends have started charging me per mention.`),
        t(["geek"], ({ v }) => `${v.Geek}. Consider yourself warned.`),
      ],
      flirty: [
        t(["geek"], ({ v }) => `${v.Geek}. Match with me and you'll hear all about it over a drink.`),
        t(["geek"], ({ v }) => `${v.Geek}. Unless you give me something better to talk about.`),
      ],
      sincere: [
        t(["geek"], ({ v }) => `${v.Geek}. What's yours? I genuinely want to know.`),
        t(["geek"], ({ v }) => `${v.Geek}. I love it when someone has a thing they light up about.`),
      ],
    },
  },
  {
    slug: "this-year-i-really-want-to",
    tones: {
      funny: [
        t(["goal"], ({ v }) => `${v.Goal}. And reply to my group chat on time. Baby steps.`),
        t(["goal"], ({ v }) => `${v.Goal}. Accountability partner wanted, snacks provided.`),
      ],
      flirty: [
        t(["goal"], ({ v }) => `${v.Goal}. Want to join me?`),
        t(["goal"], ({ v }) => `${v.Goal}, and go on a date that makes a great story. Your move.`),
      ],
      sincere: [
        t(["goal"], ({ v }) => `${v.Goal}. Tell me yours and I'll cheer you on.`),
        t(["goal"], ({ v }) => `${v.Goal}. I'd love someone who cheers me on, and lets me do the same.`),
      ],
    },
  },
  {
    slug: "a-life-goal-of-mine",
    tones: {
      funny: [
        t(["goal"], ({ v }) => `To ${v.goal}. And to own a dog called Kevin.`),
        t(["goal"], ({ v }) => `To ${v.goal}, and to finally understand how taxes work.`),
      ],
      flirty: [
        t(["goal"], ({ v }) => `To ${v.goal}. Even better with someone cheering me on.`),
        t(["goal"], ({ v }) => `To ${v.goal}. Extra credit if you come with me.`),
      ],
      sincere: [
        t(["goal"], ({ v }) => `To ${v.goal}, and to build a life that feels like mine.`),
        t(["goal"], ({ v }) => `To ${v.goal}, and to keep people close who make me better.`),
      ],
    },
  },
  {
    slug: "together-we-could",
    tones: {
      funny: [
        t(["date"], ({ v }) => `${v.Date}. Then argue about where to eat after.`),
        t(["date"], ({ v }) => `${v.Date}. Worst case, we get a funny story out of it.`),
      ],
      flirty: [
        t(["date"], ({ v }) => `${v.Date}, and see where the night takes us.`),
        t(["date"], ({ v }) => `${v.Date}. You pick the night, I'll pick the outfit.`),
      ],
      sincere: [
        t(["date"], ({ v }) => `${v.Date}. Simple, easy, and a real chance to talk.`),
        t(["date"], ({ v }) => `${v.Date}. Low pressure, good conversation, phones away.`),
      ],
    },
  },
  {
    slug: "the-way-to-win-me-over-is",
    tones: {
      funny: [
        t(["food"], ({ v }) => `${v.Food}. I'm really not complicated.`),
        t(["food"], ({ v }) => `Showing up with ${v.food}, unannounced.`),
      ],
      flirty: [
        t(["greenflag"], ({ v }) => `Be someone who ${v.greenflag}. And look good doing it.`),
        t(["food"], ({ v }) => `${v.Food} and good eye contact. That's all it takes.`),
      ],
      sincere: [
        t(["greenflag"], ({ v }) => `Be someone who ${v.greenflag}. Consistency is so attractive.`),
        t(["greenflag"], ({ v }) => `Show me you're someone who ${v.greenflag}. That's the whole secret.`),
      ],
    },
  },
  {
    slug: "first-round-is-on-me-if",
    tones: {
      funny: [
        t(
          ["hill"],
          (c) => (c.hillClause ? `You agree that ${c.v.hill}. Or you try to change my mind.` : `You've got a strong opinion on ${c.v.hill}.`),
          hillSays
        ),
        t(["skill"], ({ v }) => `You can beat me at ${v.skill}. You can't, but I love the confidence.`),
      ],
      flirty: [
        t(["date"], ({ v }) => `You suggest ${v.date} before I do.`, dateMid),
        t(["skill"], ({ v }) => `You can keep up with me at ${v.skill}.`),
      ],
      sincere: [
        t(["greenflag"], ({ v }) => `You're the kind of person who ${v.greenflag}.`),
        t(["geek"], ({ v }) => `You let me tell you about ${v.geek} for at least ten minutes.`),
      ],
    },
  },
  {
    slug: "dont-hate-me-if-i",
    tones: {
      funny: [
        t(["geek"], ({ v }) => `Bring up ${v.geek} on our first date. And our second.`),
        t(
          ["hill"],
          (c) => (c.hillClause ? `Start a debate about whether ${c.v.hill}. I come prepared.` : `Start a debate about ${c.v.hill}. I come prepared.`),
          hillSays
        ),
      ],
      flirty: [
        t(["skill"], ({ v }) => `Show off at ${v.skill} on our first date. It's a confidence thing.`),
        t(["date"], ({ v }) => `Suggest ${v.date} for date two before date one is even over.`, dateMid),
      ],
      sincere: [
        t(["geek"], ({ v }) => `Talk about ${v.geek} a lot. I promise I'm a good listener too.`),
        t(["goal"], ({ v }) => `Take my plan to ${v.goal} very seriously this year.`),
      ],
    },
  },
  {
    slug: "i-bet-you-cant",
    tones: {
      funny: [
        t(["skill"], ({ v }) => `Beat me at ${v.skill}. Loser buys tacos.`),
        t(["skill"], ({ v }) => `Beat me at ${v.skill}. I've been training my whole life for this.`),
      ],
      flirty: [
        t(["skill"], ({ v }) => `Beat me at ${v.skill}. But I'd love to watch you try.`),
        t(["skill"], ({ v }) => `Beat me at ${v.skill}. Winner picks the second date.`),
      ],
      sincere: [
        t(["skill"], ({ v }) => `Beat me at ${v.skill}. Teach me your thing and I'll teach you mine.`),
        t(["skill"], ({ v }) => `Beat me at ${v.skill}, but I'd still love a rematch.`),
      ],
    },
  },
  {
    slug: "the-key-to-my-heart-is",
    tones: {
      funny: [
        t(["food"], ({ v }) => `${v.Food}. I wish I was more complicated, but here we are.`),
        t(["food"], ({ v }) => `${v.Food}, and not asking me to share it.`),
      ],
      flirty: [
        t(["food"], ({ v }) => `${v.Food} and a really good kiss goodnight.`),
        t(["food"], ({ v }) => `${v.Food}. Bring some and see how fast I reply.`),
      ],
      sincere: [
        t(["greenflag", "food"], ({ v }) => `Someone who ${v.greenflag}. And ${v.food}, honestly.`),
        t(["greenflag"], ({ v }) => `Consistency. Someone who ${v.greenflag} wins me over every time.`),
      ],
    },
  },
  {
    slug: "the-one-thing-you-should-know-about-me-is",
    tones: {
      funny: [
        t(["fact"], ({ v }) => `${iSay(v.fact)}. I bring it up more than I should.`),
        t(["fact"], ({ v }) => `${iSay(v.fact)}. Use this information wisely.`),
      ],
      flirty: [
        t(["fact"], ({ v }) => `${iSay(v.fact)}. The full story is a first date story.`),
        t(["fact"], ({ v }) => `${iSay(v.fact)}. There's more where that came from.`),
      ],
      sincere: [
        t(["fact"], ({ v }) => `${iSay(v.fact)}. I'm even more fun once you get to know me.`),
        t(["fact"], ({ v }) => `${iSay(v.fact)}. I'm an open book if you're curious.`),
      ],
    },
  },
  {
    slug: "im-looking-for",
    tones: {
      funny: [
        t(["greenflag"], (c) =>
          by(c, {
            serious: `Someone who ${c.v.greenflag} and wants something real. Snack sharing is a plus.`,
            open: `Someone who ${c.v.greenflag}. Let's start with a drink and see.`,
            fun: `Someone who ${c.v.greenflag} and doesn't take any of this too seriously.`,
          })
        ),
        t(["skill"], (c) =>
          by(c, {
            serious: `Something real. Must lose to me at ${c.v.skill} gracefully.`,
            open: `Someone fun to get a drink with. Must lose to me at ${c.v.skill} gracefully.`,
            fun: `Fun first. Must lose to me at ${c.v.skill} gracefully.`,
          })
        ),
      ],
      flirty: [
        t(["greenflag"], (c) =>
          by(c, {
            serious: `Someone who ${c.v.greenflag} and wants to see where this goes, for real.`,
            open: `Someone who ${c.v.greenflag}. A drink first, then we'll see.`,
            fun: `Someone who ${c.v.greenflag} and knows how to flirt back.`,
          })
        ),
        t(["date"], (c) =>
          by(c, {
            serious: `Someone who'd say yes to ${c.v.date}. Then a lot more dates.`,
            open: `Someone who'd say yes to ${c.v.date}. Then we'll see.`,
            fun: `Someone who'd say yes to ${c.v.date}. Keep it fun, see what happens.`,
          })
        ),
      ],
      sincere: [
        t(["greenflag"], (c) =>
          by(c, {
            serious: `A real relationship with someone who ${c.v.greenflag}. I'm ready if you are.`,
            open: `Someone who ${c.v.greenflag}. Open to seeing where it goes.`,
            fun: `Someone who ${c.v.greenflag}. Let's keep it light and see.`,
          })
        ),
        t(["sunday"], (c) =>
          by(c, {
            serious: `Someone to share Sundays with: ${c.v.sunday}. And everything in between.`,
            open: `Someone who'd enjoy a Sunday like mine: ${c.v.sunday}.`,
            fun: `Fun first, no pressure. My Sundays: ${c.v.sunday}. Want in?`,
          })
        ),
      ],
    },
  },
  {
    slug: "well-get-along-if",
    tones: {
      funny: [
        t(["food"], ({ v }) => `You'd share ${v.food} with me without a fight.`),
        t(
          ["hill"],
          (c) => (c.hillClause ? `You agree that ${c.v.hill}. If not, we'll argue about it happily.` : `You have opinions about ${c.v.hill}. Strong ones.`),
          hillSays
        ),
      ],
      flirty: [
        t(["date"], ({ v }) => `You're up for ${v.date}. First round's on me.`),
        t(["food"], ({ v }) => `You'd share ${v.food} with me. Then we'll see.`),
      ],
      sincere: [
        t(["greenflag"], ({ v }) => `You're someone who ${v.greenflag}. I try to be, too.`),
        t(["sunday"], ({ v }) => `Your idea of a good Sunday looks like mine: ${v.sunday}.`),
      ],
    },
  },
  {
    slug: "dating-me-is-like",
    tones: {
      funny: [
        t(["food"], ({ v }) => `${v.Food}: a little messy, completely worth it.`),
        t(["skill"], ({ v }) => `My talent for ${v.skill}: surprisingly impressive, slightly smug.`),
      ],
      flirty: [
        t(["food"], ({ v }) => `${v.Food}. Once you've had some, you'll want more.`),
        t(["date"], ({ v }) => `${v.Date}. Fun, easy, and you'll want a second round.`),
      ],
      sincere: [
        t(["sunday"], ({ v }) => `${v.Sunday}. Calm, warm and easy to come back to.`),
        t(["pleasures"], ({ v }) => `${v.Pleasures}. Simple, warm and better shared.`),
      ],
    },
  },
  {
    slug: "ill-fall-for-you-if",
    tones: {
      funny: [
        t(["food"], ({ v }) => `You share ${v.food} without me having to ask. Twice.`),
        t(["skill"], ({ v }) => `You let me win at ${v.skill}. Once. Then destroy me.`),
      ],
      flirty: [
        t(["greenflag"], ({ v }) => `You turn out to be someone who ${v.greenflag}. Easy, right?`),
        t(["date"], ({ v }) => `You suggest ${v.date} and actually book it.`, dateMid),
      ],
      sincere: [
        t(["greenflag"], ({ v }) => `You're someone who ${v.greenflag}, and you mean it.`),
        t(["greenflag"], ({ v }) => `You turn out to be someone who ${v.greenflag}. It's rarer than it should be.`),
      ],
    },
  },
  {
    slug: "my-happy-place",
    tones: {
      funny: [
        t(["sunday"], ({ v }) => `${v.Sunday}. Do not disturb unless you're bringing snacks.`),
        t(["food"], ({ v }) => `Anywhere that serves ${v.food}. I'm simple like that.`),
      ],
      flirty: [
        t(["date"], ({ v }) => `${v.Date}. Even better with the right company.`),
        t(["sunday"], ({ v }) => `${v.Sunday}. There's room for one more.`),
      ],
      sincere: [
        t(["pleasures"], ({ v }) => `Anywhere with ${v.pleasures}.`),
        t(["sunday"], ({ v }) => `${v.Sunday}. That's when I feel most like me.`),
      ],
    },
  },
  {
    slug: "my-greatest-strength",
    tones: {
      funny: [
        t(["skill"], ({ v }) => `${v.Skill}. My weakness is everything else.`),
        t(["skill"], ({ v }) => `${v.Skill}. Not a transferable skill, but I'm proud.`),
      ],
      flirty: [
        t(["skill"], ({ v }) => `${v.Skill}. The rest of my strengths are a first date secret.`),
        t(["skill"], ({ v }) => `${v.Skill}. Stick around and I'll show you the rest.`),
      ],
      sincere: [
        t(["skill"], ({ v }) => `${v.Skill}, and showing up for the people I love.`),
        t(["skill"], ({ v }) => `${v.Skill}. Also being the friend who always shows up.`),
      ],
    },
  },
  {
    slug: "a-shower-thought-i-recently-had",
    tones: {
      funny: [
        t(["hill"], ({ v }) => `${v.Hill}. I've been thinking about it for three days.`),
        t(["hill"], ({ v }) => `${v.Hill}. I haven't been the same since.`),
      ],
      flirty: [
        t(["hill"], ({ v }) => `${v.Hill}. Tell me yours over a drink.`),
        t(["hill"], ({ v }) => `${v.Hill}. Also, you should message me.`),
      ],
      sincere: [
        t(["hill"], ({ v }) => `${v.Hill}. Your turn: what's yours?`),
        t(["hill"], ({ v }) => `${v.Hill}. I love a conversation that starts somewhere weird.`),
      ],
    },
  },
  {
    slug: "my-love-language-is",
    tones: {
      funny: [
        t(["food"], ({ v }) => `Sharing ${v.food}. If I offer you some, it's serious.`),
        t(["food"], ({ v }) => `Sending memes and sharing ${v.food}. Both mean I like you.`),
      ],
      flirty: [
        t(["food"], ({ v }) => `Quality time, physical touch and ${v.food}. In that order.`),
        t(["food"], ({ v }) => `Quality time. And ${v.food}, if you really want to win.`),
      ],
      sincere: [
        t(["greenflag"], ({ v }) => `Acts of service. Someone who ${v.greenflag} has my heart.`),
        t(["date"], ({ v }) => `Quality time: ${v.date}, phones away.`, dateMid),
      ],
    },
  },
];

/** Every prompt the writer fills (tests check each one has a library page). */
export const ENGINE_SLUGS = ENGINE.map((p) => p.slug);

/** The prompts the writer can fill, in library order of preference for "your best three". */
const BEST_ORDER: Record<PromptKind, string[]> = {
  about: [
    "typical-sunday",
    "unusual-skills",
    "the-one-thing-you-should-know-about-me-is",
    "i-geek-out-on",
    "my-simple-pleasures",
    "this-year-i-really-want-to",
    "dating-me-is-like",
    "my-happy-place",
    "i-go-crazy-for",
    "a-life-goal-of-mine",
    "dont-hate-me-if-i",
    "my-greatest-strength",
  ],
  starter: [
    "two-truths-and-a-lie",
    "lets-debate-this-topic",
    "i-bet-you-cant",
    "together-we-could",
    "first-round-is-on-me-if",
    "i-wont-shut-up-about",
    "a-shower-thought-i-recently-had",
  ],
  want: [
    "im-looking-for",
    "green-flags-i-look-for",
    "i-want-someone-who",
    "the-way-to-win-me-over-is",
    "well-get-along-if",
    "ill-fall-for-you-if",
    "the-key-to-my-heart-is",
    "my-love-language-is",
    "im-weirdly-attracted-to",
  ],
};

const WHY: Record<PromptKind, string> = {
  about: "Specific details from your answers, so it sounds like you and not a template.",
  starter: "Hands him something easy to reply to, which is what gets conversations going.",
  want: "Says what you want warmly, without a list of demands.",
};

/** Her humour, as the tone her best answers are written in. */
export function toneFor(h: Humour): Tone {
  return h === "flirty" ? "flirty" : h === "warm" ? "sincere" : "funny";
}

/** Checks and cleans what the browser sent. Null when there's too little to write from. */
export function cleanAnswers(raw: unknown): WriterAnswers | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as { looking?: unknown; humour?: unknown; slots?: unknown };
  const looking: Looking = r.looking === "serious" || r.looking === "fun" ? r.looking : "open";
  const humour: Humour = r.humour === "dry" || r.humour === "chaotic" || r.humour === "flirty" ? r.humour : "warm";
  const slotsIn = r.slots && typeof r.slots === "object" ? (r.slots as Record<string, unknown>) : {};
  const slots: Partial<Record<SlotId, string>> = {};
  for (const id of TEXT_SLOTS) {
    const val = slotsIn[id];
    if (typeof val !== "string") continue;
    const cleaned = cleanSlot(id, val.slice(0, MAX_INPUT * 2));
    if (cleaned.length >= 2) slots[id] = cleaned;
  }
  if (Object.keys(slots).length < MIN_SLOTS) return null;
  return { looking, humour, slots };
}

function contextFor(a: WriterAnswers, seed: number): Ctx {
  const v = {} as Vars;
  for (const id of TEXT_SLOTS) {
    const s = a.slots[id] ? mid(id, a.slots[id]!) : "";
    v[id] = s;
    v[cap(id) as Capitalize<SlotId>] = s ? cap(s) : "";
  }
  const hillQuestion = /\?$/.test(v.hill);
  return { v, looking: a.looking ?? "open", hillClause: !hillQuestion && CLAUSE.test(v.hill), hillQuestion, seed };
}

interface Written {
  text: string;
  /** Which of her answers it uses, so her best three don't repeat a detail. */
  uses: SlotId[];
}

function write(p: EnginePrompt, tone: Tone, c: Ctx): Written | null {
  const ok = p.tones[tone]
    .filter((tp) => tp.needs.every((n) => c.v[n]) && (!tp.ok || tp.ok(c)))
    .map((tp) => ({ text: tidy(tp.w(c)), uses: tp.needs }))
    .filter((x) => x.text.length <= HINGE_LIMIT);
  if (ok.length === 0) return null;
  return ok[(c.seed + hash(p.slug + tone)) % ok.length];
}

const OPENERS: [SlotId, (v: Vars) => string][] = [
  ["hill", (v) => (/\?$/.test(v.hill) ? `Settle something for me: ${v.hill} I need your answer before we go any further.` : `Settle something for me: ${v.hill}. Agree or disagree?`)],
  ["food", (v) => `Important question first: would you share ${v.food} with me, or are you a fighter?`],
  ["skill", (v) => `Fair warning, I'm weirdly good at ${v.skill}. What's your secret talent?`],
  ["date", (v) => (v.date.includes(",") ? `First date idea: ${v.date}. Yes or no?` : `Be honest: ${v.date} for a first date, yes or no?`)],
  ["sunday", (v) => `What does your Sunday look like? Mine: ${v.sunday}.`],
  ["geek", (v) => `Tell me one thing you could talk about for hours. Mine's ${v.geek}, so I'm ready.`],
  ["goal", (v) => `I'm trying to ${v.goal} this year. What's on your list?`],
  ["fact", (v) => `Fun fact to start us off: ${iSay(v.fact)}. Your turn.`],
  ["pleasures", (v) => `Simple pleasures check: mine are ${v.pleasures}. Yours?`],
  ["greenflag", (v) => `Quick vibe check: are you someone who ${v.greenflag}?`],
];

const BIO_LINES: Record<SlotId, (v: Vars) => string> = {
  sunday: (v) => `Typical Sunday: ${v.sunday}.`,
  food: (v) => `Will fight you for ${v.food}.`,
  hill: (v) => (/\?$/.test(v.hill) ? `Big question: ${v.hill}` : `Hot take: ${v.hill}.`),
  skill: (v) => `Weirdly good at ${v.skill}.`,
  greenflag: (v) => `Looking for someone who ${v.greenflag}.`,
  pleasures: (v) => `Simple pleasures: ${v.pleasures}.`,
  fact: (v) => `Fun fact: ${iSay(v.fact)}.`,
  geek: (v) => `Could talk for hours about ${v.geek}.`,
  goal: (v) => `This year: ${v.goal}.`,
  date: (v) => `First date idea: ${v.date}.`,
};

const LOOKING_LINE: Record<Looking, string> = {
  serious: "Here for something real.",
  open: "Open to seeing where it goes.",
  fun: "Fun first, no pressure.",
};

/** Lines from her answers, in order, until the bio is full. */
function bio(v: Vars, order: SlotId[], max: number, lines: number, tail?: string): string {
  const out: string[] = [];
  for (const id of order) {
    if (out.length >= lines) break;
    if (!v[id]) continue;
    const line = cap(BIO_LINES[id](v));
    const next = [...out, line, ...(tail ? [tail] : [])].join(" ");
    if (next.length <= max) out.push(line);
  }
  if (tail && out.length) out.push(tail);
  return out.join(" ");
}

function bios(c: Ctx): PackBio[] {
  const { v } = c;
  const list: PackBio[] = [
    { label: "Short (Tinder)", text: bio(v, ["skill", "food", "geek", "hill", "fact", "sunday", "goal", "pleasures", "date"], 120, 2) },
    {
      label: "Medium (Bumble)",
      text: bio(v, ["sunday", "hill", "skill", "food", "geek", "fact", "goal", "date", "pleasures"], 220, 3, v.greenflag ? cap(BIO_LINES.greenflag(v)) : undefined),
    },
    {
      label: "Long (any app)",
      text: bio(v, ["fact", "geek", "goal", "sunday", "food", "hill", "skill", "date", "pleasures"], 300, 5, LOOKING_LINE[c.looking]),
    },
  ];
  return list.filter((b) => b.text.length > 0).map((b) => ({ ...b, text: tidy(b.text) }));
}

/** Everything the writer can make from her answers. */
export function buildPack(a: WriterAnswers, seed = 0): PromptPack {
  const c = contextFor(a, seed);
  const tone = toneFor(a.humour ?? "warm");
  const prompts: PackPrompt[] = [];
  const uses = new Map<string, SlotId[]>();
  for (const p of ENGINE) {
    const lib = promptBySlug(p.slug);
    if (!lib) continue;
    const answers: Partial<Record<Tone, string>> = {};
    for (const tn of TONES) {
      const w = write(p, tn, c);
      if (!w) continue;
      answers[tn] = w.text;
      uses.set(`${p.slug}:${tn}`, w.uses);
    }
    if (Object.keys(answers).length) prompts.push({ slug: p.slug, prompt: lib.prompt, kind: lib.kind, answers });
  }

  // Her best three: one about her, one conversation starter, one on what she wants,
  // in her own tone (sincere for what she wants when she's after something real).
  // Picked from the hardest kind to fill to the easiest, so the three use different
  // details of hers wherever her answers allow, then shown in the usual order.
  const best: PackAnswer[] = [];
  const usedPrompts = new Set<string>();
  const usedSlots = new Set<SlotId>();
  const add = (p: PackPrompt, tn: Tone) => {
    usedPrompts.add(p.slug);
    for (const id of uses.get(`${p.slug}:${tn}`) ?? []) usedSlots.add(id);
    best.push({ slug: p.slug, prompt: p.prompt, kind: p.kind, tone: tn, text: p.answers[tn]!, why: WHY[p.kind] });
  };
  const toneOf = (p: PackPrompt, want: Tone) => (p.answers[want] ? want : TONES.find((x) => p.answers[x])!);
  const fresh = (p: PackPrompt, tn: Tone) => !(uses.get(`${p.slug}:${tn}`) ?? []).some((id) => usedSlots.has(id));
  const pick = (kind: PromptKind, want: Tone) => {
    const ranked = BEST_ORDER[kind]
      .map((slug) => prompts.find((p) => p.slug === slug))
      .filter((p): p is PackPrompt => Boolean(p) && !usedPrompts.has(p!.slug));
    if (!ranked.length) return;
    const tiers = [
      ranked.filter((p) => p.answers[want] && fresh(p, want)),
      ranked.filter((p) => fresh(p, toneOf(p, want))),
      ranked.filter((p) => p.answers[want]),
      ranked,
    ];
    const pool = tiers.find((x) => x.length)!;
    const p = pool[seed % Math.min(3, pool.length)];
    add(p, toneOf(p, want));
  };
  pick("want", a.looking === "serious" ? "sincere" : tone);
  pick("starter", tone);
  pick("about", tone);
  // Fewer than three kinds covered: fill from whatever else her answers made.
  for (const p of prompts) {
    if (best.length >= 3) break;
    if (!usedPrompts.has(p.slug)) add(p, toneOf(p, tone));
  }
  const ORDER: PromptKind[] = ["about", "starter", "want"];
  best.sort((x, y) => ORDER.indexOf(x.kind) - ORDER.indexOf(y.kind));

  const openers = OPENERS.filter(([id]) => c.v[id])
    .map(([, w]) => tidy(w(c.v)))
    .filter((s) => s.length <= HINGE_LIMIT);
  const bioList = bios(c);
  const counts: PackCounts = {
    answers: prompts.reduce((n, p) => n + Object.keys(p.answers).length, 0),
    prompts: prompts.length,
    openers: openers.length,
    bios: bioList.length,
  };
  return {
    kind: "pack",
    vibe: VIBES[a.humour ?? "warm"],
    tone,
    seed,
    best,
    prompts,
    openers,
    bios: bioList,
    counts,
  };
}

/** The free result: the same first three answers the pack opens with, and the rest named and counted only. */
export function previewOf(pack: PromptPack): FreePreview {
  return {
    kind: "preview",
    vibe: pack.vibe,
    tone: pack.tone,
    best: pack.best,
    locked: { prompts: pack.prompts.filter((p) => !pack.best.some((b) => b.slug === p.slug)).map((p) => p.prompt), counts: pack.counts },
  };
}
