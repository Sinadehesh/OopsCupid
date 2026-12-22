import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import { Check } from "lucide-react";
import BuyButton from "@/components/private/BuyButton";
import KitBlocks from "@/components/private/KitBlocks";
import { OrderedSections, PersonalPanel } from "@/components/private/PersonalKit";
import PrintButton from "@/components/private/PrintButton";
import type { SummarySheet } from "@/components/private/PrintSummary";
import { card, eyebrow, linkQuiet, serif } from "@/components/private/style";
import { CHECKED_LINE, CLICK_TRIGGER, PAY_PRIVACY_LINE, kitPath, privateKitMeta } from "@/lib/private/catalogue";
import { privateKitBySlug } from "@/lib/private/kits";
import { privateTestForKit } from "@/lib/private/tests";
import { ACCESS_COOKIE, ownsPrivateKit, readAccessToken } from "@/lib/stripe/access";
import { STRIPE_PRODUCTS } from "@/lib/stripe/products";

const baseUrl = "https://www.oopscupid.com";
const label = "text-[12px] font-semibold uppercase tracking-[0.16em] text-[#5B6272]";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const meta = privateKitMeta(slug);
  if (!meta) return {};
  return {
    title: `${meta.title} | OopsCupid Private`,
    description: meta.subtitle,
    alternates: { canonical: `${baseUrl}${kitPath(meta.slug)}` },
    // A paid product page: crawlers would only see the sales card.
    robots: { index: false, follow: true },
  };
}

/**
 * A $249 OopsCupid Private kit. The signed cookie is checked on the server,
 * and the kit's text (lib/private/kits, server only) is rendered only for a
 * buyer of this kit, so it never ships in a public bundle. `?preview=locked`
 * shows a buyer the sales view.
 */
