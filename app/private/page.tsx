import type { Metadata } from "next";
import Link from "next/link";
import { card, eyebrow, linkQuiet, serif } from "@/components/private/style";
import { PRIVACY_LINE, privateKitMeta } from "@/lib/private/catalogue";
import { PRIVATE_ESSAYS, essayHref } from "@/lib/private/essays";
import { PRIVATE_TESTS } from "@/lib/private/tests";
import { priceOf } from "@/lib/pricing";

const url = "https://www.oopscupid.com/private";
const title = "OopsCupid Private: free checks for the relationship questions money makes harder";
const description =
  "Free, private 3-minute checks: reading the man you're seeing, after an exit, dating with money, marrying again, getting ready to separate, or having far more money than your partner. Your answers stay on your device.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "website" },
};

const FAQ = [
  {
    q: "Who is OopsCupid Private for?",
    a: "People whose relationship decisions come with more at stake: after selling a company or a big career change, dating when you have money, marrying again with children, a home or a business to think about, getting ready to separate, or having far more money than your partner or your family. And anyone who judges people well at work and less well at dinner.",
  },
  {
    q: "What does it cost?",
    a: `The checks and their results are free. Five of them lead to a kit, if you want one. Each kit is ${priceOf("privateKit")}, one payment, with a full refund if you email us within 7 days.`,
  },
  {
    q: "Where do my answers go?",
    a: "Nowhere. They're kept in this browser so your result, and your kit if you buy one, can use them. No name, no email and no account are needed.",
  },
  {
    q: "Is this therapy, or legal advice?",
    a: "Neither. The checks and kits draw on published research and, where it matters, on how the law works in broad terms. They prepare you for the conversation, or for your own lawyer or therapist.",
  },
];

/** The OopsCupid Private hub (Dec 19, 2026): six free checks; five lead to a $249 kit, one is free only (Dec 30). */
export default function PrivateHub() {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <div className="mx-auto max-w-3xl px-5 pt-10 pb-6 md:pt-16">
      <p className={eyebrow}>OopsCupid Private</p>
      <h1 style={serif} className="text-[36px] md:text-[54px] leading-[1.06] text-[#1B2233] mt-4">
        The relationship questions money makes harder
      </h1>
      <p className="text-[18px] md:text-[20px] text-[#3A4152] leading-relaxed mt-5 max-w-2xl">
        Six free, private checks: reading the man you&apos;re seeing, after an exit, dating with money, marrying again, getting ready to
        separate, and being the one with the money. Each takes about three minutes and ends with a free result and something to try
        tonight.
      </p>
      <p className="text-[14px] text-[#5B6272] mt-4">{PRIVACY_LINE}</p>

      <div className="mt-10 grid gap-5">
        {PRIVATE_TESTS.map((t) => {
          const kit = t.kit ? privateKitMeta(t.kit) : undefined;
          return (
            <Link key={t.slug} href={`/private/${t.slug}`} className={`${card} group block p-6 md:p-7 transition-colors hover:border-[#1B2233]`}>
              <p style={serif} className="text-[19px] italic text-[#5B6272] leading-snug">
                &ldquo;{t.situation}&rdquo;
              </p>
              <p style={serif} className="text-[26px] md:text-[30px] leading-tight text-[#1B2233] mt-3">
                {t.h1}
              </p>
              <p className="text-[15px] text-[#5B6272] mt-3">
                Free · {t.questions.length} questions · about 3 minutes{kit ? ` · then, if you want it, ${kit.title}` : ""}
              </p>
              <p className="mt-4 text-[16px] font-semibold text-[#1B2233]">
                Start the check <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </p>
            </Link>
          );
        })}
      </div>

      <section className="mt-16">
        <h2 style={serif} className="text-[28px] text-[#1B2233]">
          How it works
        </h2>
        <ol className="mt-5 space-y-5">
          {[
            ["Take a free check.", "Three minutes, one question at a time. Your answers stay in this browser."],
            ["Read your free result.", "Where you stand in five areas, where to start, and an exercise you can do tonight."],
            [
              "If you want the whole plan, get the kit.",
              `Five of the checks have one. It opens with your own answers and what each one means, then works through every area in your order. ${priceOf("privateKit")}, one payment, 7-day money-back guarantee.`,
            ],
          ].map(([h, p], i) => (
            <li key={h} className="flex gap-4">
              <span style={serif} className="text-[24px] leading-none text-[#9C7A3C] w-6 shrink-0">
                {i + 1}
              </span>
              <div>
                <p className="text-[17px] font-semibold text-[#1B2233]">{h}</p>
                <p className="text-[16px] text-[#3A4152] leading-relaxed mt-1">{p}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-16">
        <h2 style={serif} className="text-[28px] text-[#1B2233]">
          Reading
        </h2>
        <ul className="mt-5 divide-y divide-[#D9D3C7] border-y border-[#D9D3C7]">
          {PRIVATE_ESSAYS.map((e) => (
            <li key={e.slug} className="py-4">
              <Link href={essayHref(e.slug)} style={serif} className={`text-[20px] text-[#1B2233] ${linkQuiet}`}>
                {e.title}
              </Link>
              <p className="text-[15px] text-[#5B6272] leading-relaxed mt-1">{e.dek}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 style={serif} className="text-[28px] text-[#1B2233]">
          Questions people ask
        </h2>
        <div className="mt-4 divide-y divide-[#D9D3C7] border-y border-[#D9D3C7]">
          {FAQ.map((f) => (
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

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </div>
  );
}
