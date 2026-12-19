/**
 * Pages about a subject someone may need to keep from the people they live
 * with: a check with `discreet: true` (lib/private/tests.ts), its kit and its
 * essays. On these paths the Private header swaps its links for a Quick exit
 * button. tests/funnel/private.test.ts keeps this list in step with the checks.
 * Kept tiny on purpose: the site header imports it.
 */
export const DISCREET_PATHS: readonly string[] = [
  "/private/separation-readiness-check",
  "/private/kits/quiet-separation",
  "/private/essays/preparing-for-divorce-checklist",
  "/private/essays/how-to-tell-your-spouse-you-want-a-divorce",
];

export function isDiscreetPath(path: string | null | undefined): boolean {
  if (!path) return false;
  return DISCREET_PATHS.includes(path.length > 1 ? path.replace(/\/$/, "") : path);
}
