import "server-only";
import type { Dossier } from "./dossier";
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
