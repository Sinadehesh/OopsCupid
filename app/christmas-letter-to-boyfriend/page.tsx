import ChristmasPage, { christmasMetadata } from "@/components/christmas/ChristmasPage";

export const metadata = christmasMetadata("christmas-letter-to-boyfriend");

export default function Page() {
  return <ChristmasPage slug="christmas-letter-to-boyfriend" />;
}
