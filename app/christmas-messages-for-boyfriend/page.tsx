import ChristmasPage, { christmasMetadata } from "@/components/christmas/ChristmasPage";

export const metadata = christmasMetadata("christmas-messages-for-boyfriend");

export default function Page() {
  return <ChristmasPage slug="christmas-messages-for-boyfriend" />;
}
