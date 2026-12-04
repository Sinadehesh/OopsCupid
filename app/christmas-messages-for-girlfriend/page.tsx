import ChristmasPage, { christmasMetadata } from "@/components/christmas/ChristmasPage";

export const metadata = christmasMetadata("christmas-messages-for-girlfriend");

export default function Page() {
  return <ChristmasPage slug="christmas-messages-for-girlfriend" />;
}
