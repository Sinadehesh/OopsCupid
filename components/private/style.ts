/**
 * OopsCupid Private's look (docs/growth/PRIVATE-LINE.md): ivory paper, ink,
 * one gold accent, Playfair headings and a plain system sans for reading.
 * No stickers, no emoji, no countdowns.
 */
export const serif = { fontFamily: "var(--font-playfair), Georgia, serif" } as const;

export const ink = "#1B2233";
export const muted = "#5B6272";
export const gold = "#9C7A3C";

export const eyebrow = "text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9C7A3C]";
export const card = "rounded-lg border border-[#D9D3C7] bg-[#FBF9F4]";
export const btnPrimary =
  "inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-md bg-[#1B2233] px-7 py-4 text-[16px] font-semibold text-[#FBF9F4] transition-colors hover:bg-[#2A3349] disabled:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7A3C]";
export const btnQuiet =
  "inline-flex items-center justify-center gap-2 rounded-md border border-[#D9D3C7] bg-transparent px-5 py-3 text-[15px] font-medium text-[#1B2233] transition-colors hover:border-[#1B2233] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7A3C]";
export const linkQuiet = "underline decoration-[#D9D3C7] underline-offset-4 hover:decoration-[#1B2233]";

/** Bar colour for an area score: words first, colour second. */
export function barColour(score: number): string {
  if (score >= 0.75) return "#1B2233";
  if (score >= 0.45) return "#9C7A3C";
  return "#A04A3B";
}
