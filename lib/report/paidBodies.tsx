import "server-only";
import React from "react";
import InfidelityBreakdown, { InfidelityAreaCard } from "@/app/is-he-cheating/_components/InfidelityBreakdown";
import { AREA_LABEL, AREAS as INFIDELITY_AREAS, safetyFlag } from "@/lib/report/infidelity/breakdown";
import { generateInfidelityProfile } from "@/lib/psychometrics/infidelity/scoring";
import ManipulationBreakdown, { ManipulationAreaCard } from "@/app/is-he-manipulative/_components/ManipulationBreakdown";
import { scoreManipulation, AREA_LABEL as MANIP_AREA_LABEL, type Area as ManipArea } from "@/lib/psychometrics/manipulation/areas";
import SabotagePremiumReport from "@/app/why-do-i-sabotage-relationships/_components/SabotagePremiumReport";
import ToxicAttractionReport from "@/app/why-do-i-attract-toxic-people/_components/PremiumReport";
import FriendRolePremiumBody from "@/app/friend-group-role/_components/FriendRolePremiumBody";
import AttachmentPremiumBody, { DomainCard } from "@/app/attachment-style-quiz/_components/AttachmentPremiumBody";
import { domainScores } from "@/lib/report/attachment/breakdown";
import YourAnswersSection from "@/components/report/premium/YourAnswersSection";
import ScriptsAndPlan from "@/components/report/premium/ScriptsAndPlan";
import ProgramOffer from "@/components/program/ProgramOffer";
import OfferLadder from "@/components/offers/OfferLadder";
import { buildEvidence, fromBattery, humanise } from "@/lib/report/evidence";
import { infidelityQuestions } from "@/lib/psychometrics/infidelity/questions";
import { MANIPULATION_QUESTIONS } from "@/lib/psychometrics/manipulation/questions";
import { sabotageQuestions } from "@/lib/psychometrics/sabotage/questions";
import { calculateSabotageScore } from "@/lib/psychometrics/sabotage/scoring";
import { BAD_GUYS_QUESTIONS } from "@/app/why-do-i-attract-toxic-people/_data/questions";
import { calculateBadGuysScore } from "@/app/why-do-i-attract-toxic-people/_lib/scoring";
import { buildBadGuysDossier } from "@/app/why-do-i-pick-bad-guys/_lib/dossier";
import type { PaidReportKind } from "./paidKinds";

/**
 * SERVER ONLY. The six hand-built paid reports, rendered here for buyers
 * (app/actions/paidReport.tsx checks the access cookie first). Each takes
 * what the quiz saved on her device, keyed by storage key, exactly as the
 * old client pages read it; the pages now only send it here.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */

type Saved = Record<string, any>;

/** The quiz on /is-he-manipulative shows five buttons, 1 to 5. */
const MANIPULATION_SCALE = ["Never", "Rarely", "Sometimes", "Often", "Always"];
const MANIP_SUBSCALE_AREA: Record<string, ManipArea> = {
  severe_psych_abuse: "threats",
  coercive_emotional: "putdowns",
  restrictive_isolating: "isolation",
  financial_abuse: "money",
};
const SABOTAGE_SCALE = ["Never", "Rarely", "Sometimes", "Often", "Very Often"];

/** Her cheating-quiz scores: re-scored from her answers when saved, else the four saved scores. */
function infidelityInput(raw: any) {
  const answers = raw?.rawAnswers && typeof raw.rawAnswers === "object" ? raw.rawAnswers : undefined;
  const profile = answers ? generateInfidelityProfile(answers) : null;
  const v = raw?.vectors ?? {};
  const num = (x: unknown) => (typeof x === "number" ? x : undefined);
  const scores = profile
    ? profile.normalizedScores
    : { Digital: num(v.digital), Schedule: num(v.chronological), Emotion: num(v.intimacy), Defensive: num(v.micro) };
  const score = profile ? profile.suspicionIndex : num(raw?.score);
  return { answers, scores: scores as Record<string, number | undefined>, score };
}

/**
 * A free taste: one real section of her own paid report, shown before she
 * pays, so she buys what she has seen rather than a list. Same writing as
 * the report; the rest stays locked.
 */
export async function paidTaste(kind: PaidReportKind, saved: Saved): Promise<{ node: React.ReactNode; label: string } | null> {
  switch (kind) {
    case "attachment": {
      const scores = domainScores(saved.oc_saved_profile?.profile?.attachment);
      const pick = scores.find((d) => d.domain === "romantic") ?? scores[0];
      if (!pick) return null;
      return { node: <DomainCard s={pick} />, label: `This is 1 of the ${scores.length} areas in your full breakdown.` };
    }
    case "infidelity": {
      const { answers, scores } = infidelityInput(saved.infidelity_result);
      const present = INFIDELITY_AREAS.filter((a) => typeof scores[a] === "number");
      const top = [...present].sort((x, y) => (scores[y] ?? 0) - (scores[x] ?? 0))[0];
      if (!top) return null;
      return { node: <InfidelityAreaCard a={top} score={scores[top] ?? 0} rawAnswers={answers} />, label: `Your strongest area, 1 of the ${present.length} in your full breakdown.` };
    }
    case "manipulation": {
      const answers = saved.manipulation_result?.rawAnswers;
      const sc = scoreManipulation(answers && typeof answers === "object" ? answers : null);
      if (!sc) return null;
      const top = (Object.keys(sc.areas) as ManipArea[]).sort((x, y) => sc.areas[y] - sc.areas[x])[0];
      return { node: <ManipulationAreaCard a={top} score={sc.areas[top]} rawAnswers={answers} />, label: "Your strongest area, 1 of the 4 in your full breakdown." };
    }
  }
  return null;
}

