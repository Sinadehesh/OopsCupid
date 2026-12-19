import type { Metadata } from "next";
import Link from "next/link";
import ProfileRoast from "@/components/prompts/ProfileRoast";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/JsonLd";
import { PROMPTS } from "@/lib/prompts/library";
import { CLICHE_COUNT } from "@/lib/prompts/roast";
import { display, stickerStatic } from "@/lib/ui/sticker";

const SITE = "https://www.oopscupid.com";
const TITLE = "Hinge Profile Roast: Score Your Prompts Out of 10 (Free)";
const DESCRIPTION = "Paste your Hinge prompt answers and get a score out of 10, a roast for every cliché and a fix for each one. Free, no sign-up, and nothing you paste leaves your phone.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE}/hinge-profile-roast` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE}/hinge-profile-roast`,
    type: "website",
    images: [{ url: `${SITE}/api/og?t=${encodeURIComponent("Roast my Hinge profile 🔥")}&q=${encodeURIComponent("Free on OopsCupid")}`, width: 1200, height: 630, alt: "Hinge profile roast" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const FAQ = [
  {
    q: "How does the Hinge profile roast work?",
    a: "It reads each answer for the things that make a profile forgettable (clichés, rules, one-word shrugs, lists of adjectives) and the two that make one work: a specific detail and something he can reply to. Each answer gets a score, a roast and a fix.",
  },
  {
    q: "Is my profile sent anywhere?",
    a: "No. The roast runs on your phone. Nothing you paste is sent to us or stored.",
  },
  {
    q: "Is it free?",
    a: "Yes, the roast is free. If you want new answers, the Hinge prompt writer gives you three written from your own words for free too.",
  },
  {
    q: "Is this made by Hinge?",
    a: "No. OopsCupid isn't affiliated with Hinge or Match Group. Hinge is a trademark of its owner.",
  },
];

const CHECKS = [
  `Clichés he has read all day: travel, "partner in crime", "fluent in sarcasm", The Office and ${CLICHE_COUNT - 4} more`,
  "Rules and demands (\"no drama\", \"must be 6ft\")",
  "Answers so short they read as a shrug, or too long for Hinge's 150 characters",
  "Lists of nice adjectives instead of one real story",
  "What works: a specific detail, and an ending he can reply to",
];

export default function HingeRoastPage() {
  return (
    <div className="min-h-screen bg-[#FFF8EC] overflow-x-hidden">
      <BreadcrumbJsonLd items={[{ name: "Home", slug: "/" }, { name: "Hinge profile roast", slug: "/hinge-profile-roast" }]} />
      <article className="max-w-2xl mx-auto px-4 py-8 md:py-12 text-[#1A1033]">
        <span className="inline-block -rotate-2 rounded-full bg-white px-3 py-1 text-[12px] font-black mb-3 border-2 border-[#1A1033] shadow-[2px_2px_0_#1A1033]">🔥 Free · 1 minute</span>
        <h1 className="text-[38px] md:text-5xl leading-[1.04] mb-4" style={display}>
          Roast my Hinge profile
        </h1>
        <p className="text-[18px] font-bold text-[#1A1033]/80 leading-relaxed mb-6">Paste your prompt answers and get a score out of 10, with a roast and a fix for every problem it finds. Brutal, but kind about it.</p>

        <ProfileRoast prompts={PROMPTS.map((p) => p.prompt)} />

        <section className="mt-12">
          <h2 className="text-[26px] md:text-[30px] leading-tight mb-3" style={display}>
            What the roast checks
          </h2>
          <ul className="list-disc pl-6 space-y-1.5 text-[16px] font-semibold text-[#1A1033]/85">
            {CHECKS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <p className="text-[15px] font-semibold text-[#1A1033]/65 mt-3">The score is ours and just for fun. It can&apos;t tell you how many likes you&apos;ll get, but it will tell you what to fix.</p>
        </section>

        <section className="mt-12">
          <h2 className="text-[26px] leading-tight mb-4" style={display}>
            Questions people ask
          </h2>
          <div className="space-y-4">
            {FAQ.map((f) => (
              <div key={f.q}>
                <h3 className="font-black text-[16px]">{f.q}</h3>
                <p className="text-[15px] font-semibold text-[#1A1033]/75 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <FaqJsonLd items={FAQ} />
        </section>

        <nav aria-label="Hinge prompt help" className={`mt-12 rounded-[24px] bg-white p-5 ${stickerStatic}`}>
          <p className="font-black text-[17px] mb-3">Better answers, free 💘</p>
          <ul className="space-y-2">
            <li>
              <Link href="/hinge-prompts" className="font-bold underline underline-offset-2 text-[15px]">
                Hinge prompt writer and examples
              </Link>
            </li>
            {["two-truths-and-a-lie", "typical-sunday", "im-looking-for", "i-bet-you-cant"].map((slug) => {
              const p = PROMPTS.find((x) => x.slug === slug);
              return p ? (
                <li key={slug}>
                  <Link href={`/hinge-prompts/${slug}`} className="font-bold underline underline-offset-2 text-[15px]">
                    &ldquo;{p.prompt}&rdquo; answers
                  </Link>
                </li>
              ) : null;
            })}
          </ul>
        </nav>

        <p className="mt-8 text-[13px] font-semibold text-[#1A1033]/55">OopsCupid isn&apos;t affiliated with Hinge or Match Group. Hinge is a trademark of its owner.</p>
      </article>
    </div>
  );
}
