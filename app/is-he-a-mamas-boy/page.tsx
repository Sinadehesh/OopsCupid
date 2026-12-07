import { funnelMetadata, FunnelPage } from "@/lib/funnel/page";

// The 12-question funnel quiz (Dec 7; was a 40-second tap test, same URL).
export const metadata = funnelMetadata("is-he-a-mamas-boy");

export default function Page() {
  return <FunnelPage slug="is-he-a-mamas-boy" />;
}
