import "server-only";
import React from "react";
import InfidelityBreakdown from "@/app/is-he-cheating/_components/InfidelityBreakdown";
import { AREA_LABEL, safetyFlag } from "@/lib/report/infidelity/breakdown";
import { generateInfidelityProfile } from "@/lib/psychometrics/infidelity/scoring";
import ManipulationMasterReport from "@/components/report/ManipulationMasterReport";
import SabotagePremiumReport from "@/app/why-do-i-sabotage-relationships/_components/SabotagePremiumReport";
import ToxicAttractionReport from "@/app/why-do-i-attract-toxic-people/_components/PremiumReport";
import FriendRolePremiumBody from "@/app/friend-group-role/_components/FriendRolePremiumBody";
import AttachmentPremiumBody from "@/app/attachment-style-quiz/_components/AttachmentPremiumBody";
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
import { buildBadGuysDossier } from "@/app/why-do-i-pick-bad-guys/_lib/dossier";
import { scriptsFor, planFor } from "@/app/is-he-manipulative/_lib/scriptsPlan";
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
const SABOTAGE_SCALE = ["Never", "Rarely", "Sometimes", "Often", "Very Often"];

export async function paidBody(kind: PaidReportKind, saved: Saved): Promise<React.ReactNode | null> {
  switch (kind) {
    case "infidelity": {
      const raw = saved.infidelity_result;
      if (!raw) return null;
      // Results saved since Dec 3 carry her answers, so everything is
      // scored again here from them. Older ones only kept four scores.
      const answers = raw.rawAnswers && typeof raw.rawAnswers === "object" ? raw.rawAnswers : undefined;
      const profile = answers ? generateInfidelityProfile(answers) : null;
      const v = raw.vectors ?? {};
      const num = (x: unknown) => (typeof x === "number" ? x : undefined);
      const scores = profile
        ? profile.normalizedScores
        : { Digital: num(v.digital), Schedule: num(v.chronological), Emotion: num(v.intimacy), Defensive: num(v.micro) };
      const score = profile ? profile.suspicionIndex : num(raw.score);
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
      if (!data) return null;
      return (
        <>
          <ManipulationMasterReport data={data} />
          <YourAnswersSection
            accent="#dd1c1a"
            evidence={
              data.rawAnswers
                ? buildEvidence(
                    MANIPULATION_QUESTIONS.map((q: any) => ({ id: q.id, text: q.stem, category: humanise(q.subscale), options: MANIPULATION_SCALE, min: 1 })),
                    data.rawAnswers
                  )
                : undefined
            }
            no="03"
          />
          <ProgramOffer quizPath="/is-he-manipulative" />
          <ScriptsAndPlan accent="#4F46E5" scripts={scriptsFor(data.dominantPattern)} plan={planFor(data.dominantPattern)} scriptsNo="03" planNo="04" />
          <OfferLadder
            topic="manipulation"
            score={typeof data.score === "number" ? data.score : 55}
            heading="Your Next Move"
            subheading="Pick the level of support that matches how serious your results are. One-time payment, no subscription."
          />
        </>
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
      const data = saved.toxic_attraction_result;
      if (!data) return null;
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
            score={typeof data.score === "number" ? data.score : 55}
            heading="Break The Pattern, Three Ways"
            subheading="Pick the level of support that fits. One-time payment, no subscription."
          />
        </div>
      );
    }
    case "friendRole": {
      const profile = saved.friend_role_result;
      if (!profile) return null;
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
