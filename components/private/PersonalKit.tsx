"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import {
  areaLabel,
  areasWeakestFirst,
  bandOf,
  loadCheck,
  lowAnswers,
  orderSections,
  overallScore,
  ruleMatches,
  safetyShows,
  type AnswerRule,
} from "@/lib/private/score";
import type { PrivateTest, SavedCheck } from "@/lib/private/types";
import { ForgetButton, SafetyCard } from "./Discreet";
import { barColour, btnPrimary, card, eyebrow, linkQuiet, serif } from "./style";

/**
 * The personal layer of a bought Private kit. Her answers never leave the
 * browser, so the server sends the kit with every note and rule, and this
 * picks the ones her saved check points to: her low answers with what they
 * mean, the places her answers pull against each other, her own words, and
 * the order to read the kit in (weakest area first).
 */

type SectionMeta = { id: string; title: string; area?: string; fixed?: "start" | "end"; minutes?: number };
type Timetable = {
  slots: string[];
  before: { when: string; what: string }[];
  between?: { afterSlot: number; when: string; what: string }[];
  after: { when: string; what: string }[];
};

function useSavedCheck(test: PrivateTest) {
  // undefined while reading, null when this device has no check.
  const [saved, setSaved] = useState<SavedCheck | null | undefined>(undefined);
  useEffect(() => {
    // Her check lives in browser storage, readable only after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSaved(loadCheck(test));
  }, [test]);
  return saved;
}

