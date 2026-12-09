import type { Playbook, PlanPreviewData } from "./types";

/**
 * What the paywall may show of each result's 7-day plan: its name, Day 1 in
 * full (title and action) and Days 2 to 7 by title. Nothing else: no "watch"
 * notes, no later actions, no decoders. Built on the server from the paid
 * playbooks (lib/funnel/paid.ts) and passed to the page as plain data.
 */
export function planPreviewOf(playbooks: Record<string, Playbook>): PlanPreviewData {
  const out: PlanPreviewData = {};
  for (const [id, p] of Object.entries(playbooks)) {
    const [first, ...later] = [...p.litmus].sort((a, b) => a.day - b.day);
    if (!first) continue;
    out[id] = { name: p.litmusName, first: { title: first.title, action: first.action }, later: later.map((d) => d.title) };
  }
  return out;
}
