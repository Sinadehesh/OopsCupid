import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PrivateTest, { type OfferKit } from "@/components/private/PrivateTest";
import { serif } from "@/components/private/style";
import { kitPath, privateKitMeta } from "@/lib/private/catalogue";
import { essayHref, privateEssayBySlug } from "@/lib/private/essays";
import { PRIVATE_TEST_SLUGS, privateTestBySlug } from "@/lib/private/tests";
import { STRIPE_PRODUCTS } from "@/lib/stripe/products";

const baseUrl = "https://www.oopscupid.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRIVATE_TEST_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const test = privateTestBySlug(slug);
  if (!test) return {};
  const url = `${baseUrl}/private/${slug}`;
  return {
    title: test.metaTitle,
    description: test.metaDescription,
    alternates: { canonical: url },
    openGraph: {
      title: test.metaTitle,
      description: test.metaDescription,
      url,
      type: "website",
      ...(test.shareImage && { images: [{ url: `${baseUrl}${test.shareImage}`, width: 1200, height: 630, alt: test.h1 }] }),
    },
    ...(test.shareImage && {
      twitter: { card: "summary_large_image" as const, title: test.metaTitle, description: test.metaDescription, images: [`${baseUrl}${test.shareImage}`] },
    }),
  };
}

/** A free OopsCupid Private check (lib/private/tests.ts). The check runs in the browser; this page adds what search engines read. */
export default async function PrivateCheckPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const test = privateTestBySlug(slug);
  if (!test) notFound();
  // A check without a kit is free only (no offer on its result).
  const meta = test.kit ? privateKitMeta(test.kit) : undefined;
  if (test.kit && !meta) notFound();

  const kit: OfferKit | undefined = meta && {
    sku: meta.sku,
    href: kitPath(meta.slug),
    title: meta.title,
    subtitle: meta.subtitle,
    inside: meta.inside,
    personal: meta.personal,
    isNot: meta.isNot,
    price: STRIPE_PRODUCTS[meta.sku].displayPrice,
  };
  const essays = test.essays.flatMap((s) => {
    const e = privateEssayBySlug(s);
    return e ? [{ href: essayHref(e.slug), title: e.title }] : [];
  });

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: test.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className="mx-auto max-w-2xl px-5 pt-8 pb-6 md:pt-14">
      <PrivateTest test={test} kit={kit} essays={essays} />

      <section className="mt-16 border-t border-[#D9D3C7] pt-10">
        <h2 style={serif} className="text-[26px] text-[#1B2233]">
          What the check looks at
        </h2>
        <ul className="mt-4 space-y-2">
          {test.areas.map((a) => (
            <li key={a.id} className="flex gap-3 text-[16px] text-[#2A3142]">
              <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#9C7A3C]" aria-hidden />
              {a.name}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 style={serif} className="text-[26px] text-[#1B2233]">
          Questions people ask
        </h2>
        <div className="mt-4 divide-y divide-[#D9D3C7] border-y border-[#D9D3C7]">
          {test.faq.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="cursor-pointer list-none text-[17px] font-medium text-[#1B2233] flex justify-between gap-4">
                {f.q}
                <span className="text-[#9C7A3C] group-open:rotate-45 transition-transform" aria-hidden>
                  +
                </span>
              </summary>
              <p className="text-[16px] text-[#3A4152] leading-relaxed mt-3">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#5B6272]">What this check draws on</h2>
        <ul className="mt-3 space-y-1.5 text-[14px] text-[#5B6272] leading-relaxed">
          {test.drawsOn.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
        <p className="mt-4 text-[13px] text-[#5B6272] leading-relaxed">
          A self-check for reflection, not a diagnosis, therapy, or legal or financial advice.
        </p>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </div>
  );
}
