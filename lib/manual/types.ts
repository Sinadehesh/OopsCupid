/**
 * THE OWNER'S MANUAL (Dec 22, 2026): a funny, printable, eight-page manual
 * for the person a comedy quiz was about, sold on that quiz's result page
 * for PRICE.ownersManual. One per result, written by hand.
 *
 * The text uses a few tokens, filled in on the buyer's own device so a name
 * never reaches our server (lib/manual/fill.ts):
 *   {name}                       the name typed in ("Josh", or a fallback)
 *   {he} {He} {him} {his} {His} {himself}   he/she words, set by the quiz
 *
 * Always write {name} and {he} as a singular subject ("{he} runs"), and
 * never use a possessive pronoun on its own ("it is his"): "her" and "hers"
 * would clash.
 */

export interface ManualPart {
  part: string;
  text: string;
}

export interface Manual {
  /** One line under the name on the cover. */
  tagline: string;
  /** Page 2: "Congratulations on your {name}." Two short paragraphs. */
  intro: [string, string];
  /** Fig. 1: five labels around the picture, head end first. */
  parts: ManualPart[];
  /** Eight rows of the specifications table. */
  specs: { k: string; v: string }[];
  /** Five steps. */
  start: string[];
  /** Four settings. */
  modes: { name: string; text: string }[];
  /** Six warning lights: what it says, and what it means. */
  lights: { says: string; means: string }[];
  /** Five common faults and their fixes. */
  faults: { fault: string; fix: string }[];
  /** Five lines of the care schedule. */
  care: { when: string; what: string }[];
  /** Five things never to do. The last one is always the kind one. */
  never: string[];
  /** Who the vouchers are for and how to use them. */
  voucherNote: string;
  /** Eight cut-out vouchers. */
  vouchers: { title: string; text: string }[];
  /** Four clauses. The last one is always about returns. */
  warranty: string[];
}

/** What a visitor sees of a manual before paying: a few real lines from it. */
export interface ManualPreview {
  tagline: string;
  specs: { k: string; v: string }[];
  lights: { says: string; means: string }[];
  voucher: { title: string; text: string };
}
