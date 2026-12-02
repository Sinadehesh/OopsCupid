"use client";

import PremiumRoute from "@/components/report/premium/PremiumRoute";
import { QUIZ_KEYS } from "@/lib/quizResults";
import KitCard from "@/components/kits/KitCard";

export default function AttractionPremiumPage() {
  return (
    <>
    <PremiumRoute
      storageKey={QUIZ_KEYS.attraction}
      quizHref="/attraction-patterns"
      quizName="Attraction Patterns assessment"
      report="attraction"
    />
    <KitCard />
    </>
  );
}
