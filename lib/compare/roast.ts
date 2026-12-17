import "server-only";
import type { Band, CompareMode, CompareRow } from "./index";

/**
 * The paid half of Compare & Roast: the duo archetype, a roast line for every
 * answer the two of them disagreed on, and which three disagreements go on
 * the 2-player story card. Server only, sent by /api/compare after the
 * "<slug>:compare" entitlement check, so the wording isn't in the page bundle.
 *
 * Tone: a mate teasing both of you equally. Never cruel about either person,
 * never therapy talk, never a claim about what the answers "prove".
 */

const ARCHETYPES: Record<CompareMode, Record<Band, { emoji: string; name: string; line: string }>> = {
  partner: {
    brainCell: { emoji: "🧠", name: "One Shared Brain Cell", line: "You two pass one brain cell back and forth, and today you both had it at the same time." },
    telepathic: { emoji: "📡", name: "Basically Telepathic", line: "You agree on almost everything. The rest you'll argue about in the car on the way home." },
    twoMovies: { emoji: "🍿", name: "Two Different Movies", line: "Same sofa, same night, completely different films. Somehow it works." },
    parallel: { emoji: "🪐", name: "Parallel Universes", line: "There is a universe where you two agree on this quiz. It isn't this one." },
    strangers: { emoji: "📶", name: "Strangers With Wi-Fi", line: "You share a Wi-Fi password and, according to this quiz, nothing else." },
  },
  friend: {
    brainCell: { emoji: "👯", name: "Twin Flames, Platonic", line: "Same brain, different outfits. The group chat should be slightly scared of you." },
    telepathic: { emoji: "💅", name: "Group Chat Admins", line: "You agree on nearly everything, which makes you very dangerous at brunch." },
    twoMovies: { emoji: "🎭", name: "The Chaotic Duo", line: "Half the time in sync, half the time in a voice-note war. Honestly, iconic." },
    parallel: { emoji: "🧭", name: "Opposite Ends of the Group Chat", line: "You'd both swear the other one is the problem. You're both a little bit right." },
    strangers: { emoji: "🛸", name: "Mutuals, Technically", line: "You follow each other. On this evidence, that's where the similarity ends." },
  },
};

type Who = { A: string; B: string };

/*
 * The answers are already printed side by side above each line, so a roast
 * line never repeats them: it's the punchline under the evidence.
 * "C" is the clean answer on every comedy quiz (the result's "keeper" letter),
 * so a split where one of them picked C is "who gave the benefit of the doubt".
 */

/** One picked the clean answer, the other didn't. */
const KIND_LINES: ((kind: string, harsh: string) => string)[] = [
  (kind, harsh) => `${kind} gave the benefit of the doubt here. ${harsh} brought receipts.`,
  (kind, harsh) => `${kind} defended everyone involved. ${harsh} chose violence.`,
  (kind, harsh) => `${kind}: generous. ${harsh}: speaking from experience.`,
  (kind, harsh) => `${harsh} brought the evidence. ${kind} brought a character reference.`,
];

/** Both flagged it, in different ways. */
const SPLIT_LINES: ((w: Who, n: number) => string)[] = [
  () => `You two saw the same thing and wrote two very different reviews.`,
  (w) => `One of you is fibbing. We have a theory, and it starts with ${w.A === "They" ? "them" : w.A}.`,
  () => `This one needs a referee. And snacks.`,
  (w) => `${w.A} said it with their whole chest. ${w.B} said the opposite with yours.`,
  () => `Same question, different planets.`,
  () => `Screenshot this one before somebody deletes it.`,
  () => `Somebody bring this up at dinner. Loudly.`,
  (_w, n) => `If question ${n} were a court case, the jury would need a week.`,
  () => `Agree to disagree? You didn't even agree on that.`,
];

/** For a checklist: who ticked it and who didn't (the item is printed above). */
const TICK_LINES: ((yes: string, no: string) => string)[] = [
  (yes, no) => `${yes} ticked it. ${no} swore it never happens.`,
  (yes, no) => `${yes} said yes, ${mid(no)} said absolutely not. Discuss.`,
  (yes) => `Only ${mid(yes)} admitted to this one. Brave. Or snitching.`,
  (yes, no) => `${no} left this blank. ${yes} did not. Somebody is covering for somebody.`,
  (yes, no) => `${yes}: guilty as charged. ${no}: pleading the fifth.`,
];

/** "They" and "You" go lower case mid-sentence; names don't. */
const mid = (s: string) => (s === "They" || s === "You" ? s.toLowerCase() : s);

/** A stable pick, so the same pair always gets the same lines (and a refresh doesn't reshuffle the joke). */
function pick<T>(list: T[], seed: string, n: number): T {
  let h = 2166136261;
  for (const ch of `${seed}:${n}`) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return list[Math.abs(h) % list.length];
}

export interface Roast {
  archetype: { emoji: string; name: string; line: string };
  /** The verdict stamp for the card. */
  stamp: string;
  /** A roast line per disagreement, keyed by question number. */
  lines: Record<number, string>;
  /** The three disagreements that go on the 2-player card, spiciest first. */
  top: number[];
}

/**
 * @param spice how far apart two answers are, per row number (e.g. A vs C = 2), so the card leads with the biggest splits.
 */
export function roastFor(opts: {
  kind: "funnel" | "tick";
  slug: string;
  rows: CompareRow[];
  band: Band;
  mode: CompareMode;
  /** Player 1, the one who sent the link: their name, or "" for "They". */
  sender: string;
  spice?: Record<number, number>;
}): Roast {
  const { kind, slug, rows, band, mode, spice = {} } = opts;
  const archetype = ARCHETYPES[mode][band];
  const who: Who = { A: opts.sender || "They", B: "You" };
  const seed = `${slug}:${rows.map((r) => (r.same ? 1 : 0)).join("")}`;
  const lines: Record<number, string> = {};
  let k = 0;
  for (const r of rows.filter((x) => !x.same)) {
    if (kind === "tick") {
      const aTicked = r.a.startsWith("Yes");
      lines[r.n] = pick(TICK_LINES, seed, r.n)(aTicked ? who.A : who.B, aTicked ? who.B : who.A);
    } else if (r.aKey === "C" || r.bKey === "C") {
      const kindOne = r.aKey === "C" ? who.A : who.B;
      const harsh = r.aKey === "C" ? who.B : who.A;
      lines[r.n] = KIND_LINES[(k + seed.length) % KIND_LINES.length](kindOne, harsh);
    } else {
      lines[r.n] = SPLIT_LINES[(k + seed.length) % SPLIT_LINES.length](who, r.n);
    }
    k++;
  }
  const top = rows
    .filter((r) => !r.same)
    .sort((x, y) => (spice[y.n] ?? 1) - (spice[x.n] ?? 1) || x.n - y.n)
    .slice(0, 3)
    .map((r) => r.n);
  return { archetype, stamp: `${archetype.emoji} ${archetype.name}`, lines, top };
}
