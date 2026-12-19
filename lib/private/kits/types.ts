import type { AnswerRule } from "../score";
import type { PrivateKitSlug, PrivateTestSlug } from "../types";

/** Blocks a Private kit is written in (rendered by components/private/KitBlocks.tsx). */
export type PBlock =
  | { kind: "p"; text: string }
  | { kind: "list"; title?: string; items: string[] }
  | { kind: "steps"; title?: string; items: { label: string; detail?: string }[] }
  | { kind: "check"; title?: string; items: string[] }
  | { kind: "scripts"; title?: string; items: { moment: string; say: string; ifPushed?: string }[] }
  | { kind: "questions"; title?: string; items: string[] }
  | { kind: "note"; tone: "legal" | "safety" | "tip"; text: string }
  /**
   * Fields that save on the device as you type. `each`: each partner fills
   * their own (on their own phone or on paper). `summary`: its answers go on
   * the printable one-page summary.
   */
  | {
      kind: "worksheet";
      id: string;
      title: string;
      each?: boolean;
      summary?: boolean;
      fields: { id: string; label: string; rows?: number }[];
    }
  /** The printable one-page summary, built from every `summary` worksheet. */
  | { kind: "summary"; title: string };

export interface PSection {
  id: string;
  title: string;
  /** The check area this section works on; it moves with her scores. */
  area?: string;
  /** Sections without an area stay at the start or the end. */
  fixed?: "start" | "end";
  minutes?: number;
  intro: string;
  blocks: PBlock[];
}

export interface PrivateKit {
  slug: PrivateKitSlug;
  test: PrivateTestSlug;
  sections: PSection[];
  /**
   * Couples kit only: the weekend slots the area sessions fill, weakest area
   * first. Fixed parts of the weekend are listed with their section id.
   */
  timetable?: { slots: string[]; before: { when: string; what: string }[]; between?: { afterSlot: number; when: string; what: string }[]; after: { when: string; what: string }[] };
  /** Paid: what a low answer (score 1 or 0) means, by question id. */
  notes: Record<string, string>;
  /** Paid: pairs of answers that pull in different directions. */
  contradictions: (AnswerRule & { id: string; text: string })[];
  /** How her own words from the check are used. */
  wordsIntro: string;
  sources: string[];
  disclaimer: string;
}
