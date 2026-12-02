import "server-only";
import type { Dossier, DossierTeaser } from "./dossier";
import { hasEvidence } from "./evidence";
import type { ReportKey } from "./reportKeys";
import { buildBadGuysDossier } from "@/app/why-do-i-pick-bad-guys/_lib/dossier";
import { buildToxicFriendDossier } from "@/app/toxic-friend-test/_lib/dossier";
import { buildFriendsBadDossier } from "@/app/are-my-friends-bad-for-me/_lib/dossier";
import { buildGaslightingDossier } from "@/app/is-he-gaslighting-me/_lib/dossier";
import { buildAttractionDossier } from "./quizzes/attraction";
import { buildAttractorDossier } from "./quizzes/attractor";
import { buildPartnerAttachmentDossier } from "./quizzes/partnerAttachment";
import { buildFriendUsedDossier } from "./quizzes/friendUsed";

/**
 * SERVER ONLY. Every paid report that is built from a saved quiz result.
 *
 * These functions hold the paid writing (the insights, deep dives, scripts
 * and plans), so they run here, in /api/report/dossier, after the access
 * cookie has been checked. They used to run in the browser, which put every
 * report's full text in the page code for anyone to read. Never import this
 * file from a client component; `server-only` fails the build if one does.
 */
// The saved results are whatever each quiz stored; each builder checks its own.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const REPORT_BUILDERS: Record<ReportKey, (raw: any) => Dossier> = {
  badGuys: buildBadGuysDossier,
  toxicFriend: buildToxicFriendDossier,
  friendsBad: buildFriendsBadDossier,
  gaslighting: buildGaslightingDossier,
  attraction: buildAttractionDossier,
  attractor: buildAttractorDossier,
  attractedType: buildAttractorDossier,
  partnerAttachment: buildPartnerAttachmentDossier,
  friendUsed: buildFriendUsedDossier,
};

/**
 * The free summary of a report: what a result page may show without
 * payment, and honest counts of what the full report adds (every number
 * here is read from the report itself, so the paywall can't overpromise).
 */
export function teaserOf(d: Dossier): DossierTeaser {
  return {
    quiz: d.quiz,
    title: d.title,
    scoreLabel: d.scoreLabel,
    score: d.score,
    band: { label: d.band.label, accent: d.band.accent, verdict: d.band.verdict },
    archetype: d.archetype,
    archetypeLabel: d.archetypeLabel,
    archetypeBlurb: d.archetypeBlurb,
    subscales: d.subscales.map((s) => ({ key: s.key, label: s.label, value: s.value })),
    contents: {
      evidence: hasEvidence(d.evidence),
      dimensions: d.subscales.filter((s) => d.insights[s.key]).length,
      deepDive: d.deepDive.length,
      scripts: d.scripts.length,
      planSteps: d.plan.length,
      faq: d.faq?.length ?? 0,
    },
  };
}
