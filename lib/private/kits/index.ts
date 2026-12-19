import "server-only";
import type { PrivateKitSlug } from "../types";
import { COUPLES_OFFSITE } from "./couples-offsite";
import { PRIVATE_DATING } from "./private-dating";
import { QUIET_SEPARATION } from "./quiet-separation";
import { RICH_ONE } from "./rich-one";
import { SECOND_MARRIAGE } from "./second-marriage";
import type { PrivateKit } from "./types";

/** PAID, SERVER ONLY: import this only from server components after the access check. */
const KITS: Record<PrivateKitSlug, PrivateKit> = {
  "couples-offsite": COUPLES_OFFSITE,
  "private-dating": PRIVATE_DATING,
  "second-marriage": SECOND_MARRIAGE,
  "quiet-separation": QUIET_SEPARATION,
  "rich-one": RICH_ONE,
};

export function privateKitBySlug(slug: string): PrivateKit | undefined {
  return (KITS as Record<string, PrivateKit>)[slug];
}

export const ALL_PRIVATE_KITS: PrivateKit[] = Object.values(KITS);
