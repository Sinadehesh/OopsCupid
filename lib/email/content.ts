import { funnelQuiz } from "@/lib/funnel/registry";
import { isFunnelSlug } from "@/lib/funnel/slugs";
import { tickTestBySlug, type TickBand } from "@/lib/quizzes/tickTests";
import { typeQuiz } from "@/lib/quizzes/typeQuizzes";
import { quizRegistry } from "@/lib/quizzes/registry";
import { STRIPE_PRODUCTS } from "@/lib/stripe/products";
import { isManualSlug, makeManualLabel, manualBullets, manualModel } from "@/lib/manual/catalogue";
import { priceOf } from "@/lib/pricing";

/**
 * What goes in a result email, for every kind of test on the site.
 *
 * The words come from our own quiz data, looked up here from ids the browser
 * sends, so the endpoint can't be used to email anyone arbitrary text. The one
 * exception is the long tests, which compute their results in ten different
 * engines: for those the browser sends the result's name, and cleanTitle()
 * only lets through a short plain name (no links, no @, no markup).
 *
 * The offer follows the quiz's bucket (lib/pricing.ts), exactly as the result
 * page does: a joke quiz's email offers its Owner's Manual or nothing, a
 * relatable one only its tactical breakdown, and only a clinical one the full
 * report.
 */
export type EmailKind = "funnel" | "tick" | "type" | "test";

export interface MailOffer {
  /** Small line above the product name. */
  kicker: string;
  name: string;
  price: string;
  pitch?: string;
  /** Short, true, countable. At most 4 are shown. */
  bullets: string[];
  button: string;
  /** Site path of the one-tap checkout (/api/email/buy?...). The route adds the buyer's email token. */
  buyPath: string;
  fine: string;
}

export interface ResultMail {
  kind: EmailKind;
  /** Lead.quizType and the counter's quiz name: the slug without a leading slash. */
  slug: string;
  quizName: string;
  /** Where "Back to my result" goes. */
  path: string;
  label?: string;
  title: string;
  blurb?: string;
  summary?: string;
  points?: { heading: string; text: string }[];
  offer?: MailOffer;
  subject: string;
}

const REPORT = STRIPE_PRODUCTS["premium-report"];
/** Same promise as the checklist pages' report card (components/tick/TickPicker.tsx). */
const REPORT_FINE =
  "After paying you take the full test and the report is built from your answers. It also unlocks every report, read and guide on the site. One payment, no subscription, 7-day refund.";
const REPORT_FINE_TAKEN =
  "Opens on the phone you took the test on (anywhere else, retake it and it opens at the end). It also unlocks every report, read and guide on the site. One payment, no subscription, 7-day refund.";

