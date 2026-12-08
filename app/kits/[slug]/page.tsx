import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cookies } from "next/headers";
import Link from "next/link";
import { Check } from "lucide-react";
import { ACCESS_COOKIE, readAccessToken } from "@/lib/stripe/access";
import { STRIPE_PRODUCTS } from "@/lib/stripe/products";
import { kitBySlug } from "@/lib/kits";
import KitBlocks from "@/components/kits/KitBlocks";
import CheckoutButton from "@/components/offers/CheckoutButton";
import { stickerStatic, display } from "@/lib/ui/sticker";

const baseUrl = "https://www.oopscupid.com";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const kit = kitBySlug(slug);
  if (!kit) return {};
  return {
    title: `${kit.title} | OopsCupid`,
    description: kit.subtitle,
    alternates: { canonical: `${baseUrl}/kits/${slug}` },
    // A paid product page: the sales card is all a crawler would see.
    robots: { index: false, follow: true },
  };
}

/**
 * A paid kit. Rendered on the server after checking the signed cookie, so
 * none of the kit reaches a visitor who hasn't bought it (unlike a client
 * component, whose content ships in the page bundle). Bought on its own
 * (first-date-kit) or as the add-on with the attraction report
 * (report-first-date); the $19.99 all-reports unlock does not include it.
 */
export default async function KitPage({ params, searchParams }: { params: Promise<{ slug: string }>; searchParams: Promise<{ preview?: string }> }) {
  const { slug } = await params;
  const kit = kitBySlug(slug);
  if (!kit) notFound();
  const claims = readAccessToken((await cookies()).get(ACCESS_COOKIE)?.value);
  const preview = (await searchParams).preview === "locked";
  const open = !preview && Boolean(claims?.reads?.includes(`kits/${slug}`));
  const price = STRIPE_PRODUCTS["first-date-kit"].displayPrice;

  return (
    <main className="min-h-screen bg-[#FFF4FA] print:bg-white">
      <article className="max-w-2xl mx-auto px-5 py-8 md:py-14">
        <div className={`rounded-[28px] p-6 md:p-8 mb-8 -rotate-1 bg-[#FFD1E8] text-[#1A1033] print:rotate-0 ${stickerStatic}`}>
          <p className="text-[11px] font-black uppercase tracking-[0.18em] opacity-60 mb-1">OopsCupid kit · {kit.sections.length} parts</p>
          <h1 className="text-[36px] md:text-5xl leading-[1.02] mb-3" style={display}>{kit.title}</h1>
          <p className="text-lg font-semibold leading-snug opacity-85">{kit.subtitle}</p>
        </div>

        {open ? (
          <>
            <p className="text-sm font-semibold text-slate-500 mb-6">{kit.disclaimer}</p>
            <nav className="mb-10 rounded-2xl bg-white border-2 border-[#1A1033]/15 p-4 print:hidden" aria-label="Contents">
              <p className="text-[11px] font-black uppercase tracking-[0.15em] text-slate-500 mb-2">Inside</p>
              <ol className="space-y-1">
                {kit.sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="font-bold text-[#1A1033] underline-offset-4 hover:underline">
                      {s.eyebrow}: {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
            {kit.sections.map((s) => (
              <section key={s.id} id={s.id} className="mb-12 scroll-mt-6">
                <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#E07850] mb-1">{s.eyebrow}</p>
                <h2 className="text-3xl text-[#1A1033] leading-tight mb-3" style={display}>{s.title}</h2>
                <p className="text-[17px] text-slate-700 font-semibold leading-relaxed mb-6">{s.intro}</p>
                <KitBlocks blocks={s.blocks} kit={slug} />
              </section>
            ))}
            <section className="mb-10 border-t-2 border-[#1A1033]/10 pt-6">
              <h2 className="text-lg font-black text-[#1A1033] mb-3">What this kit draws on</h2>
              <ul className="space-y-1.5 text-sm text-slate-600 font-medium">
                {kit.sources.map((src) => (
                  <li key={src.author + src.title}>
                    {src.author}, <i>{src.title}</i>
                    {src.year ? ` (${src.year})` : ""}
                    {src.note ? `. ${src.note}` : ""}
                  </li>
                ))}
              </ul>
            </section>
          </>
        ) : (
          <section className={`rounded-[26px] bg-white p-6 md:p-8 ${stickerStatic}`}>
            <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#E07850] mb-2">What&apos;s inside</p>
            <ul className="space-y-2.5 mb-6">
              {kit.contents.map((c) => (
                <li key={c} className="flex gap-2.5 text-[16px] text-slate-700 font-semibold leading-snug">
                  <Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  {c}
                </li>
              ))}
            </ul>
            <CheckoutButton
              sku="first-date-kit"
              returnTo={`/kits/${slug}`}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#FF4FA3] text-white font-extrabold text-lg py-4 rounded-2xl disabled:opacity-70"
            >
              Get the kit · {price}
            </CheckoutButton>
            <p className="text-xs font-bold text-slate-400 mt-3 text-center">One payment · instant access · 7-day money-back guarantee</p>
          </section>
        )}

        <p className="mt-10 text-center text-sm font-bold text-slate-400 print:hidden">
          <Link href="/attraction-patterns">Why do I attract the wrong guys? Take the free test</Link>
        </p>
      </article>
    </main>
  );
}
