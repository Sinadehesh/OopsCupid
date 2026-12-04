import KnowLanding, { knowMetadata } from "@/components/knowme/KnowLanding";

export const metadata = knowMetadata("gift");

export default function Page() {
  return <KnowLanding mode="gift" />;
}