export default async function PrivateKitPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ preview?: string }>;
}) {
  const { slug } = await params;
  const meta = privateKitMeta(slug);
  const test = privateTestForKit(slug);
  if (!meta || !test) notFound();
  const claims = readAccessToken((await cookies()).get(ACCESS_COOKIE)?.value);
  const preview = (await searchParams).preview === "locked";
  const price = STRIPE_PRODUCTS[meta.sku].displayPrice;
  const checkHref = `/private/${test.slug}`;

  if (preview || !ownsPrivateKit(claims, slug)) {
    return (
      <div className="mx-auto max-w-2xl px-5 pt-8 pb-6 md:pt-14">
        <p className={eyebrow}>OopsCupid Private</p>
        <h1 style={serif} className="text-[34px] md:text-[48px] leading-[1.08] text-[#1B2233] mt-4">
          {meta.title}
        </h1>
        <p className="text-[18px] text-[#3A4152] leading-relaxed mt-5">{meta.subtitle}</p>
        <p className="text-[16px] text-[#3A4152] leading-relaxed mt-4">
          <span className="font-semibold text-[#1B2233]">Who it&apos;s for: </span>
          {meta.forWho}
        </p>

        <section className={`${card} mt-9 p-6 md:p-8`}>
          <h2 className={label}>Made from your answers</h2>
          <List items={meta.personal} />
          <h2 className={`${label} mt-8`}>What&apos;s inside</h2>
          <List items={meta.inside} />
          <div className="mt-8 border-t border-[#D9D3C7] pt-6">
            <p className="flex items-baseline gap-2">
              <span style={serif} className="text-[40px] leading-none text-[#1B2233]">
                {price}
              </span>
              <span className="text-[15px] text-[#5B6272]">one payment</span>
            </p>
            <div className="mt-5">
              <BuyButton sku={meta.sku} href={kitPath(meta.slug)} price={price} quiz={`private/kits/${slug}`} />
            </div>
            <p className="text-[14px] text-[#1B2233] mt-4">{CLICK_TRIGGER}</p>
            <p className="text-[14px] text-[#5B6272] mt-1">{PAY_PRIVACY_LINE}</p>
            <p className="text-[13px] text-[#5B6272] leading-relaxed mt-4">
              {meta.isNot} {CHECKED_LINE}
            </p>
          </div>
        </section>

        <p className="text-[16px] text-[#1B2233] mt-7">
          Not sure yet?{" "}
          <Link href={checkHref} className={linkQuiet}>
            Take the free check first
          </Link>
          . It takes three minutes, and the kit is built from it.
        </p>
        <p className="text-[14px] text-[#5B6272] mt-2">
          Bought it on another device?{" "}
          <Link href="/restore" className={linkQuiet}>
            Restore your purchase
          </Link>
          .
        </p>

        <section className="mt-12">
          <h2 style={serif} className="text-[26px] text-[#1B2233]">
            Questions people ask
          </h2>
          <div className="mt-4 divide-y divide-[#D9D3C7] border-y border-[#D9D3C7]">
            {meta.faq.map((f) => (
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
      </div>
    );
  }

  const kit = privateKitBySlug(slug);
  if (!kit) notFound();
  const sections = kit.sections.map((s) => ({ id: s.id, title: s.title, area: s.area, fixed: s.fixed, minutes: s.minutes }));
  const sheets: SummarySheet[] = kit.sections.flatMap((s) =>
    s.blocks.flatMap((b) =>
      b.kind === "worksheet" && b.summary ? [{ id: b.id, title: b.title, fields: b.fields.map((f) => ({ id: f.id, label: f.label })) }] : []
    )
  );
  const areaName = (id?: string) => test.areas.find((a) => a.id === id)?.name;

  return (
    <div className="mx-auto max-w-3xl px-5 pt-8 pb-6 md:pt-12" data-private-kit>
      <header className="mb-10">
        <p className={eyebrow}>OopsCupid Private · your kit</p>
        <h1 style={serif} className="text-[34px] md:text-[48px] leading-[1.08] text-[#1B2233] mt-4">
          {meta.title}
        </h1>
        <p className="text-[18px] text-[#3A4152] leading-relaxed mt-5">{meta.subtitle}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          <PrintButton />
          <span className="text-[13px] text-[#5B6272]">Worksheets save on this device as you type.</span>
        </div>
        <p className="text-[13px] text-[#5B6272] leading-relaxed mt-5">{kit.disclaimer}</p>
      </header>

      <PersonalPanel
        test={test}
        checkHref={checkHref}
        notes={kit.notes}
        contradictions={kit.contradictions}
        wordsIntro={kit.wordsIntro}
        sections={sections}
        timetable={kit.timetable}
      />

      <div className="mt-16 space-y-16">
        <OrderedSections
          test={test}
          items={kit.sections.map((s) => ({
            id: s.id,
            area: s.area,
            fixed: s.fixed,
            node: (
              <section id={s.id} className="scroll-mt-24 break-before-page">
                <p className={eyebrow}>
                  {s.area ? areaName(s.area) : s.fixed === "start" ? "Start here" : "To finish"}
                  {s.minutes ? ` · ${s.minutes} minutes` : ""}
                </p>
                <h2 style={serif} className="text-[30px] md:text-[38px] leading-tight text-[#1B2233] mt-3">
                  {s.title}
                </h2>
                <p className="text-[18px] text-[#3A4152] leading-relaxed mt-4 mb-8">{s.intro}</p>
                <KitBlocks blocks={s.blocks} kit={slug} testSlug={test.slug} sheets={sheets} />
              </section>
            ),
          }))}
        />
      </div>

      <section className="mt-16 border-t border-[#D9D3C7] pt-8">
        <h2 className={label}>What this kit draws on</h2>
        <ul className="mt-3 space-y-1.5 text-[14px] text-[#5B6272] leading-relaxed">
          {kit.sources.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <p className="mt-4 text-[14px] text-[#5B6272]">{CHECKED_LINE}</p>
        <p className="mt-5 text-[14px] text-[#5B6272] print:hidden">
          A question, or want a refund within 7 days?{" "}
          <Link href="/contact" className={linkQuiet}>
            Write to us
          </Link>
          .
        </p>
      </section>
    </div>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 space-y-2.5">
      {items.map((it) => (
        <li key={it} className="flex gap-2.5 text-[16px] text-[#1B2233] leading-snug">
          <Check className="w-5 h-5 shrink-0 mt-0.5 text-[#9C7A3C]" aria-hidden />
          {it}
        </li>
      ))}
    </ul>
  );
}
