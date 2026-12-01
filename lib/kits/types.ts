/**
 * A paid kit: a practical, multi-part download sold as a small add-on
 * (e.g. the First Date Kit on the attraction quiz). Rendered by
 * app/kits/[slug]/page.tsx on the server, only after an entitlement check,
 * so none of this ships to a visitor who hasn't bought it.
 */

export type KitBlock =
  | { kind: "text"; paragraphs: string[] }
  /** Things to tick off or look for. */
  | { kind: "checklist"; title?: string; items: { label: string; detail?: string }[] }
  /** Side-by-side signs: what to notice, and what it tends to mean. */
  | { kind: "flags"; title?: string; flags: { sign: string; looksLike: string; why: string; tone: "red" | "amber" | "green" }[] }
  /** Word-for-word lines for a moment. */
  | { kind: "scripts"; title?: string; scripts: { moment: string; say: string; ifTheyPush?: string }[] }
  /** Questions to ask, with what to listen for. */
  | { kind: "questions"; title?: string; questions: { ask: string; listenFor: string }[] }
  /** Space to write; saved on her device only. */
  | { kind: "prompt"; id: string; prompt: string; hint?: string }
  /** A one-glance summary meant to be screenshotted or printed. */
  | { kind: "card"; title: string; lines: string[] }
  /** A short call-out: a rule of thumb or a safety note. */
  | { kind: "note"; tone: "tip" | "safety"; text: string };

export interface KitSection {
  id: string;
  /** e.g. "Part 2" */
  eyebrow: string;
  title: string;
  /** One or two sentences: what this part gives her. */
  intro: string;
  blocks: KitBlock[];
}

export interface Kit {
  slug: string;
  title: string;
  subtitle: string;
  /** Concrete, countable contents for the sales card ("7 early warning signs, with what each looks like"). */
  contents: string[];
  /** One sentence for the order-bump checkbox. */
  pitch: string;
  sections: KitSection[];
  /** Human-written books, articles and studies the kit draws on. Paraphrased, never quoted at length. */
  sources: { author: string; title: string; year?: number; note?: string; url?: string }[];
  /** Shown at the top: what this is and isn't. */
  disclaimer: string;
}
