/**
 * OopsCupid Private (Dec 19, 2026): free checks and $249 kits for buyers
 * with more at stake (after an exit, dating with money, a second marriage,
 * a separation, being the one with the money). Plan, sources and rules:
 * docs/growth/PRIVATE-LINE.md.
 *
 * The checks and their free results are public (this file, tests.ts,
 * score.ts and catalogue.ts are safe for the browser). The kits' text lives
 * in lib/private/kits/*, which is server only.
 */

export type PrivateTestSlug =
  | "couples-alignment-check"
  | "dating-privacy-check"
  | "second-marriage-money-check"
  | "separation-readiness-check"
  | "wealth-gap-check"
  | "reading-him-check";
export type PrivateKitSlug = "couples-offsite" | "private-dating" | "second-marriage" | "quiet-separation" | "rich-one";

export interface PrivateOption {
  label: string;
  /** 0 (needs attention) to 3 (in good shape). Ignored on context questions. */
  score: number;
  /** "Doesn't apply to us": left out of the scores. */
  na?: boolean;
}

export interface PrivateQuestion {
  id: string;
  prompt: string;
  /** The area it scores. Context questions have none and are never scored. */
  area?: string;
  options: PrivateOption[];
}

export interface PrivateArea {
  id: string;
  name: string;
  /** Free: one paragraph and one thing to do, shown on the result. */
  tip: string;
  /** Checks without a kit: the free quiz to take next when this is her weakest area. */
  next?: { href: string; label: string; why: string };
}

export interface PrivateBand {
  id: string;
  /** Lowest overall score (0 to 1) that lands in this band. */
  min: number;
  title: string;
  summary: string;
  /** How the offer is framed for this band (same kit, different reason). Only for a check with a kit. */
  offer?: string;
}

/**
 * Free safety information, shown above everything else on the result and in
 * the kit when any trigger matches (fear of a partner, being controlled).
 * Public on purpose: safety is never behind the paywall.
 */
export interface PrivateSafety {
  triggers: { q: string; any: number[] }[];
  title: string;
  text: string;
  lines: { label: string; detail: string; href?: string }[];
  /** Added to the offer when the card shows. */
  offerNote: string;
}

export interface PrivateFaq {
  q: string;
  a: string;
}

export interface PrivateTest {
  slug: PrivateTestSlug;
  /** The $249 kit it leads to. A check without one is free only: no offer, no price, no paywall count. */
  kit?: PrivateKitSlug;
  /** Short name used in links and on the hub. */
  name: string;
  /** Who it's for, in their words (hub card). */
  situation: string;
  h1: string;
  dek: string;
  metaTitle: string;
  metaDescription: string;
  questions: PrivateQuestion[];
  /** The optional free-text line at the end. Kept in the browser only. */
  words: { prompt: string; hint: string };
  areas: PrivateArea[];
  /** Highest band first. */
  bands: PrivateBand[];
  /** The free first exercise on every result (a real piece of the kit). */
  tonight: { title: string; steps: string[]; source?: string };
  faq: PrivateFaq[];
  /** "What this check draws on": shown under the check. */
  drawsOn: string[];
  essays: string[];
  /** Couples: invite the partner to take it too. */
  sendToPartner?: boolean;
  /** Dating checks: "Send it to a friend", with this message. */
  sendToFriend?: string;
  /** The picture a shared link shows (1200 x 630, in /public). */
  shareImage?: string;
  /** Bought and used alone (no "talk to my partner first" in the pivot poll). */
  solo?: boolean;
  safety?: PrivateSafety;
  /**
   * A subject someone may need to keep from the people they live with: a
   * Quick exit button, a private-browsing note, and a button that clears the
   * answers (and the kit's worksheets) from this device.
   */
  discreet?: boolean;
}

/** What the browser keeps after a check (localStorage, never sent anywhere). */
export interface SavedCheck {
  v: 1;
  answers: Record<string, number>;
  words: string;
  at: string;
}
