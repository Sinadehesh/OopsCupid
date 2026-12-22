import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { btnPrimary, card, eyebrow, linkQuiet, serif } from "@/components/private/style";
import { PRIVACY_LINE } from "@/lib/private/catalogue";
import { PRIVATE_ESSAYS, essayHref, privateEssayBySlug } from "@/lib/private/essays";
import { privateTestBySlug } from "@/lib/private/tests";

const baseUrl = "https://www.oopscupid.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRIVATE_ESSAYS.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const essay = privateEssayBySlug(slug);
  if (!essay) return {};
  const url = `${baseUrl}${essayHref(slug)}`;
  return {
    title: essay.metaTitle,
    description: essay.description,
    alternates: { canonical: url },
    openGraph: { title: essay.metaTitle, description: essay.description, url, type: "article", publishedTime: essay.published, modifiedTime: essay.updated ?? essay.published },
  };
}

const longDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** An OopsCupid Private essay (lib/private/essays.ts), ending in its free check. */
export default async function PrivateEssayPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const essay = privateEssayBySlug(slug);
  if (!essay) notFound();
  const test = privateTestBySlug(essay.check);
  const more = PRIVATE_ESSAYS.filter((e) => e.slug !== essay.slug).slice(0, 3);
  const url = `${baseUrl}${essayHref(slug)}`;

  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: essay.title,
      description: essay.description,
      datePublished: essay.published,
      dateModified: essay.updated ?? essay.published,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: "OopsCupid", url: baseUrl },
      publisher: { "@type": "Organization", name: "OopsCupid", url: baseUrl },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: essay.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ];

  const checkBox = test ? (
    <aside className={`${card} p-6 md:p-7`}>
      <p className={eyebrow}>Free private check</p>
      <p style={serif} className="text-[24px] leading-snug text-[#1B2233] mt-2">
        {test.h1}
      </p>
      <p className="text-[16px] text-[#3A4152] leading-relaxed mt-2">{essay.cta}</p>
      <div className="mt-5">
        <Link href={`/private/${test.slug}`} className={btnPrimary}>
          Start the check
        </Link>
      </div>
      <p className="text-[13px] text-[#5B6272] mt-3">{PRIVACY_LINE}</p>
    </aside>
  ) : null;

  return (
    <article className="mx-auto max-w-2xl px-5 pt-10 pb-6 md:pt-16">
      <p className={eyebrow}>
        <Link href="/private" className="hover:text-[#1B2233]">
          OopsCupid Private
        </Link>{" "}
        · {essay.readMinutes} minute read
      </p>
      <h1 style={serif} className="text-[34px] md:text-[48px] leading-[1.08] text-[#1B2233] mt-4">
        {essay.title}
      </h1>
      <p className="text-[19px] text-[#3A4152] leading-relaxed mt-5">{essay.dek}</p>

      {essay.sections.map((s, i) => (
        <section key={s.h} className="mt-12">
          <h2 style={serif} className="text-[27px] md:text-[30px] leading-tight text-[#1B2233]">
            {s.h}
          </h2>
          <div className="mt-4 space-y-5">
            {s.paras.map((p) => (
              <p key={p} className="text-[18px] text-[#2A3142] leading-[1.75]">
                {p}
              </p>
            ))}
          </div>
          {i === 1 && checkBox && <div className="mt-10">{checkBox}</div>}
        </section>
      ))}

      <section className="mt-14">
        <h2 style={serif} className="text-[27px] text-[#1B2233]">
          Questions people ask
        </h2>
        <div className="mt-4 space-y-6">
          {essay.faq.map((f) => (
            <div key={f.q}>
              <h3 className="text-[18px] font-semibold text-[#1B2233]">{f.q}</h3>
              <p className="text-[17px] text-[#2A3142] leading-relaxed mt-2">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {checkBox && <div className="mt-14">{checkBox}</div>}

      <section className="mt-14 border-t border-[#D9D3C7] pt-8">
        <h2 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#5B6272]">Sources</h2>
        <ul className="mt-3 space-y-1.5 text-[14px] text-[#5B6272] leading-relaxed">
          {essay.sources.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p className="mt-4 text-[13px] text-[#5B6272] leading-relaxed">
          General information, not legal, financial or psychological advice. Published {longDate(essay.published)}
          {essay.updated ? `, updated ${longDate(essay.updated)}` : ""}.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#5B6272]">Read next</h2>
        <ul className="mt-4 space-y-3">
          {more.map((e) => (
            <li key={e.slug}>
              <Link href={essayHref(e.slug)} style={serif} className={`text-[20px] text-[#1B2233] ${linkQuiet}`}>
                {e.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </article>
  );
}
