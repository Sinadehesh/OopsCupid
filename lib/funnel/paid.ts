import type { Playbook, PlanPreviewData, ScriptPack, ScriptPreviewData } from "./types";
import type { FunnelSlug } from "./slugs";
import { makeCanOrWontProducts } from "./quizzes/can-or-wont-products";
import { pickMePlaybooks, clapbackScriptPack } from "./quizzes/pick-me-products";
import { avoidantPlaybooks, noChaseScriptPack } from "./quizzes/avoidant-products";
import { mamasBoyPlaybooks, mumScriptPack } from "./quizzes/mamas-boy-products";
import { funnelQuiz } from "./registry";
import { planPreviewOf } from "./planPreview";

/**
 * SERVER ONLY. The paid part of each funnel quiz: the per-result playbooks
 * (7-day plan, decoders) and the script pack.
 *
 * Never import this from a client component: it would ship every paid word
 * to every visitor. It is read by /api/funnel/content, which checks the
 * signed entitlement cookie first, and by lib/funnel/page.tsx (a server
 * component) only to build the public preview below.
 */
const boyfriend = makeCanOrWontProducts({ he: "he", him: "him", his: "his", himself: "himself", partner: "boyfriend" });
const girlfriend = makeCanOrWontProducts({ he: "she", him: "her", his: "her", himself: "herself", partner: "girlfriend" });

export const PAID: Record<FunnelSlug, { playbooks: Record<string, Playbook>; scriptPack: ScriptPack }> = {
  "is-my-boyfriend-stupid": boyfriend,
  "is-my-girlfriend-dumb": girlfriend,
  "is-my-friend-a-pick-me": { playbooks: pickMePlaybooks, scriptPack: clapbackScriptPack },
  "is-he-avoidant": { playbooks: avoidantPlaybooks, scriptPack: noChaseScriptPack },
  "is-he-a-mamas-boy": { playbooks: mamasBoyPlaybooks, scriptPack: mumScriptPack },
};

/**
 * What the paywall and checkout may show of the pack: every scenario name and
 * the one sample first line each result leads with. Nothing else.
 */
export function scriptPreviewFor(slug: FunnelSlug): ScriptPreviewData {
  const pack = PAID[slug].scriptPack;
  const quiz = funnelQuiz(slug);
  const leads = new Set<string>([pack.scripts[0]?.id, ...(quiz?.results ?? []).map((r) => r.bumpPreview?.[0])].filter(Boolean) as string[]);
  return {
    scenarios: pack.scripts.map((s) => ({ id: s.id, scenario: s.scenario })),
    samples: Object.fromEntries(pack.scripts.filter((s) => leads.has(s.id)).map((s) => [s.id, s.first])),
  };
}

/** What the paywall may show of each result's 7-day plan (lib/funnel/planPreview.ts). */
export function planPreviewFor(slug: FunnelSlug): PlanPreviewData {
  return planPreviewOf(PAID[slug].playbooks);
}