function formatDate(iso: string): string {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export function PersonalPanel({
  test,
  checkHref,
  notes,
  contradictions,
  wordsIntro,
  sections,
  timetable,
}: {
  test: PrivateTest;
  checkHref: string;
  notes: Record<string, string>;
  contradictions: (AnswerRule & { id: string; text: string })[];
  wordsIntro: string;
  sections: SectionMeta[];
  timetable?: Timetable;
}) {
  const saved = useSavedCheck(test);
  if (saved === undefined) return <div className="min-h-[120px]" aria-hidden />;

  if (!saved) {
    return (
      <section className={`${card} p-6 md:p-7`}>
        <p className={eyebrow}>Make it yours</p>
        <h2 style={serif} className="text-[26px] leading-tight text-[#1B2233] mt-2">
          Take the free check on this device
        </h2>
        <p className="text-[16px] text-[#3A4152] leading-relaxed mt-3">
          The kit reads your check from this browser: your answers, what each low one means, where your answers pull in different
          directions, and the order to read it in. Took it on another device? Your answers stayed there, so take it again here. It
          takes about three minutes.
        </p>
        <div className="mt-5">
          <Link href={checkHref} className={btnPrimary}>
            Take the check
          </Link>
        </div>
        <Order sections={sections} timetable={timetable} test={test} answers={null} />
        {test.discreet && <Forget test={test} />}
      </section>
    );
  }

  const answers = saved.answers;
  const band = bandOf(test, overallScore(test, answers));
  const areas = areasWeakestFirst(test, answers);
  const lows = lowAnswers(test, answers).filter((l) => notes[l.question.id]);
  const hits = contradictions.filter((c) => ruleMatches(c, answers));
  const when = formatDate(saved.at);
  const safety = safetyShows(test, answers) ? test.safety : undefined;

  return (
    <section className={`${card} p-6 md:p-8`} aria-label="Built from your answers">
      {safety && (
        <div className="mb-10">
          <SafetyCard safety={safety} />
        </div>
      )}
      <p className={eyebrow}>Built from your answers</p>
      <h2 style={serif} className="text-[28px] md:text-[34px] leading-tight text-[#1B2233] mt-2">
        {band.title}
      </h2>
      <p className="text-[14px] text-[#5B6272] mt-2">
        From the check you took{when ? ` on ${when}` : ""} on this device.{" "}
        <Link href={checkHref} className={linkQuiet}>
          Retake it
        </Link>{" "}
        and this page follows.
      </p>

      <ul className="space-y-3 mt-6">
        {areas.map(({ area, score }) => (
          <li key={area.id}>
            <div className="flex justify-between gap-3 text-[15px]">
              <span className="text-[#1B2233]">{area.name}</span>
              <span className="font-semibold shrink-0" style={{ color: barColour(score as number) }}>
                {areaLabel(score as number)}
              </span>
            </div>
            <div className="h-1.5 bg-[#E8E2D6] rounded-full mt-1.5" aria-hidden>
              <div
                className="h-1.5 rounded-full"
                style={{ width: `${Math.max(6, Math.round((score as number) * 100))}%`, background: barColour(score as number) }}
              />
            </div>
          </li>
        ))}
      </ul>

      <h3 style={serif} className="text-[24px] text-[#1B2233] mt-10">
        What your answers mean
      </h3>
      {lows.length ? (
        <ol className="mt-4 space-y-5">
          {lows.map(({ question, answer }) => (
            <li key={question.id} className="border-l-2 border-[#9C7A3C] pl-4">
              <p className="text-[14px] text-[#5B6272] leading-snug">{question.prompt}</p>
              <p className="text-[16px] font-semibold text-[#1B2233] mt-1">You answered: &ldquo;{answer.label}&rdquo;</p>
              <p className="text-[16px] text-[#2A3142] leading-relaxed mt-1.5">{notes[question.id]}</p>
            </li>
          ))}
        </ol>
      ) : (
        <p className="text-[16px] text-[#3A4152] leading-relaxed mt-3">
          None of your answers fell in the low range. The sections below are about keeping it that way, in the same order as your
          scores.
        </p>
      )}

      <h3 style={serif} className="text-[24px] text-[#1B2233] mt-10">
        Where your answers pull in different directions
      </h3>
      {hits.length ? (
        <ul className="mt-4 space-y-4">
          {hits.map((c) => (
            <li key={c.id} className="text-[16px] text-[#2A3142] leading-relaxed">
              {c.text}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-[16px] text-[#3A4152] leading-relaxed mt-3">
          None of your answers pulled against each other: what you said fits together.
        </p>
      )}

      {saved.words && (
        <>
          <h3 style={serif} className="text-[24px] text-[#1B2233] mt-10">
            In your own words
          </h3>
          <blockquote className="mt-4 border-l-2 border-[#9C7A3C] pl-4 text-[18px] italic text-[#1B2233] leading-relaxed">
            &ldquo;{saved.words}&rdquo;
          </blockquote>
          <p className="text-[15px] text-[#3A4152] leading-relaxed mt-3">{wordsIntro}</p>
        </>
      )}

      <Order sections={sections} timetable={timetable} test={test} answers={answers} />
      {test.discreet && <Forget test={test} />}
    </section>
  );
}

/** Discreet kits: clear the check and the worksheets from this device, then reload so nothing stays on screen. */
function Forget({ test }: { test: PrivateTest }) {
  return (
    <p className="mt-10 border-t border-[#D9D3C7] pt-5 text-[14px] text-[#5B6272] print:hidden">
      <ForgetButton test={test} onDone={() => window.location.reload()} />
      <span className="block mt-1">Your answers and worksheets are kept in this browser only. Clearing them can&apos;t be undone.</span>
    </p>
  );
}

function Order({
  sections,
  timetable,
  test,
  answers,
}: {
  sections: SectionMeta[];
  timetable?: Timetable;
  test: PrivateTest;
  answers: Record<string, number> | null;
}) {
  const order = orderSections(sections, test, answers);
  const label = answers ? "weakest area first" : "the kit's own order until you take the check";

  if (timetable) {
    const areaSections = order.filter((s) => !s.fixed);
    const rows: { when: string; what: string; href?: string }[] = [
      ...timetable.before.map((b) => ({ when: b.when, what: b.what })),
      ...timetable.slots.flatMap((slot, idx) => {
        const s = areaSections[idx];
        return [
          ...(s ? [{ when: slot, what: s.title, href: `#${s.id}` }] : []),
          ...(timetable.between ?? []).filter((b) => b.afterSlot === idx).map((b) => ({ when: b.when, what: b.what })),
        ];
      }),
      ...areaSections.slice(timetable.slots.length).map((s) => ({ when: "Any time", what: s.title, href: `#${s.id}` })),
      ...timetable.after.map((a) => ({ when: a.when, what: a.what })),
    ];
    return (
      <div className="mt-10">
        <h3 style={serif} className="text-[24px] text-[#1B2233]">
          Your weekend
        </h3>
        <p className="text-[14px] text-[#5B6272] mt-1">Sessions in {label}.</p>
        <table className="w-full mt-4 text-[15px]">
          <tbody>
            {rows.map((r) => (
              <tr key={r.when + r.what} className="border-t border-[#D9D3C7] align-top">
                <td className="py-2.5 pr-4 text-[#5B6272] whitespace-nowrap">{r.when}</td>
                <td className="py-2.5 text-[#1B2233]">
                  {r.href ? (
                    <a href={r.href} className={linkQuiet}>
                      {r.what}
                    </a>
                  ) : (
                    r.what
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div className="mt-10">
      <h3 style={serif} className="text-[24px] text-[#1B2233]">
        Your order
      </h3>
      <p className="text-[14px] text-[#5B6272] mt-1">Sections in {label}.</p>
      <ol className="mt-4 space-y-2">
        {order.map((s, i) => (
          <li key={s.id} className="flex gap-3 text-[16px]">
            <span className="text-[#9C7A3C] w-5 shrink-0">{i + 1}.</span>
            <a href={`#${s.id}`} className={`text-[#1B2233] ${linkQuiet}`}>
              {s.title}
            </a>
            {s.minutes ? <span className="text-[#5B6272] shrink-0">· {s.minutes} min</span> : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** The kit's sections, moved into her order once her check is read (keyed, so worksheets keep their state). */
export function OrderedSections({
  test,
  items,
}: {
  test: PrivateTest;
  items: { id: string; area?: string; fixed?: "start" | "end"; node: ReactNode }[];
}) {
  const saved = useSavedCheck(test);
  const ordered = orderSections(items, test, saved?.answers ?? null);
  return (
    <>
      {ordered.map((it) => (
        <div key={it.id}>{it.node}</div>
      ))}
    </>
  );
}
