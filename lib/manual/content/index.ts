import "server-only";
import type { ManualSlug } from "../catalogue";
import type { Manual, ManualPreview } from "../types";
import { BOYFRIEND_MANUALS } from "./boyfriend";
import { GIRLFRIEND_MANUALS } from "./girlfriend";
import { BOYFRIEND_DUMB_MANUALS, GIRLFRIEND_DUMB_MANUALS } from "./dumb";

/** Every manual, by quiz and result. PAID TEXT: server only, sent by /api/manual after the cookie check. */
export const MANUALS: Record<ManualSlug, Record<string, Manual>> = {
  "golden-retriever-or-black-cat-boyfriend": BOYFRIEND_MANUALS,
  "what-kind-of-girlfriend-am-i": GIRLFRIEND_MANUALS,
  "is-my-boyfriend-stupid": BOYFRIEND_DUMB_MANUALS,
  "is-my-girlfriend-dumb": GIRLFRIEND_DUMB_MANUALS,
};

export const manualFor = (slug: ManualSlug, type: string): Manual | undefined => MANUALS[slug]?.[type];

/**
 * The free look inside: the cover line, three specification rows, two warning
 * lights and one voucher of each manual, exactly as they are in the paid one.
 */
export function manualPreviewsFor(slug: ManualSlug): Record<string, ManualPreview> {
  return Object.fromEntries(
    Object.entries(MANUALS[slug]).map(([type, m]) => [
      type,
      { tagline: m.tagline, specs: m.specs.slice(0, 3), lights: m.lights.slice(0, 2), voucher: m.vouchers[0] },
    ])
  );
}
