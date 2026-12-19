/**
 * The writer's tones and prompt kinds (Dec 18, 2026), on their own so a page
 * can show the labels without shipping the whole example library.
 */

export type Tone = "funny" | "flirty" | "sincere";
export const TONES: readonly Tone[] = ["funny", "flirty", "sincere"];
export const TONE_LABEL: Record<Tone, string> = { funny: "Funny", flirty: "Flirty", sincere: "Sincere" };
export const TONE_EMOJI: Record<Tone, string> = { funny: "😂", flirty: "😏", sincere: "🤍" };

export type PromptKind = "about" | "starter" | "want";
export const KIND_LABEL: Record<PromptKind, string> = {
  about: "About you",
  starter: "Conversation starters",
  want: "What you want",
};