const strip = (s: string) => s.replace(/^\/+/, "").split(/[?#]/)[0];
export const money = (n: number) => `$${n.toFixed(2)}`;
/** "Your receipts: every flagged answer quoted back…" → "Your receipts". Long bullets read badly in an email. */
export const head = (b: string) => {
  const i = b.indexOf(":");
  return i > 0 && i <= 60 ? b.slice(0, i) : b;
};

/** The long tests: quizRegistry entries that are quizzes, minus the 12-question funnel ones. */
export function longTest(slug: string) {
  const s = strip(slug);
  return quizRegistry.find((q) => q.isQuiz && strip(q.slug) === s && !isFunnelSlug(s));
}

export function reportOffer(testSlug: string, opts: { pitch?: string; bullets?: string[]; taken: boolean }): MailOffer {
  const s = strip(testSlug);
  return {
    kicker: "Want the full picture?",
    name: "The full report",
    price: REPORT.displayPrice,
    pitch: opts.pitch,
    bullets: (
      opts.bullets ?? [
        "The full written report behind your result, built from your answers",
        "What every part of your score means, section by section",
        "It also unlocks every report, read and guide on OopsCupid",
      ]
    ).slice(0, 4),
    button: `Unlock my full report · ${REPORT.displayPrice}`,
    buyPath: `/api/email/buy?k=report&q=${encodeURIComponent(s)}`,
    fine: opts.taken ? REPORT_FINE_TAKEN : REPORT_FINE,
  };
}

/** The Owner's Manual for this result, on the comedy quizzes that have one. */
export function manualOffer(slug: string, type: string): MailOffer | undefined {
  if (!isManualSlug(slug)) return undefined;
  const model = manualModel(slug, type);
  if (!model) return undefined;
  const price = priceOf("ownersManual");
  return {
    kicker: model.headline,
    name: "The Owner's Manual",
    price,
    pitch: model.sub,
    bullets: manualBullets(slug),
    button: `${makeManualLabel(slug)} · ${price}`,
    // To the manual's own page, not straight to checkout: the name for the cover is typed there.
    buyPath: `/api/email/buy?k=manual&q=${encodeURIComponent(slug)}&r=${encodeURIComponent(type)}`,
    fine: "It's made from your answers, so open it on the phone you took the quiz on (anywhere else, take the quiz again first). One payment, no subscription. Not funny? Full refund within 7 days, no questions asked.",
  };
}

/** A long test's result name, or null. Short plain words only: this text comes from the browser. */
export function cleanTitle(v: unknown): string | null {
  if (typeof v !== "string") return null;
  const t = v.replace(/\s+/g, " ").trim();
  if (t.length < 2 || t.length > 60) return null;
  if (!/^[\p{L}\p{N} '’"“”&()+,.!?:%-]+$/u.test(t)) return null;
  if (/https?|www|\.[a-z]{2,}/i.test(t)) return null;
  return t;
}

function bandOf(count: number, total: number): TickBand {
  // Same thresholds as scoreTick() in lib/quizzes/tickTests.ts.
  return count >= Math.ceil(total / 2) ? "system" : count >= Math.ceil(total / 4) ? "pattern" : count >= 1 ? "few" : "none";
}

export function buildResultMail(input: { kind?: unknown; quiz?: unknown; result?: unknown; count?: unknown; title?: unknown }): ResultMail | null {
  const kind = (input.kind ?? "funnel") as EmailKind;
  const slug = typeof input.quiz === "string" ? strip(input.quiz) : "";
  if (!slug) return null;

  if (kind === "funnel") {
    if (!isFunnelSlug(slug)) return null;
    const quiz = funnelQuiz(slug)!;
    const result = quiz.results.find((r) => r.id === input.result);
    if (!result) return null;
    return {
      kind,
      slug,
      quizName: quiz.shortName ?? quiz.title,
      path: `/${slug}`,
      label: result.label,
      title: result.title,
      blurb: result.blurb,
      summary: result.summary,
      subject: `Your result: ${result.title}`,
      offer: quiz.bucket === "pure_comedy" ? manualOffer(slug, result.id) : {
        kicker: "Want the full picture?",
        name: quiz.unlock.name,
        price: money(quiz.unlock.price),
        pitch: result.teaser,
        bullets: quiz.unlock.bullets.slice(0, 4).map(head),
        button: `Get ${quiz.unlock.name.replace(/^The /, "the ")} · ${money(quiz.unlock.price)}`,
        buyPath: `/api/email/buy?k=funnel&q=${encodeURIComponent(slug)}`,
        fine: "One payment, no subscription. Opens on the phone you took the quiz on (anywhere else, retake it and it opens at the end). Not useful? Full refund within 7 days, no questions asked.",
      },
    };
  }

  if (kind === "tick") {
    const test = tickTestBySlug(slug);
    if (!test || isFunnelSlug(slug)) return null;
    const total = test.items.length;
    const count = typeof input.count === "number" && Number.isInteger(input.count) ? input.count : -1;
    if (count < 0 || count > total) return null;
    const band = bandOf(count, total);
    const title = band === "none" ? `You haven't ${test.verb} any of these` : `You've ${test.verb} ${count} of the ${total}`;
    return {
      kind,
      slug,
      quizName: test.question,
      path: `/${slug}`,
      label: test.short,
      title,
      blurb: test.verdicts[band],
      subject: `Your result: ${test.short} (${count} of ${total})`,
      offer:
        band === "none" || test.bucket !== "clinical_diagnostic"
          ? undefined
          : reportOffer(test.full.href, { pitch: test.report.pitch, bullets: test.report.bullets, taken: false }),
    };
  }

  if (kind === "type") {
    const quiz = typeQuiz(slug);
    const key = typeof input.result === "string" ? input.result : "";
    const p = quiz && Object.prototype.hasOwnProperty.call(quiz.types, key) ? quiz.types[key] : null;
    if (!quiz || !p) return null;
    const full = longTest(quiz.own.href);
    return {
      kind,
      slug,
      quizName: quiz.title,
      path: `/${slug}`,
      label: quiz.resultLabel,
      title: `${p.emoji} ${p.title}`,
      blurb: p.line,
      summary: p.body,
      points: [
        { heading: "💪 Your superpower", text: p.strength },
        { heading: "👀 Watch out", text: p.watch },
        { heading: "✨ Try this", text: p.tip },
      ],
      subject: `Your result: ${p.title}`,
      offer: full && quiz.bucket === "clinical_diagnostic"
        ? reportOffer(full.slug, {
            pitch: `This was the 1-minute version. The full ${full.questionCount ? `${full.questionCount}-question ` : ""}test goes deeper, and its full report explains every part of what it finds.`,
            taken: false,
          })
        : manualOffer(slug, key),
    };
  }

  if (kind === "test") {
    const test = longTest(slug);
    if (!test) return null;
    const title = cleanTitle(input.title);
    return {
      kind,
      slug,
      quizName: test.title,
      path: `/${slug}`,
      label: "Your result",
      title: title ?? test.title,
      summary: title ? undefined : "Your result is saved on the phone you took the test on.",
      subject: title ? `Your result: ${title}` : `Your result: ${test.title}`,
      offer: reportOffer(slug, { taken: true }),
    };
  }

  return null;
}
