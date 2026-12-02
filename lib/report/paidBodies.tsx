import "server-only";
import React from "react";
import InfidelityPremiumReport from "@/app/is-he-cheating/_components/InfidelityPremiumReport";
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
import { generatePremiumReport } from "@/app/actions/generatePremiumReport";
import { buildAttachmentFallback } from "@/lib/report/attachmentFallback";
import type { PaidReportKind } from "./paidKinds";

/**
 * SERVER ONLY. The six hand-built paid reports, rendered here for buyers
 * (app/actions/paidReport.tsx checks the access cookie first). Each takes
 * what the quiz saved on her device, keyed by storage key, exactly as the
 * old client pages read it; the pages now only send it here.
 */
/* eslint-disable @typescript-eslint/no-explicit-any */

type Saved = Record<string, any>;

function normalizeInfidelity(raw: any) {
  const score = typeof raw?.score === "number" ? raw.score : 65;
  const rl = raw?.riskLevel;
  const riskLevel = rl === "SEVERE" || rl === "ELEVATED" || rl === "MODERATE" ? rl : "ELEVATED";
  const v = raw?.vectors ?? {};
  const num = (x: unknown) => (typeof x === "number" ? x : score);
  return {
    score,
    riskLevel,
    email: "",
    archetype: typeof raw?.archetype === "string" ? raw.archetype : undefined,
    flaggedCount: typeof raw?.flaggedCount === "number" ? raw.flaggedCount : undefined,
    answeredCount: typeof raw?.answeredCount === "number" ? raw.answeredCount : undefined,
    vectors: { digital: num(v.digital), chronological: num(v.chronological), intimacy: num(v.intimacy), micro: num(v.micro) },
  } as const;
}

/** The quiz on /is-he-manipulative shows five buttons, 1 to 5. */
const MANIPULATION_SCALE = ["Never", "Rarely", "Sometimes", "Often", "Always"];
const SABOTAGE_SCALE = ["Never", "Rarely", "Sometimes", "Often", "Very Often"];

export async function paidBody(kind: PaidReportKind, saved: Saved): Promise<React.ReactNode | null> {
  switch (kind) {
    case "infidelity": {
      const raw = saved.infidelity_result;
      if (!raw) return null;
      return (
        <>
          <InfidelityPremiumReport data={normalizeInfidelity(raw)} />
          <YourAnswersSection
            accent="#dd1c1a"
            evidence={raw.rawAnswers ? buildEvidence(fromBattery(infidelityQuestions as any), raw.rawAnswers) : undefined}
          />
        </>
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
      // The AI pass is an enhancement, not the product: if it fails, the
      // buyer gets the written report rather than an error.
      let report: any = null;
      try {
        const res: any = await generatePremiumReport(userData.profile?.attachment || {}, userData.demographics || {}, userData.rawAnswers || {});
        if (res?.success && res.report) report = res.report;
      } catch {
        report = null;
      }
      return <AttachmentPremiumBody premiumData={report ?? buildAttachmentFallback(userData.profile?.attachment)} userData={userData} />;
    }
  }
  return null;
}
