/**
 * Puts the name and the he/she words into a manual, on the buyer's own
 * device. Browser-safe: no manual text here. The name is never sent to us.
 */

export type Who = "he" | "she";

const WORDS: Record<Who, Record<string, string>> = {
  he: { he: "he", He: "He", him: "him", Him: "Him", his: "his", His: "His", himself: "himself" },
  she: { he: "she", He: "She", him: "her", Him: "Her", his: "her", His: "Her", himself: "herself" },
};

export const NAME_MAX = 20;

/** A first name or pet name as typed: any letters, marks, digits, spaces, ' ’ . & and -. */
export function cleanManualName(raw: unknown): string {
  if (typeof raw !== "string") return "";
  return raw
    .normalize("NFC")
    .replace(/[^\p{L}\p{M}\p{N} .&'’-]/gu, "")
    .replace(/\s+/g, " ")
    .trimStart()
    .slice(0, NAME_MAX);
}

/** What the manual calls them when no name was typed: it reads like a product name. */
export const fallbackName = (who: Who) => (who === "he" ? "Boyfriend" : "Girlfriend");

export function fillText(text: string, name: string, who: Who): string {
  const n = cleanManualName(name).trim() || fallbackName(who);
  // A function as the replacement, so a "$" in a name could never be read as a pattern.
  return text.replace(/\{([A-Za-z]+)\}/g, (whole, key: string) => (key === "name" ? n : WORDS[who][key] ?? whole));
}

/** fillText on every string inside a manual (or any part of one). */
export function fillAll<T>(value: T, name: string, who: Who): T {
  if (typeof value === "string") return fillText(value, name, who) as T;
  if (Array.isArray(value)) return value.map((v) => fillAll(v, name, who)) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fillAll(v, name, who)])) as T;
  }
  return value;
}
