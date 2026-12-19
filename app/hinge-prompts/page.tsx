import type { Metadata } from "next";
import Link from "next/link";
import PromptWriter from "@/components/prompts/PromptWriter";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/seo/JsonLd";
import { KIND_LABEL, PROMPTS, exampleCount, promptsOfKind, type PromptKind } from "@/lib/prompts/library";
import { WRITER_QUESTIONS } from "@/lib/prompts/questions";
import { priceOf } from "@/lib/pricing";
import { CANDY, display, sticker, stickerStatic } from "@/lib/ui/sticker";

const SITE = "https://www.oopscupid.com";
const N = exampleCount();
const Q = WRITER_QUESTIONS.length;
const TITLE = `Hinge Prompt Answers: Free Writer + ${N} Examples`;
const DESCRIPTION = `Answer ${Q} quick questions and get Hinge prompt answers written from your own words, free. Plus ${N} funny, flirty and sincere examples for ${PROMPTS.length} prompts, all under 150 characters.`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${SITE}/hinge-prompts` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE}/hinge-prompts`,
    type: "website",
    images: [{ url: `${SITE}/api/og?t=${encodeURIComponent("Hinge answers that sound like you 💘")}&q=${encodeURIComponent("Free writer on OopsCupid")}`, width: 1200, height: 630, alt: "Hinge prompt answers" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

const FAQ = [
  {
    q: "Is the Hinge prompt writer free?",
    a: `Yes. Your profile vibe and your three best answers are free. The Prompt Pack (${priceOf("promptPack")}, one payment, no subscription) adds every prompt in funny, flirty and sincere versions, openers for when you match and bios for Tinder and Bumble, all written from your answers. 7-day refund.`,
  },
  {
    q: "How long can a Hinge prompt answer be?",
    a: "150 characters at the time of writing. Every example on this page fits, and so does every answer the writer gives you.",
  },
  {
    q: "How many prompts does Hinge show on a profile?",
    a: "Three. A good mix is one about you, one that starts a conversation and one about what you want.",
  },
  {
    q: "Is it AI?",
    a: "No. The examples are written by hand, and the writer builds your answers from hand-written sentences and your own words. We don't store what you type.",
  },
  {
    q: "Is this made by Hinge?",
    a: "No. OopsCupid isn't affiliated with Hinge or Match Group. Hinge is a trademark of its owner.",
  },
];

const TIPS = [
  { t: "Be specific.", d: "\"Farmers market, then a nap I'm not sorry about\" beats \"I love weekends\". Details are what he replies to." },
  { t: "Give him something to answer.", d: "A question, a dare or a debate turns a like into a conversation." },
  { t: "Mix your three.", d: "One about you, one conversation starter, one about what you want." },
  { t: "Keep it short.", d: "Hinge caps answers at 150 characters, and the best ones often use half." },
  { t: "Skip the clichés.", d: "\"I love to travel\" and \"partner in crime\" tell him nothing he hasn't read 50 times today." },
];

const KINDS: PromptKind[] = ["about", "starter", "want"];

export default function HingePromptsPage() {
  return (
    <div className="min-h-screen bg-[#FFF4FA] overflow-x-hidden">
      <BreadcrumbJsonLd items={[{ name: "Home", slug: "/" }, { name: "Hinge prompt answers", slug: "/hinge-prompts" }]} />
      <article className="max-w-2xl mx-auto px-4 py-8 md:py-12 text-[#1A1033]">
        <span className="inline-block -rotate-2 rounded-full bg-white px-3 py-1 text-[12px] font-black mb-3 border-2 border-[#1A1033] shadow-[2px_2px_0_#1A1033]">💘 Dating profile · free</span>
        <h1 className="text-[38px] md:text-5xl leading-[1.04] mb-4" style={display}>
          Hinge prompt answers that actually sound like you
        </h1>
        <p className="text-[18px] font-bold text-[#1A1033]/80 leading-relaxed mb-6">
          Answer {Q} quick questions and get three Hinge answers written from your own words, free, in about 3 minutes. Or scroll down for {N} examples across {PROMPTS.length} prompts, ready to copy.
        </p>

        <PromptWriter />

        <Link href="/hinge-profile-roast" className={`block rounded-[24px] bg-[#FFE68A] p-5 mt-8 ${sticker}`}>
          <span className="text-[13px] font-black uppercase tracking-wider opacity-70">🔥 Free · 1 minute</span>
          <span className="block text-[24px] leading-tight my-1" style={display}>
            Already have prompts? Get them roasted
          </span>
          <span className="block text-[15px] font-bold opacity-80">Paste your three answers and get a score out of 10, with a fix for every problem it finds.</span>
        </Link>

        <section className="mt-12">
          <h2 className="text-[26px] md:text-[30px] leading-tight mb-4" style={display}>
            How to write Hinge answers that get replies
          </h2>
          <ol className="space-y-3">
            {TIPS.map((tip, i) => (
              <li key={tip.t} className="flex gap-3 text-[16px] font-semibold leading-relaxed text-[#1A1033]/85">
                <span className="shrink-0 w-7 h-7 rounded-full bg-[#FF4FA3] text-white text-[14px] font-black flex items-center justify-center">{i + 1}</span>
                <span>
                  <strong className="text-[#1A1033]">{tip.t}</strong> {tip.d}
                </span>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-12" id="examples">
          <h2 className="text-[26px] md:text-[30px] leading-tight mb-2" style={display}>
            {N} Hinge prompt answers, by prompt
          </h2>
          <p className="text-[15px] font-bold text-[#1A1033]/65 mb-6">Nine answers for each prompt: three funny, three flirty, three sincere. Tap a prompt to see them all, with a formula for writing your own.</p>
          {KINDS.map((kind, ki) => (
            <div key={kind} className="mb-8">
              <h3 className="text-[22px] leading-tight mb-3" style={display}>
                {KIND_LABEL[kind]}
              </h3>
              <ul className="grid gap-3">
                {promptsOfKind(kind).map((p, i) => (
                  <li key={p.slug}>
                    <Link href={`/hinge-prompts/${p.slug}`} className={`block rounded-[20px] p-4 ${sticker}`} style={{ backgroundColor: i % 2 ? "#FFFFFF" : CANDY[(ki * 3 + i) % CANDY.length] }}>
                      <span className="block text-[18px] font-black leading-tight">{p.prompt}</span>
                      <span className="block text-[14px] font-semibold text-[#1A1033]/75 mt-1">&ldquo;{p.examples.funny[0]}&rdquo;</span>
                      <span className="block text-[13px] font-black mt-2">See all 9 answers →</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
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

        <p className={`mt-12 rounded-[20px] bg-white p-4 text-[13px] font-semibold text-[#1A1033]/65 ${stickerStatic}`}>
          OopsCupid isn&apos;t affiliated with Hinge or Match Group. Hinge is a trademark of its owner. Character limits are as of December 2026.
        </p>
      </article>
    </div>
  );
}
