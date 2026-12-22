import type { Metadata } from "next";
import FunnelQuiz from "@/components/funnel/FunnelQuiz";
import { FaqJsonLd } from "@/components/seo/JsonLd";
import ClusterLinks from "@/components/seo/ClusterLinks";
import { clusterForQuick } from "@/lib/seo/cluster";
import { tickTestBySlug } from "@/lib/quizzes/tickTests";
import { funnelQuiz } from "./registry";
import { planPreviewFor, scriptPreviewFor } from "./paid";
import { isFunnelSlug } from "./slugs";
import { pricingFaq } from "@/lib/pricing";
import { comedySells } from "@/lib/monetization";
import { isManualSlug } from "@/lib/manual/catalogue";
import { manualPreviewsFor } from "@/lib/manual/content";
import type { FaqItem } from "./types";

const baseUrl = "https://www.oopscupid.com";

/**
 * Metadata for a funnel quiz page. The title keeps the exact wording the
 * page already ranked for (see quiz.seo.titleTag), so swapping the tap test
 * for the 12-question quiz doesn't change what Google matches.
 */
export function funnelMetadata(slug: string): Metadata {
  const quiz = funnelQuiz(slug)!;
  const title = quiz.seo?.titleTag ?? quiz.title;
  const description = quiz.seo?.metaDescription ?? quiz.subtitle;
  const card = `${baseUrl}/api/og?t=${encodeURIComponent(quiz.title)}&q=${encodeURIComponent(`${quiz.questions.length} questions · about 2 minutes · free result`)}`;
  return {
    metadataBase: new URL(baseUrl),
    title,
    description,
    alternates: { canonical: `${baseUrl}/${slug}` },
    openGraph: { title: quiz.title, description, url: `${baseUrl}/${slug}`, type: "website", images: [{ url: card, width: 1200, height: 630, alt: quiz.title }] },
    twitter: { card: "summary_large_image", title: quiz.title, description, images: [card] },
  };
}

/** The page: the quiz, then readable, indexable text about it (what ranks), FAQ and related links. */
export function FunnelPage({ slug }: { slug: string }) {
  const quiz = funnelQuiz(slug)!;
  const tick = tickTestBySlug(slug);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Quiz",
    name: quiz.title,
    url: `${baseUrl}/${slug}`,
    educationalLevel: "beginner",
    hasPart: quiz.questions.map((q) => ({ "@type": "Question", name: q.prompt })),
  };
  const cluster = tick ? clusterForQuick(slug, tick.full.href) : null;
  // The price question always comes from the quiz's bucket (lib/pricing.ts), so it says what the page sells.
  const faq: FaqItem[] = [...(quiz.faq ?? []), pricingFaq(quiz.bucket, comedySells(slug))];
  return (
    <main className="min-h-screen bg-[#FAFAF7]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <FunnelQuiz
        slug={slug}
        preview={isFunnelSlug(slug) ? scriptPreviewFor(slug) : undefined}
        planPreview={isFunnelSlug(slug) ? planPreviewFor(slug) : undefined}
        manuals={isManualSlug(slug) ? manualPreviewsFor(slug) : undefined}
      />
      <section className="bg-[#FFF4FA] border-t-[2.5px] border-[#1A1033]/10 print:hidden">
        <div className="max-w-2xl mx-auto px-5 py-12 text-[#1A1033]">
          <h2 className="text-2xl md:text-3xl font-black leading-tight mb-3">{tick?.seo.about ?? quiz.title}</h2>
          <p className="text-[16px] font-semibold text-[#1A1033]/75 leading-relaxed mb-3">{quiz.seo?.metaDescription ?? quiz.subtitle}</p>
          <p className="text-[15px] text-[#1A1033]/70 leading-relaxed mb-6">{quiz.basis}</p>
          <h3 className="text-lg font-black mb-3">What this quiz looks at</h3>
          <ul className="space-y-3 mb-8">
            {quiz.dimensions.map((d) => (
              <li key={d.id} className="text-[15px] leading-relaxed text-[#1A1033]/80">
                <b className="text-[#1A1033]">{d.name}:</b>{" "}
                {quiz.questions
                  .filter((q) => q.dimension === d.id)
                  .map((q) => q.prompt)
                  .join(" · ")}
              </li>
            ))}
          </ul>
          {faq.length > 0 && (
            <>
              <h3 className="text-lg font-black mb-3">Questions people ask</h3>
              <div className="space-y-4">
                {faq.map((f) => (
                  <div key={f.q}>
                    <p className="font-black text-[15px]">{f.q}</p>
                    <p className="text-[15px] text-[#1A1033]/75 leading-relaxed">{f.a}</p>
                    {f.source && (
                      <a href={f.source.href} target="_blank" rel="noopener noreferrer" className="text-sm font-bold underline underline-offset-4">
                        Source: {f.source.label}
                      </a>
                    )}
                  </div>
                ))}
              </div>
              <FaqJsonLd items={faq.map(({ q, a }) => ({ q, a }))} />
            </>
          )}
          {/* A just-for-fun quiz gets no workbook link: it would read as a non sequitur. */}
          {cluster && <ClusterLinks {...cluster} program={tick?.fun ? null : cluster.program} heading="Related quizzes" className="mt-10" />}
        </div>
      </section>
    </main>
  );
}
