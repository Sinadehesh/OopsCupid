import MainHero from "@/components/ui/MainHero";
import NextStep from "@/components/seo/NextStep";
import ToxicQuizEngine from "@/app/toxic-friend-test/_components/ToxicQuizEngine";
import Link from "next/link";
import { Metadata } from "next";
import QuizSeoFooter from "@/components/seo/QuizSeoFooter";

export const metadata: Metadata = {
  alternates: { canonical: "https://www.oopscupid.com/is-my-best-friend-toxic" },
  title: "Is My Best Friend Toxic? | OopsCupid Quiz",
  description: "Find out the answer to is my best friend toxic? with our quick psychological assessment.",
};

export default function QuizPage() {
  return (
    <>
      <MainHero
        headline="Is My Best Friend Toxic?"
        subheadline="Take this quick quiz to gain some objective clarity."
      />
      <div className="container mx-auto px-4 py-16">
        <div className="mb-12">
            <Link href="/toxic-friendships" className="text-primary-600 hover:text-primary-700 font-medium">
                &larr; Back to Toxic Friendships Hub
            </Link>
        </div>
        <ToxicQuizEngine />
      </div>
    <NextStep slug="/toxic-friend-test" why="Your best friend is the hardest person to see clearly. This test scores the friendship across control, competition and energy drain." />
    <QuizSeoFooter slug="/is-my-best-friend-toxic" />
    </>
  );
}