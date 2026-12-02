"use client";

import PremiumRoute from "@/components/report/premium/PremiumRoute";
import { QUIZ_KEYS } from "@/lib/quizResults";

export default function FriendUsedPremiumPage() {
  return (
    <PremiumRoute
      storageKey={QUIZ_KEYS.friendUsed}
      quizHref="/are-your-friends-using-you"
      quizName="Are Your Friends Using You? assessment"
      report="friendUsed"
    />
  );
}
