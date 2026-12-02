import "server-only";
import type { Program, ProgramOutline, Week } from "./types";
import { PROGRAM_META } from "./meta";
import { TRUST_YOUR_OWN_MIND } from "./content/trust-your-own-mind";
import { EARNED_SECURITY } from "./content/earned-security";
import { CHOOSING_DIFFERENTLY } from "./content/choosing-differently";
import { LETTING_PEOPLE_IN } from "./content/letting-people-in";
import { FRIENDSHIPS_THAT_GIVE_BACK } from "./content/friendships-that-give-back";
import { AFTER_THE_DOUBT } from "./content/after-the-doubt";
import { LOVING_SOMEONE_WHO_PULLS_AWAY } from "./content/loving-someone-who-pulls-away";

/**
 * EVERY PROGRAMME, AND WHICH QUIZZES FEED IT
 *
 * Fifteen quizzes, seven programmes. Several quizzes measure the same
 * underlying problem from different angles (five of them are about who
 * someone is drawn to), so one programme per underlying problem is both
 * the honest mapping and the one that can actually be written well.
 *
 * Build order is revenue order: the programme behind the paid-social
 * funnel first, then the largest search demand, then the programme five
 * quizzes feed. See docs/PROGRAMS.md.
 *
 * A programme with status "outline" is a plan. It is never listed as
 * available and never sold: the outline is the structure its content is
 * written against, nothing more.
 */

/** Outline derived from written content, so the two can never disagree. */
function outlineOf(weeks: Week[]): ProgramOutline[] {
  return weeks.map((w) => ({
    week: w.week,
    theme: w.theme,
    sessions: w.sessions.map((s) => ({ title: s.title, technique: s.technique })),
  }));
}

const o = (week: number, theme: string, sessions: [string, string][]): ProgramOutline => ({
  week,
  theme,
  sessions: sessions.map(([title, technique]) => ({ title, technique })),
});

/** The written sessions of each programme, by slug. */
const WEEKS: Record<string, Week[]> = {
  "trust-your-own-mind": TRUST_YOUR_OWN_MIND,
  "earned-security": EARNED_SECURITY,
  "choosing-differently": CHOOSING_DIFFERENTLY,
  "letting-people-in": LETTING_PEOPLE_IN,
  "friendships-that-give-back": FRIENDSHIPS_THAT_GIVE_BACK,
  "after-the-doubt": AFTER_THE_DOUBT,
  "loving-someone-who-pulls-away": LOVING_SOMEONE_WHO_PULLS_AWAY,
};

export const PROGRAMS: Program[] = PROGRAM_META.map((m) => {
  const weeks = WEEKS[m.slug];
  return { ...m, weeks, outline: outlineOf(weeks ?? []) };
});

export const LIVE_PROGRAMS = PROGRAMS.filter((p) => p.status === "live" && p.weeks?.length);

export function programBySlug(slug: string): Program | undefined {
  return PROGRAMS.find((p) => p.slug === slug);
}

/** The programme a quiz's buyers should be offered, if one is live. */
export function programForQuiz(quizPath: string): Program | undefined {
  const path = quizPath.replace(/\/premium$/, "");
  return LIVE_PROGRAMS.find((p) => p.forQuizzes.includes(path));
}

export function sessionOf(program: Program, week: number, day: number) {
  const w = program.weeks?.find((x) => x.week === week);
  const s = w?.sessions.find((x) => x.day === day);
  return w && s ? { week: w, session: s } : null;
}

/** The session after this one, for the "next" button. */
export function nextSession(program: Program, week: number, day: number): { week: number; day: number } | null {
  const w = program.weeks?.find((x) => x.week === week);
  if (!w) return null;
  if (w.sessions.some((s) => s.day === day + 1)) return { week, day: day + 1 };
  const nw = program.weeks?.find((x) => x.week === week + 1);
  return nw ? { week: nw.week, day: nw.sessions[0].day } : null;
}
