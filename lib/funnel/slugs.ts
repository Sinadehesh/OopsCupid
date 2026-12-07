/**
 * The quiz pages that run the 12-question funnel quiz. A tiny module on its
 * own so the server (checkout, entitlements) can check a slug without
 * importing any quiz content.
 */
export const FUNNEL_SLUGS = ["is-my-boyfriend-stupid", "is-my-girlfriend-dumb", "is-my-friend-a-pick-me", "is-he-avoidant", "is-he-a-mamas-boy"] as const;

export type FunnelSlug = (typeof FUNNEL_SLUGS)[number];

export function isFunnelSlug(slug: unknown): slug is FunnelSlug {
  return typeof slug === "string" && (FUNNEL_SLUGS as readonly string[]).includes(slug);
}
