import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CopyButton from "@/components/share/CopyButton";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/JsonLd";
import { KIND_LABEL, PROMPTS, TONES, TONE_EMOJI, TONE_LABEL, promptBySlug, promptsOfKind } from "@/lib/prompts/library";
import { CANDY, display, sticker, stickerStatic } from "@/lib/ui/sticker";

const SITE = "https://www.oopscupid.com";

export const dynamicParams = false;

export function generateStaticParams() {
  return PROMPTS.map((p) => ({ slug: p.slug }));
}

const countOf = (slug: string) => {
  const p = promptBySlug(slug);
  return p ? TONES.reduce((n, t) => n + p.examples[t].length, 0) : 0;
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = promptBySlug(slug);
  if (!p) return {};
  const n = countOf(slug);
  const title = `"${p.prompt}" Hinge Answers: ${n} Funny, Flirty & Sincere Examples`;
  const description = `${n} answers for the Hinge prompt "${p.prompt}", a formula for writing your own and what to avoid. Every answer is under 150 characters.`;
  const url = `${SITE}/hinge-prompts/${p.slug}`;
  const og = `${SITE}/api/og?t=${encodeURIComponent(`"${p.prompt}" answers 💘`)}&q=${encodeURIComponent("Free on OopsCupid")}`;
  return {
    metadataBase: new URL(SITE),
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", images: [{ url: og, width: 1200, height: 630, alt: p.prompt }] },
    twitter: { card: "summary_large_image", title, description, images: [og] },
  };
}

export default async function PromptPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = promptBySlug(slug);
  if (!p) notFound();
  const n = countOf(slug);
  const related = promptsOfKind(p.kind).filter((x) => x.slug !== p.slug).slice(0, 6);
  const faq = [
    { q: `What's a good answer for "${p.prompt}" on Hinge?`, a: `${p.intro} For example: "${p.examples.funny[0]}"` },
    { q: "How long can a Hinge answer be?", a: "150 characters at the time of writing. Every answer on this page fits." },
  ];
  return (
    <div className="min-h-screen bg-[#FFF4FA] overflow-x-hidden">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", slug: "/" },
          { name: "Hinge prompt answers", slug: "/hinge-prompts" },
          { name: p.prompt, slug: `/hinge-prompts/${p.slug}` },
        ]}
      />
      <article className="max-w-2xl mx-auto px-4 py-8 md:py-12 text-[#1A1033]">
        <Link href="/hinge-prompts" className="inline-block -rotate-2 rounded-full bg-white px-3 py-1 text-[12px] font-black mb-3 border-2 border-[#1A1033] shadow-[2px_2px_0_#1A1033]">
          💘 Hinge prompts · {KIND_LABEL[p.kind]}
        </Link>
        <h1 className="text-[36px] md:text-5xl leading-[1.04] mb-4" style={display}>
          &ldquo;{p.prompt}&rdquo; Hinge answers
        </h1>
        <p className="text-[18px] font-bold text-[#1A1033]/80 leading-relaxed mb-6">
          {p.intro} Here are {n} answers to copy or adapt.
        </p>

        <div className={`rounded-[22px] bg-[#FFE68A] p-5 mb-8 ${stickerStatic}`}>
          <p className="text-[12px] font-black uppercase tracking-wider text-[#1A1033]/65 mb-1">The formula</p>
          <p className="text-[17px] font-bold leading-snug">{p.formula}</p>
        </div>

        {TONES.map((tone, ti) => (
          <section key={tone} className="mb-8">
            <h2 className="text-[26px] leading-tight mb-3" style={display}>
              {TONE_EMOJI[tone]} {TONE_LABEL[tone]} answers
            </h2>
            <ol className="space-y-3">
              {p.examples[tone].map((ex, i) => (
                <li key={ex} className={`rounded-[20px] p-4 ${stickerStatic}`} style={{ backgroundColor: i % 2 ? "#FFFFFF" : CANDY[(ti * 2 + 1) % CANDY.length] }}>
                  <p className="text-[17px] font-semibold leading-snug">{ex}</p>
                  <div className="flex items-center justify-between gap-3 mt-3">
                    <span className="text-[12px] font-black text-[#1A1033]/50">{ex.length}/150</span>
                    <CopyButton text={ex} />
                  </div>
                </li>
              ))}
            </ol>
          </section>
        ))}

        <Link href="/hinge-prompts#writer" className={`block rounded-[24px] bg-[#FF4FA3] text-white p-5 mb-10 ${sticker}`}>
          <span className="text-[13px] font-black uppercase tracking-wider opacity-85">✍️ Free · about 3 minutes</span>
          <span className="block text-[24px] leading-tight my-1" style={display}>
            Want answers written from your own words?
          </span>
          <span className="block text-[15px] font-bold opacity-90">Answer a few quick questions and the writer gives you three Hinge answers that sound like you.</span>
        </Link>

        <section className="mb-10">
          <h2 className="text-[26px] leading-tight mb-3" style={display}>
            What to avoid
          </h2>
          <ul className="list-disc pl-6 space-y-1.5 text-[16px] font-semibold text-[#1A1033]/85">
            {p.avoid.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </section>

        <section className="mb-10">
          <h2 className="text-[26px] leading-tight mb-4" style={display}>
            Questions people ask
          </h2>
          <div className="space-y-4">
            {faq.map((f) => (
              <div key={f.q}>
                <h3 className="font-black text-[16px]">{f.q}</h3>
                <p className="text-[15px] font-semibold text-[#1A1033]/75 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <FaqJsonLd items={faq} />
        </section>

        <nav aria-label="More Hinge prompts" className={`rounded-[24px] bg-white p-5 ${stickerStatic}`}>
          <p className="font-black text-[17px] mb-3">More {KIND_LABEL[p.kind].toLowerCase()} prompts</p>
          <ul className="space-y-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/hinge-prompts/${r.slug}`} className="font-bold underline underline-offset-2 text-[15px]">
                  {r.prompt}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/hinge-prompts#examples" className="font-bold underline underline-offset-2 text-[15px]">
                All {PROMPTS.length} prompts
              </Link>
            </li>
            <li>
              <Link href="/hinge-profile-roast" className="font-bold underline underline-offset-2 text-[15px]">
                Roast my Hinge prompts 🔥
              </Link>
            </li>
          </ul>
        </nav>

        <p className="mt-8 text-[13px] font-semibold text-[#1A1033]/55">OopsCupid isn&apos;t affiliated with Hinge or Match Group. Hinge is a trademark of its owner.</p>
      </article>
    </div>
  );
}
