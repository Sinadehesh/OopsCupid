import ChristmasPage, { christmasMetadata } from "@/components/christmas/ChristmasPage";

export const metadata = christmasMetadata("free-personalized-christmas-gift");

export default function Page() {
  return <ChristmasPage slug="free-personalized-christmas-gift" />;
}
