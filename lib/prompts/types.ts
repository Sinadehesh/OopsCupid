import type { PromptKind, Tone } from "./tones";

/**
 * What /api/prompts sends back (Dec 18, 2026). Browser-safe types only: the
 * words are written on the server (lib/prompts/engine.ts).
 */

export interface PackAnswer {
  slug: string;
  prompt: string;
  kind: PromptKind;
  tone: Tone;
  text: string;
  /** One line on why this answer works, so she can judge it. */
  why: string;
}

export interface PackPrompt {
  slug: string;
  prompt: string;
  kind: PromptKind;
  /** Only the tones her answers could fill. */
  answers: Partial<Record<Tone, string>>;
}

export interface PackBio {
  label: string;
  text: string;
}

export interface Vibe {
  title: string;
  line: string;
}

/** Counted from the pack built for her answers, never typed. */
export interface PackCounts {
  answers: number;
  prompts: number;
  openers: number;
  bios: number;
}

/** The paid Prompt Pack: everything, for someone who holds "prompts:pack". */
export interface PromptPack {
  kind: "pack";
  vibe: Vibe;
  tone: Tone;
  seed: number;
  best: PackAnswer[];
  prompts: PackPrompt[];
  openers: string[];
  bios: PackBio[];
  counts: PackCounts;
}

/** The free result: her vibe and three answers. The rest is named and counted, never sent. */
export interface FreePreview {
  kind: "preview";
  vibe: Vibe;
  tone: Tone;
  best: PackAnswer[];
  locked: { prompts: string[]; counts: PackCounts };
}

export type WriterResult = PromptPack | FreePreview;
