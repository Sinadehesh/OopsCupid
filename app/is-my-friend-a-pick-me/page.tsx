import { funnelMetadata, FunnelPage } from "@/lib/funnel/page";

// The 12-question funnel quiz (was a 30-second tap test; same URL and title keywords).
export const metadata = funnelMetadata("is-my-friend-a-pick-me");

export default function Page() {
  return <FunnelPage slug="is-my-friend-a-pick-me" />;
}
