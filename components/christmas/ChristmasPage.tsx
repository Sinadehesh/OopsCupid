import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import CopyButton from "@/components/share/CopyButton";
import LetterBuilder from "./LetterBuilder";
import { FaqJsonLd, BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { CANDY, sticker, stickerStatic, display } from "@/lib/ui/sticker";
import {
  CHRISTMAS_PAGES,
  christmasPage,
  fill,
  freeGiftIdeas,
  letterTemplates,
  messageGroups,
  type ChristmasPage as Page,
  type Who,
} from "@/lib/seo/christmas";

const SITE = "https://www.oopscupid.com";

export function christmasMetadata(slug: string): Metadata {
  const p = christmasPage(slug);
  const url = `${SITE}/${p.slug}`;
  const og = `${SITE}/api/og?t=${encodeURIComponent(`${p.h1} 🎄`)}&q=${encodeURIComponent("Free on OopsCupid")}`;
  return {
    metadataBase: new URL(SITE),
    title: p.seoTitle,
    description: p.description,
    alternates: { canonical: url },
    openGraph: { title: p.seoTitle, description: p.description, url, type: "article", images: [{ url: og, width: 1200, height: 630, alt: p.h1 }] },
    twitter: { card: "summary_large_image", title: p.seoTitle, description: p.description, images: [og] },
  };
}

const LINK_LABEL: Record<string, string> = {
  "christmas-messages-for-boyfriend": "Christmas messages for your boyfriend",
  "christmas-messages-for-girlfriend": "Christmas messages for your girlfriend",
  "christmas-letter-to-boyfriend": "Christmas letter to your boyfriend (free builder)",
  "christmas-letter-to-girlfriend": "Christmas letter to your girlfriend (free builder)",
  "free-christmas-gifts-for-boyfriend": "Free Christmas gifts for your boyfriend",
  "free-christmas-gifts-for-girlfriend": "Free Christmas gifts for your girlfriend",
  "free-personalized-christmas-gift": "Free personalised Christmas gifts (for anyone)",
};

/** The two free things to make, offered on every page. */
function MakeIt({ who }: { who?: Who }) {
  return (
    <div className="grid sm:grid-cols-2 gap-3 my-8">
      <Link href="/gift-quiz" className={`rounded-[22px] p-4 flex flex-col gap-1 bg-[#FFE68A] text-[#1A1033] ${sticker}`}>
        <span className="text-[13px] font-black uppercase tracking-wider opacity-70">🎁 Free · 2 minutes</span>
        <span className="text-[20px] leading-tight" style={display}>Make a quiz about you as a gift</span>
        <span className="text-[14px] font-bold opacity-75">Ten festive questions, your note at the end, sent as a wrapped link.</span>
      </Link>
      <Link href={`/christmas-letter-to-${who ?? "boyfriend"}#letter-builder`} className={`rounded-[22px] p-4 flex flex-col gap-1 bg-[#FFD1E8] text-[#1A1033] ${sticker}`}>
        <span className="text-[13px] font-black uppercase tracking-wider opacity-70">✍️ Free · 5 minutes</span>
        <span className="text-[20px] leading-tight" style={display}>Write a Christmas letter with our builder</span>
        <span className="text-[14px] font-bold opacity-75">Answer six questions and it writes a personal letter you can copy or print.</span>
      </Link>
    </div>
  );
}

function Messages({ who }: { who: Who }) {
  const groups = messageGroups(who);
  return (
    <>
      <nav aria-label="Jump to" className="flex flex-wrap gap-2 mb-8">
        {groups.map((g) => (
          <a key={g.id} href={`#${g.id}`} className="rounded-full bg-white border-2 border-[#1A1033] px-3 py-1 text-[13px] font-black text-[#1A1033]">{g.title.replace(/ for your (boy|girl)friend$/, "")}</a>
        ))}
      </nav>
      {groups.map((g, gi) => (
        <section key={g.id} id={g.id} className="mb-10 scroll-mt-24">
          <h2 className="text-[26px] md:text-[30px] leading-tight mb-1" style={display}>{g.title}</h2>
          <p className="text-[15px] font-bold text-[#1A1033]/65 mb-4">{g.intro}</p>
          <ol className="space-y-3">
            {g.messages.map((m, i) => (
              <li key={i} className={`rounded-[20px] p-4 flex items-start gap-3 ${stickerStatic}`} style={{ backgroundColor: i % 2 ? "#FFFFFF" : CANDY[gi % CANDY.length] }}>
                <p className="flex-1 text-[16px] font-semibold leading-relaxed text-[#1A1033]">{m}</p>
                <CopyButton text={m} />
              </li>
            ))}
          </ol>
          {gi === 1 && <MakeIt who={who} />}
        </section>
      ))}
    </>
  );
}

function Letter({ who }: { who: Who }) {
  const steps = [
    "Start with one real moment from this year: where you were, what happened, why it stuck.",
    fill("Say one specific thing you love about {them}. Small and true beats big and vague.", who),
    "Name something hard you got through, if there was one, and what it meant to have them there.",
    "Look forward: one plan or wish for next year, together.",
    "End simply. \"Merry Christmas. I love you.\" is enough.",
  ];
  return (
    <>
      <LetterBuilder who={who} />
      <section className="mt-12">
        <h2 className="text-[26px] md:text-[30px] leading-tight mb-3" style={display}>{fill("How to write a Christmas letter to your {p}", who)}</h2>
        <ol className="list-decimal pl-6 space-y-2 text-[16px] font-semibold text-[#1A1033]/85 mb-10">
          {steps.map((s) => <li key={s}>{s}</li>)}
        </ol>
        <h2 className="text-[26px] md:text-[30px] leading-tight mb-4" style={display}>5 Christmas letter templates</h2>
        <p className="text-[15px] font-bold text-[#1A1033]/65 mb-5">Copy one and replace everything in [brackets] with your own details.</p>
        <div className="space-y-6">
          {letterTemplates(who).map((l, i) => (
            <article key={l.id} id={`template-${l.id}`} className={`rounded-[24px] bg-white p-5 md:p-6 scroll-mt-24 ${stickerStatic}`}>
              <div className="flex items-start justify-between gap-3 mb-2">
                <h3 className="text-[21px] leading-tight" style={display}>{i + 1}. {l.title}</h3>
                <CopyButton text={l.body} />
              </div>
              <p className="text-[14px] font-bold text-[#1A1033]/60 mb-4">{l.when}</p>
              <p className="whitespace-pre-line text-[16px] leading-relaxed text-[#1A1033]" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>{l.body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function Gifts({ who }: { who: Who }) {
  const groups = freeGiftIdeas(who);
  // Running numbers across the groups: 1 to 20.
  const firstOf = groups.map((_, i) => groups.slice(0, i).reduce((t, g) => t + g.ideas.length, 0));
  return (
    <>
      <MakeIt who={who} />
      {groups.map((grp, gi) => (
        <section key={grp.group} className="mb-10">
          <h2 className="text-[26px] md:text-[30px] leading-tight mb-4" style={display}>{grp.group}</h2>
          <ol className="space-y-3">
            {grp.ideas.map((g, ii) => {
              const n = firstOf[gi] + ii + 1;
              return (
                <li key={g.title} className={`rounded-[20px] bg-white p-4 ${stickerStatic}`}>
                  <div className="flex items-baseline justify-between gap-3 mb-1">
                    <h3 className="text-[18px] font-black text-[#1A1033]">{n}. {g.title}</h3>
                    <span className="text-[12px] font-black text-[#1A1033]/55 shrink-0">⏱ {g.time}</span>
                  </div>
                  <p className="text-[15px] font-semibold leading-relaxed text-[#1A1033]/80">{g.how}</p>
                  {g.href && (
                    <Link href={g.href} className={`inline-flex mt-3 rounded-full bg-[#FF4FA3] text-white px-4 py-2 text-[14px] font-black ${sticker}`}>{g.cta} →</Link>
                  )}
                </li>
              );
            })}
          </ol>
        </section>
      ))}
    </>
  );
}

function Hub() {
  return (
    <>
      <div className="space-y-4 mb-10">
        {[
          { href: "/gift-quiz", bg: "#FFE68A", tag: "🎁 For anyone · 2 minutes", title: "A quiz about you, sent as a gift", line: "Pick who it's for, answer ten festive questions about yourself, add a note. They unwrap it, guess your answers and read your note at the end." },
          { href: "/christmas-letter-to-boyfriend#letter-builder", bg: "#FFD1E8", tag: "✍️ For your boyfriend · 5 minutes", title: "A Christmas letter, written from your answers", line: "Six short questions, and the builder writes a sweet, funny or deep letter to copy, print or handwrite." },
          { href: "/christmas-letter-to-girlfriend#letter-builder", bg: "#C9B6FF", tag: "✍️ For your girlfriend · 5 minutes", title: "A Christmas letter for her", line: "The same free builder, written for a girlfriend." },
          { href: "/christmas-messages-for-boyfriend", bg: "#BDE3FF", tag: "💬 Copy and paste", title: "Christmas messages for a card or a text", line: "Short, sweet, funny, first Christmas and long distance, ready to copy." },
        ].map((c) => (
          <Link key={c.href} href={c.href} className={`block rounded-[24px] p-5 text-[#1A1033] ${sticker}`} style={{ backgroundColor: c.bg }}>
            <span className="text-[13px] font-black uppercase tracking-wider opacity-70">{c.tag}</span>
            <span className="block text-[24px] leading-tight my-1" style={display}>{c.title}</span>
            <span className="block text-[15px] font-bold opacity-80">{c.line}</span>
          </Link>
        ))}
      </div>
      <section className="mb-10">
        <h2 className="text-[26px] md:text-[30px] leading-tight mb-3" style={display}>Who to make one for</h2>
        <ul className="list-disc pl-6 space-y-1.5 text-[16px] font-semibold text-[#1A1033]/85">
          <li><strong>Your partner:</strong> the letter and the gift quiz together make a lovely pair.</li>
          <li><strong>Your bestie:</strong> the gift quiz, with an in-joke as your note.</li>
          <li><strong>Family:</strong> send the gift quiz to the family group chat and compare scores on Christmas Day.</li>
          <li><strong>Someone far away:</strong> a link arrives instantly, wherever they are.</li>
        </ul>
      </section>
    </>
  );
}

export default function ChristmasPage({ slug }: { slug: string }) {
  const p: Page = christmasPage(slug);
  const related = CHRISTMAS_PAGES.filter((x) => x.slug !== p.slug);
  return (
    <main className="min-h-screen bg-[#FFF4FA] overflow-x-hidden">
      <BreadcrumbJsonLd items={[{ name: "Home", slug: "/" }, { name: "Christmas", slug: "/free-personalized-christmas-gift" }, { name: p.h1, slug: `/${p.slug}` }]} />
      <article className="max-w-2xl mx-auto px-4 py-8 md:py-12 text-[#1A1033]">
        <span className="inline-block -rotate-2 rounded-full bg-white px-3 py-1 text-[12px] font-black mb-3 border-2 border-[#1A1033] shadow-[2px_2px_0_#1A1033]">
          🎄 Christmas · free
        </span>
        <h1 className="text-[38px] md:text-5xl leading-[1.04] mb-4" style={display}>{p.h1}</h1>
        <p className="text-[18px] font-bold text-[#1A1033]/80 leading-relaxed mb-6">{p.answer}</p>

        {p.kind === "messages" && p.who && <Messages who={p.who} />}
        {p.kind === "letter" && p.who && <Letter who={p.who} />}
        {p.kind === "gifts" && p.who && <Gifts who={p.who} />}
        {p.kind === "hub" && <Hub />}

        {p.kind !== "gifts" && p.kind !== "hub" && <MakeIt who={p.who} />}

        <section className="mt-12">
          <h2 className="text-[26px] leading-tight mb-4" style={display}>Questions people ask</h2>
          <div className="space-y-4">
            {p.faq.map((f) => (
              <div key={f.q}>
                <h3 className="font-black text-[16px]">{f.q}</h3>
                <p className="text-[15px] font-semibold text-[#1A1033]/75 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
          <FaqJsonLd items={p.faq} />
        </section>

        <nav aria-label="More Christmas ideas" className={`mt-12 rounded-[24px] bg-white p-5 ${stickerStatic}`}>
          <p className="font-black text-[17px] mb-3">More Christmas ideas 🎄</p>
          <ul className="space-y-2">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/${r.slug}`} className="font-bold underline underline-offset-2 text-[15px]">{LINK_LABEL[r.slug]}</Link>
              </li>
            ))}
            <li><Link href="/gift-quiz" className="font-bold underline underline-offset-2 text-[15px]">Make a quiz as a gift 🎁</Link></li>
          </ul>
        </nav>
      </article>
    </main>
  );
}
