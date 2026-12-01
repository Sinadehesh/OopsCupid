import type { Kit } from "./types";
import { FIRST_DATE_KIT } from "./first-date";

/**
 * SERVER ONLY. Paid kits, by slug. Import this from server components and
 * routes only (app/kits/[slug]/page.tsx): a client import would ship the
 * whole kit to every visitor. Client code uses lib/kits/meta.ts instead.
 */
const KITS: Kit[] = [FIRST_DATE_KIT];

export function kitBySlug(slug: string): Kit | undefined {
  return KITS.find((k) => k.slug === slug);
}
