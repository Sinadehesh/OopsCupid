import type { QuizDefinition, QuizResult, OptionKey } from "@/lib/funnel/types";
import type { TickBand, TickResult, TickTest } from "@/lib/quizzes/tickTests";
import type { SoloCard } from "./storyCard";

/**
 * What goes on a result's story card (lib/share/storyCard.ts draws it).
 * Pure, so the tests can check the wording without a browser.
 *
 *   headline  "8/12 LOVABLE CHAOS" (printed under RECEIPT)
 *   items     three of her answers, the ones most likely to get a laugh
 *   stamp     the result's share line, its funniest sentence
 *
 * A quiz about a friend (shareMode "about-friend") never puts the friend's
 * answers on a card that will be posted: it shows the areas instead.
 */

const short = (s: string, max = 90) => {
  const t = s.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  return `${cut.slice(0, Math.max(cut.lastIndexOf(" "), max - 15)).replace(/[\s,.;:]+$/, "")}…`;
};

/** The first sentence of a verdict, for the stamp. */
export function firstSentence(s: string, max = 90): string {
  const one = s.replace(/\s+/g, " ").trim().split(/(?<=[.!?])\s/)[0] ?? s;
  return short(one, max);
}

/** "Is My Girlfriend Dumb?" rather than the full SEO title. */
export function quizShortName(quiz: Pick<QuizDefinition, "shortName" | "title">): string {
  if (quiz.shortName) return quiz.shortName;
  const head = quiz.title.split(/…|\?/)[0].trim();
  return quiz.title.includes("?") ? `${head}?` : head;
}

export function funnelCard(quiz: QuizDefinition, answers: Record<number, OptionKey | undefined>, result: QuizResult, link: string): SoloCard {
  const total = quiz.questions.length;
  const flagged = quiz.questions.filter((q) => answers[q.id] && answers[q.id] !== "C").length;
  const aboutFriend = quiz.shareMode === "about-friend";
  let items: string[] = [];
  if (aboutFriend) {
    // Where it showed, by area, never her quoted answers.
    items = quiz.dimensions
      .map((d) => {
        const qs = quiz.questions.filter((q) => q.dimension === d.id);
        const n = qs.filter((q) => answers[q.id] && answers[q.id] !== "C").length;
        return { name: d.name, n, of: qs.length };
      })
      .filter((d) => d.n > 0)
      .sort((a, b) => b.n - a.n)
      .slice(0, 3)
      .map((d) => `${d.name}: ${d.n} of ${d.of}`);
  } else {
    const letters: OptionKey[] = result.receiptLetters?.length ? [...result.receiptLetters] : ["A", "B"];
    for (const k of ["A", "B", "C"] as OptionKey[]) if (!letters.includes(k) && k !== "C") letters.push(k);
    const all = quiz.questions.map((q) => q.id);
    const seen = new Set<number>();
    for (const letter of letters) {
      const order = quiz.tellPriorityByLetter?.[letter] ?? quiz.tellPriority ?? all;
      for (const id of [...order, ...all]) {
        if (items.length >= 3) break;
        const q = quiz.questions.find((x) => x.id === id);
        if (!q || seen.has(id) || answers[id] !== letter) continue;
        seen.add(id);
        items.push(short(q.options.find((o) => o.key === letter)?.text ?? "", 80));
      }
    }
  }
  return {
    kind: "solo",
    quiz: quizShortName(quiz),
    headline: `${flagged}/${total} ${result.label}`,
    itemsLabel: aboutFriend ? "Where it showed" : items.length > 1 ? `Top ${items.length} receipts` : "The receipt",
    items,
    stamp: firstSentence(result.shareLine ?? result.blurb),
    link: link.replace(/^https?:\/\/(www\.)?/, ""),
  };
}

const BAND_WORD: Record<TickBand, string> = {
  none: "SPOTLESS",
  few: "A LITTLE BIT",
  pattern: "CERTIFIED",
  system: "MAXIMUM LEVEL",
};

/** Three ticked items, spread over the groups so the card isn't three of the same joke. */
export function tickItems(r: TickResult, n = 3): string[] {
  const picked: string[] = [];
  for (const g of r.groups) if (picked.length < n && g.items[0]) picked.push(g.items[0].text);
  for (const it of r.chosen) if (picked.length < n && !picked.includes(it.text)) picked.push(it.text);
  return picked.map((t) => short(t, 80));
}

export function tickCard(test: TickTest, r: TickResult, link: string): SoloCard {
  const items = tickItems(r);
  return {
    kind: "solo",
    quiz: test.short,
    headline: `${r.count}/${r.total} ${BAND_WORD[r.band]}`,
    itemsLabel: items.length ? `Top ${items.length} ticks` : "Nothing ticked",
    items: items.length ? items : ["Not a single one. Suspiciously innocent."],
    stamp: firstSentence(r.verdict),
    link: link.replace(/^https?:\/\/(www\.)?/, ""),
  };
}
