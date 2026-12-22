/**
 * The quiz answers a manual quotes on its "test report" page. They travel as
 * one letter per question, in question order ("a" is the first option), in
 * localStorage and after the # of the buyer's own private link, so the report
 * survives the trip to Stripe and opening the manual in another browser. They
 * are never part of an address sent to us or to Stripe.
 * Browser-safe, no quiz data here: the page passes in its own quiz's questions.
 */

export interface ReportQuestion {
  /** Short label printed on the report ("Texting"). */
  topic: string;
  /** Every option, in the quiz's own order: what it says, and what it counts towards. */
  options: { text: string; t: string }[];
}

export interface ReportRow {
  topic: string;
  /** Her answer, or "" for the version you fill in by hand. */
  answer: string;
}

/** Letters that answer every question, or "" when they don't fit this quiz. */
export function cleanLetters(raw: unknown, questions: Pick<ReportQuestion, "options">[]): string {
  if (typeof raw !== "string") return "";
  const s = raw.toLowerCase();
  if (s.length !== questions.length) return "";
  return [...s].every((ch, i) => questions[i].options[ch.charCodeAt(0) - 97]) ? s : "";
}

export const letterOf = (index: number) => String.fromCharCode(97 + index);

export function reportRows(questions: ReportQuestion[], letters: string): ReportRow[] {
  const ok = cleanLetters(letters, questions);
  return questions.map((q, i) => ({ topic: q.topic, answer: ok ? q.options[ok.charCodeAt(i) - 97].text : "" }));
}

/** How the answers split, biggest first: [{ t, n, pct }]. Empty without answers. */
export function mixOf(questions: ReportQuestion[], letters: string): { t: string; n: number; pct: number }[] {
  const ok = cleanLetters(letters, questions);
  if (!ok) return [];
  const counts = new Map<string, number>();
  questions.forEach((q, i) => {
    const t = q.options[ok.charCodeAt(i) - 97].t;
    counts.set(t, (counts.get(t) ?? 0) + 1);
  });
  return [...counts.entries()]
    .map(([t, n]) => ({ t, n, pct: Math.round((n / questions.length) * 100) }))
    .sort((a, b) => b.n - a.n);
}
