/**
 * COMPARE & ROAST (Dec 17, 2026): two people answer the same comedy quiz,
 * then see every answer they disagreed on. There is no backend for the
 * challenge itself: player 1's answers ride in the link.
 *
 *   12-question quiz: /{slug}?vs=ABCAB...&m=p#n=Jess   one letter per question, in question order
 *   checklist:        /{slug}?vs=<base36 bitmask>&m=f#n=Jess   bit i = item i was ticked
 *
 * n is player 1's name (optional, cleaned) and rides in the #fragment, which
 * analytics never records (the same rule as /survey links); m is p (partner) or f (friend)
 * and picks the archetype wording. Player 2 plays for free; the count of
 * disagreements and the first one's number are free, the side-by-side,
 * roast lines, duo archetype and 2-player story card are the $2.99 unlock
 * (lib/pricing.ts, sku "compare", entitlement "<slug>:compare").
 *
 * Pure and browser-safe: no quiz data is imported here, callers pass it in.
 * The roast wording lives on the server (lib/compare/roast.ts).
 */

export type CompareMode = "partner" | "friend";
export type AnswerKey = "A" | "B" | "C";

export interface Challenge {
  /** Player 1's encoded answers. */
  vs: string;
  /** Player 1's name, or "" when they didn't sign the link. */
  name: string;
  mode: CompareMode;
}

/** Letters, digits, spaces, apostrophes and hyphens; at most 16 characters. */
export function cleanName(raw: unknown): string {
  if (typeof raw !== "string") return "";
  return raw
    .normalize("NFKC")
    .replace(/[^\p{L}\p{N} '’-]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 16)
    .trim();
}

const modeOf = (raw: unknown): CompareMode => (raw === "p" || raw === "partner" ? "partner" : "friend");

/** The link player 1 sends. The name goes after #, where analytics and server logs never see it. */
export function challengePath(slug: string, vs: string, name: string, mode: CompareMode): string {
  const q = new URLSearchParams({ vs, m: mode === "partner" ? "p" : "f" });
  const n = cleanName(name);
  return `/${slug.replace(/^\/+/, "")}?${q.toString()}${n ? `#${new URLSearchParams({ n }).toString()}` : ""}`;
}

/* ---------- 12-question quizzes ---------- */

/** "ABCA…" in question order, or "" when any question is unanswered. */
export function lettersOf(questionIds: number[], answers: Record<number, AnswerKey | undefined>): string {
  let out = "";
  for (const id of questionIds) {
    const a = answers[id];
    if (a !== "A" && a !== "B" && a !== "C") return "";
    out += a;
  }
  return out;
}

export function answersFromLetters(questionIds: number[], letters: string): Record<number, AnswerKey> | null {
  if (typeof letters !== "string" || letters.length !== questionIds.length || !/^[ABC]+$/.test(letters)) return null;
  const out: Record<number, AnswerKey> = {};
  questionIds.forEach((id, i) => (out[id] = letters[i] as AnswerKey));
  return out;
}

/* ---------- checklists ---------- */

/** Base36 bitmask of the ticked items (bit i = itemIds[i]). "0" when none. */
export function maskOf(itemIds: string[], selected: string[]): string {
  const set = new Set(selected);
  let n = BigInt(0);
  itemIds.forEach((id, i) => {
    if (set.has(id)) n |= BigInt(1) << BigInt(i);
  });
  return n.toString(36);
}

export function selectedFromMask(itemIds: string[], mask: string): string[] | null {
  if (typeof mask !== "string" || !/^[0-9a-z]{1,12}$/.test(mask)) return null;
  let n = BigInt(0);
  for (const ch of mask) n = n * BigInt(36) + BigInt(parseInt(ch, 36));
  if (n >> BigInt(itemIds.length) !== BigInt(0)) return null; // bits past the last item: not this checklist
  return itemIds.filter((_, i) => ((n >> BigInt(i)) & BigInt(1)) === BigInt(1));
}

/* ---------- reading a challenge off the URL ---------- */

/** The challenge in a URL (its query, plus the #n= name), validated against this quiz's size. Null when absent or malformed. */
export function readChallenge(
  search: string,
  hash: string,
  check: { kind: "funnel"; questionIds: number[] } | { kind: "tick"; itemIds: string[] }
): Challenge | null {
  const p = new URLSearchParams(search);
  const h = new URLSearchParams(hash.replace(/^#/, ""));
  const vs = p.get("vs") ?? "";
  const ok = check.kind === "funnel" ? answersFromLetters(check.questionIds, vs) : selectedFromMask(check.itemIds, vs);
  if (!ok) return null;
  return { vs, name: cleanName(h.get("n") ?? p.get("n")), mode: modeOf(p.get("m")) };
}

/* ---------- the comparison ---------- */

export interface CompareRow {
  /** 1-based number, as the quiz showed it. */
  n: number;
  prompt: string;
  /** Player 1's answer (the one who sent the link). */
  a: string;
  /** Player 2's answer (the one who opened it). */
  b: string;
  same: boolean;
  /** The letters picked, on a 12-question quiz ("C" is the clean answer). */
  aKey?: AnswerKey;
  bKey?: AnswerKey;
}

export interface FunnelQuestionLike {
  id: number;
  prompt: string;
  options: { key: AnswerKey; text: string }[];
}

export function funnelRows(questions: FunnelQuestionLike[], a: Record<number, AnswerKey>, b: Record<number, AnswerKey>): CompareRow[] {
  return questions.map((q, i) => {
    const ta = q.options.find((o) => o.key === a[q.id])?.text ?? "";
    const tb = q.options.find((o) => o.key === b[q.id])?.text ?? "";
    return { n: i + 1, prompt: q.prompt, a: ta, b: tb, same: a[q.id] === b[q.id], aKey: a[q.id], bKey: b[q.id] };
  });
}

export function tickRows(items: { id: string; text: string }[], a: string[], b: string[]): CompareRow[] {
  const sa = new Set(a);
  const sb = new Set(b);
  return items.map((it, i) => {
    const ya = sa.has(it.id);
    const yb = sb.has(it.id);
    return { n: i + 1, prompt: it.text, a: ya ? "Yes, ticked it" : "Nope", b: yb ? "Yes, ticked it" : "Nope", same: ya === yb };
  });
}

/** How close the two of them are. */
export type Band = "brainCell" | "telepathic" | "twoMovies" | "parallel" | "strangers";

export function bandOf(same: number, total: number): Band {
  const r = total ? same / total : 0;
  if (r >= 0.9) return "brainCell";
  if (r >= 0.65) return "telepathic";
  if (r >= 0.4) return "twoMovies";
  if (r >= 0.15) return "parallel";
  return "strangers";
}

export interface CompareSummary {
  same: number;
  total: number;
  disagreed: number;
  /** The first disagreement, shown free as the teaser ("including Question #4"). */
  first?: CompareRow;
  band: Band;
}

export function summarise(rows: CompareRow[]): CompareSummary {
  const same = rows.filter((r) => r.same).length;
  return { same, total: rows.length, disagreed: rows.length - same, first: rows.find((r) => !r.same), band: bandOf(same, rows.length) };
}

/** Shorten an answer for a card or a roast line, on a word boundary. */
export function clip(s: string, max = 70): string {
  const t = s.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), max - 15)).replace(/[\s,.;:]+$/, "")}…`;
}