export async function paidBody(kind: PaidReportKind, saved: Saved): Promise<React.ReactNode | null> {
  switch (kind) {
    case "infidelity": {
      const raw = saved.infidelity_result;
      if (!raw) return null;
      // Results saved since Dec 3 carry her answers, so everything is
      // scored again here from them. Older ones only kept four scores.
      const { answers, scores, score } = infidelityInput(raw);
      if (score === undefined) return null;
      return (
        <InfidelityBreakdown data={{ score, scores, rawAnswers: answers, safetyFlag: safetyFlag(answers) }}>
          <YourAnswersSection
            accent="#e11d48"
            evidence={answers ? buildEvidence(fromBattery(infidelityQuestions as any, (k) => AREA_LABEL[k as keyof typeof AREA_LABEL] ?? k), answers) : undefined}
          />
        </InfidelityBreakdown>
      );
    }
    case "manipulation": {
      const data = saved.manipulation_result;
      const answers = data?.rawAnswers && typeof data.rawAnswers === "object" ? data.rawAnswers : null;
      const scores = scoreManipulation(answers);
      if (!scores || !answers) return null;
      return (
        <ManipulationBreakdown s={scores} rawAnswers={answers}>
          <YourAnswersSection
            accent="#4F46E5"
            evidence={buildEvidence(
              (MANIPULATION_QUESTIONS as any[])
                .filter((q) => !q.premiumOnly)
                .map((q) => ({ id: q.id, text: q.stem, category: MANIP_AREA_LABEL[MANIP_SUBSCALE_AREA[q.subscale]] ?? humanise(q.subscale), options: MANIPULATION_SCALE, min: 1 })),
              answers
            )}
          />
        </ManipulationBreakdown>
      );
    }
    case "sabotage": {
      const answers: number[] | null = Array.isArray(saved.oc_sabotage_answers) ? saved.oc_sabotage_answers : null;
      const result = saved.oc_sabotage_result ?? (answers ? calculateSabotageScore(answers) : null);
      if (!result) return null;
      return (
        <main className="min-h-screen bg-[#fff1d0]">
          <SabotagePremiumReport result={result} />
          <YourAnswersSection
            accent="#dd1c1a"
            evidence={
              answers
                ? buildEvidence(
                    sabotageQuestions.map((q: any) => ({ id: q.id, text: q.text, category: humanise(q.subscale), options: SABOTAGE_SCALE, min: 0 })),
                    Object.fromEntries(sabotageQuestions.map((q: any, i: number) => [q.id, answers[i]]))
                  )
                : undefined
            }
          />
        </main>
      );
    }
    case "toxicAttraction": {
      const kept = saved.toxic_attraction_result;
      if (!kept) return null;
      // Scored again from her answers, so older saved results are right too.
      const data = kept.answers ? { ...kept, ...calculateBadGuysScore(kept.answers) } : kept;
      // The scripts and plan come from the sister quiz's report, which runs
      // the same scoring instrument; an older saved shape just leaves them out.
      let scripts: any[] = [];
      let plan: any[] = [];
      try {
        const d = buildBadGuysDossier(data);
        scripts = d.scripts;
        plan = d.plan;
      } catch {
        // keep them empty
      }
      return (
        <div className="min-h-screen bg-[#fafafa]">
          <ToxicAttractionReport data={data} />
          <YourAnswersSection
            accent="#f43f5e"
            evidence={
              data.answers
                ? buildEvidence(
                    BAD_GUYS_QUESTIONS.map((q) => ({ ...q, options: ["Never", "Rarely", "Sometimes", "Often", "Always"], min: 1 })),
                    data.answers
                  )
                : undefined
            }
            no="03"
          />
          <ScriptsAndPlan accent="#f43f5e" scripts={scripts} plan={plan} scriptsNo="04" planNo="05" />
          <ProgramOffer quizPath="/why-do-i-attract-toxic-people" />
          <OfferLadder
            topic="attraction-patterns"
            score={typeof data.totalScore === "number" ? Math.round(((data.totalScore - 50) / 200) * 100) : 55}
            heading="Break The Pattern, Three Ways"
            subheading="Pick the level of support that fits. One-time payment, no subscription."
          />
        </div>
      );
    }
    case "friendRole": {
      // The quiz saves { profile, rawAnswers }; the result page saves them flat.
      const kept = saved.friend_role_result;
      const profile = kept?.profile ? { ...kept.profile, rawAnswers: kept.rawAnswers } : kept;
      if (!profile?.primaryArchetype) return null;
      return <FriendRolePremiumBody profile={profile} />;
    }
    case "attachment": {
      const userData = saved.oc_saved_profile;
      if (!userData) return null;
      return <AttachmentPremiumBody userData={userData} />;
    }
  }
  return null;
}
