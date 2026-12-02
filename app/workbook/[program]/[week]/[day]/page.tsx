import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { programBySlug, sessionOf, nextSession } from "@/lib/programs/registry";
import { ACCESS_COOKIE, ownsProgramme, readAccessToken } from "@/lib/stripe/access";
import SessionView from "@/components/program/SessionView";
import WorkbookGate from "@/components/workbook/WorkbookGate";
import { FREE_WEEKS } from "@/lib/programs/free";

/**
 * Rendered on every request, because the paid weeks depend on who is
 * asking: the server reads the signed access cookie, and a visitor
 * without access gets the lock screen with none of the session in it.
 * These pages used to be built ahead of time with every exercise inside,
 * hidden only by a check in the browser. Week 1 stays free for everyone.
 */
export const dynamic = "force-dynamic";

const n = (seg: string, prefix: string) => {
  const m = new RegExp(`^${prefix}-(\\d+)$`).exec(seg);
  return m ? Number(m[1]) : NaN;
};

export async function generateMetadata({ params }: { params: Promise<{ program: string; week: string; day: string }> }): Promise<Metadata> {
  const { program, week, day } = await params;
  const p = programBySlug(program);
  const found = p && sessionOf(p, n(week, "week"), n(day, "day"));
  if (!p || !found) return {};
  // Exercise pages are for people doing the programme, not for search: keep
  // them out of the index so Google spends its time on the quizzes.
  // A paid session's intro is part of what is sold, so it stays out of the page head.
  const description = found.week.week > FREE_WEEKS ? p.subtitle : found.session.intro;
  return { title: `${found.session.title} · ${p.title}`, description, robots: { index: false, follow: true } };
}

export default async function SessionPage({ params }: { params: Promise<{ program: string; week: string; day: string }> }) {
  const { program, week, day } = await params;
  const p = programBySlug(program);
  const w = n(week, "week");
  const d = n(day, "day");
  const found = p && p.status === "live" ? sessionOf(p, w, d) : null;
  if (!p || !found) notFound();

  const weeks = p.weeks!;
  const href = `/workbook/${p.slug}/week-${w}/day-${d}`;
  const lockedWeeks = `Weeks 2 to ${weeks.length}`;
  const lockedCount = `${(weeks.length - 1) * 5} more sessions`;

  if (w > FREE_WEEKS) {
    const claims = readAccessToken((await cookies()).get(ACCESS_COOKIE)?.value);
    if (!ownsProgramme(claims, p.slug)) {
      return (
        <WorkbookGate week={w} access="denied" returnTo={href} programTitle={p.title} lockedWeeks={lockedWeeks} lockedCount={lockedCount} programSlug={p.slug}>
          {null}
        </WorkbookGate>
      );
    }
  }

  const flat = weeks.flatMap((x) => x.sessions.map((s) => ({ week: x.week, day: s.day })));
  const i = flat.findIndex((x) => x.week === w && x.day === d);

  return (
    <SessionView
      program={{ slug: p.slug, title: p.title, accent: p.accent, safety: p.safety, totalWeeks: weeks.length }}
      week={{ week: found.week.week, theme: found.week.theme }}
      session={found.session}
      next={nextSession(p, w, d)}
      prev={i > 0 ? flat[i - 1] : null}
      isLastOfWeek={found.week.sessions[found.week.sessions.length - 1].day === d}
      access="granted"
    />
  );
}
