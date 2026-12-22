import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ManualPage from "@/components/manual/ManualPage";
import { MANUAL_LINES, MANUAL_SLUGS, isManualSlug } from "@/lib/manual/catalogue";
import { manualPreviewsFor } from "@/lib/manual/content";
import { manualQuestions } from "@/lib/manual/questions";
import { funnelQuiz } from "@/lib/funnel/registry";
import { typeQuiz } from "@/lib/quizzes/typeQuizzes";

export const dynamicParams = false;
export const generateStaticParams = () => MANUAL_SLUGS.map((slug) => ({ slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!isManualSlug(slug)) return {};
  return {
    title: "The Owner's Manual | OopsCupid",
    description: "A printable manual for the person you love, made from your quiz answers.",
    // Someone's own copy, made from their answers: nothing here for a search engine.
    robots: { index: false, follow: true },
  };
}

/**
 * Where The Owner's Manual opens after paying (and where a cancelled checkout
 * comes back to). The page itself is public and holds only the free look
 * inside: the paid text is fetched from /api/manual, which checks the cookie.
 */
export default async function OwnersManualPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!isManualSlug(slug)) notFound();
  const title = MANUAL_LINES[slug].kind === "type" ? typeQuiz(slug)!.title : funnelQuiz(slug)!.title;
  return (
    <main className="min-h-screen bg-[#FFF4FA]">
      <Suspense>
        <ManualPage slug={slug} quizTitle={title} questions={manualQuestions(slug)} previews={manualPreviewsFor(slug)} />
      </Suspense>
    </main>
  );
}
