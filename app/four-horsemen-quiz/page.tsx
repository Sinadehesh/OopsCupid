import { tickMetadata, TickPage } from "@/lib/quizzes/tickPage";

export const metadata = tickMetadata("four-horsemen-quiz");

export default function Page() {
  return <TickPage slug="four-horsemen-quiz" />;
}
