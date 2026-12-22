/**
 * What a visitor types for a manual, kept on their own device only (one entry
 * per quiz): the name, who it is from or for, a photo, a note, and the quiz
 * answers as letters. Nothing here is ever sent to the server.
 */
import type { ManualSlug } from "./catalogue";
import { cleanManualName } from "./fill";

export interface ManualDraft {
  type?: string;
  letters?: string;
  name?: string;
  /** Who made it (a manual about a partner) or who it's for (a manual about her). */
  other?: string;
  note?: string;
  /** A small JPEG data URL. */
  photo?: string;
}

export const NOTE_MAX = 400;
const key = (slug: ManualSlug) => `oc:manual:${slug}`;

export function loadDraft(slug: ManualSlug): ManualDraft {
  try {
    const raw = JSON.parse(localStorage.getItem(key(slug)) ?? "{}") as Record<string, unknown>;
    const str = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max) : undefined);
    return {
      type: str(raw.type, 40),
      letters: str(raw.letters, 40),
      name: cleanManualName(raw.name) || undefined,
      other: cleanManualName(raw.other) || undefined,
      note: str(raw.note, NOTE_MAX),
      photo: typeof raw.photo === "string" && raw.photo.startsWith("data:image/jpeg;base64,") ? raw.photo : undefined,
    };
  } catch {
    return {};
  }
}

/** Adds to what is saved. A photo too big for the browser's storage is left out, the rest is kept. */
export function saveDraft(slug: ManualSlug, patch: ManualDraft): void {
  const next = { ...loadDraft(slug), ...patch };
  try {
    localStorage.setItem(key(slug), JSON.stringify(next));
  } catch {
    try {
      localStorage.setItem(key(slug), JSON.stringify({ ...next, photo: undefined }));
    } catch {
      /* private mode: it lasts as long as the page */
    }
  }
}
