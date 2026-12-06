import { tickMetadata, TickPage } from "@/lib/quizzes/tickPage";

export const metadata = tickMetadata("bids-for-connection-quiz");

export default function Page() {
  return <TickPage slug="bids-for-connection-quiz" />;
}
