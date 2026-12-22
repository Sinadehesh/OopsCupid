import HomeHero, { FunBand, StickyTestBar } from "@/components/home/HomeHero";
import { ProblemSection, PlanSection, BeforeAfterSection, ChristmasBand, HingeBand, PrivateDoor } from "@/components/home/StorySections";
import { STRIPE_PRODUCTS } from "@/lib/stripe/products";
import Card from "@/components/ui/Card";
import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { allQuizzes } from "@/lib/quizzes/registry";
import { LIVE_PROGRAMS } from "@/lib/programs/registry";
import MerchCard from "@/components/shop/MerchCard";
import NewsletterForm from "@/components/features/NewsletterForm";
import { priceOf } from "@/lib/pricing";

export const metadata: Metadata = {
  title: { absolute: "Free Relationship Quizzes & Attachment Test | OopsCupid" },
  alternates: { canonical: "https://www.oopscupid.com" },
  description: "Free relationship quizzes: find your attachment style, who you attract, and whether his behaviour is a red flag. No sign-up, results on screen.",
  openGraph: {
    title: "Free Relationship Quizzes & Attachment Test | OopsCupid",
    description: "Free relationship quizzes: find your attachment style, who you attract, and whether his behaviour is a red flag. No sign-up, results on screen.",
    url: "https://www.oopscupid.com",
    siteName: "OopsCupid",
    images: [
      {
        url: "https://www.oopscupid.com/logo.png",
        width: 1200,
        height: 630,
        alt: "OopsCupid - Relationship Clarity Tools",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Relationship Quizzes & Attachment Test | OopsCupid",
    description: "Free relationship quizzes: find your attachment style, who you attract, and whether his behaviour is a red flag. No sign-up, results on screen.",
    images: ["https://www.oopscupid.com/logo.png"],
  },
};

/**
 * This carousel used to hold ten invented testimonials, shown with
 * five-star ratings and attributed to "Anonymous User". The site has
 * never had a customer, so none of them could be real, and fabricated
 * reviews are illegal under the EU Unfair Commercial Practices Directive
 * and the FTC's 2024 Fake Reviews Rule, quite apart from what they do to
 * trust when someone notices.
 *
 * Replaced with statements about the instruments that are checkable
 * against the code. Put real quotes here only with permission, and only
 * once they exist.
 */
const proofPoints: { stat: string; label: string; detail: string }[] = [
  {
    stat: "92",
    label: "questions in the attachment test",
    detail: "Built on the ECR-RS, DERS-16 and Rosenberg scales rather than invented for a quiz.",
  },
  {
    stat: "5",
    label: "domains scored separately",
    detail: "General, romantic, work and both parental axes, because attachment rarely behaves the same everywhere.",
  },
  {
    stat: "0",
    label: "emails required",
    detail: "Every result appears on screen. Give an address only if you want new quizzes and guides by email.",
  },
  {
    stat: "15",
    label: "assessments, all free to take",
    detail: "Scoring, bands and the free report cost nothing. Only the full written analysis is paid.",
  },
  {
    stat: "48h",
    label: "until your answers are deleted",
    detail: "An automated job clears the answers you gave from our servers. We keep no record of them.",
  },
  {
    stat: "7-day",
    label: "refund, no questions asked",
    detail: "On any paid report or guide, email us within 7 days of purchase for a full refund.",
  },
];

const carouselItems = [...proofPoints, ...proofPoints];

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.oopscupid.com/#organization",
        "name": "OopsCupid",
        "url": "https://www.oopscupid.com/",
        "email": "hello@oopscupid.com",
        "contactPoint": {
          "@type": "ContactPoint",
          "contactType": "customer support",
          "email": "hello@oopscupid.com",
          "url": "https://www.oopscupid.com/contact",
          "availableLanguage": "English"
        },
        "logo": {
          "@type": "ImageObject",
          "url": "https://www.oopscupid.com/logo.png"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://www.oopscupid.com/#website",
        "url": "https://www.oopscupid.com/",
        "name": "OopsCupid",
        "alternateName": ["Oops Cupid", "oopscupid.com", "OopsCupid quizzes"],
        "publisher": {
          "@id": "https://www.oopscupid.com/#organization"
        }
      },
      {
        "@type": "ItemList",
        "@id": "https://www.oopscupid.com/#quizlist",
        "name": "Free Relationship Quizzes & Tests",
        "itemListElement": allQuizzes.map((q, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "name": q.seoTitle,
          "url": `https://www.oopscupid.com${q.slug}`,
        })),
      },
      {
        "@type": "CollectionPage",
        "@id": "https://www.oopscupid.com/#webpage",
        "url": "https://www.oopscupid.com/",
        "name": "Free Relationship Quizzes & Attachment Test | OopsCupid",
        "isPartOf": {
          "@id": "https://www.oopscupid.com/#website"
        },
        "description": "Free relationship quizzes: find your attachment style, who you attract, and whether his behaviour is a red flag. No sign-up, results on screen."
      }
    ]
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      
      

      <HomeHero />

      {/* The sales story (Dec 6): her problem, the plan, before and after.
          See components/home/StorySections.tsx for the reasoning. The
          Christmas band shows 15 Nov to 25 Dec only. */}
      <ChristmasBand />
      <HingeBand />
      <ProblemSection />
      <PlanSection />
      <BeforeAfterSection />

      {/* WHAT YOU CAN BUY. Replaced the "pain" and "we scan the data"
          sections (Dec 4): they promised a "smart tool" and "cold, hard
          facts" that a quiz cannot give. This says plainly what each paid
          thing is and what it costs, with prices read from the checkout. */}
      <section className="bg-white py-14 md:py-24">
        <div className="container mx-auto px-6 md:px-10 lg:px-14 max-w-6xl">
          <div className="max-w-3xl mb-10">
            <h2 className="text-[32px] md:text-[42px] font-extrabold text-[#1A1033] mb-4 leading-tight">
              Every result is free. Going deeper is optional.
            </h2>
            <p className="text-[18px] md:text-[20px] font-medium text-gray-700 leading-relaxed">
              Take any test and your score and type appear on screen, no email needed. If you want to know what it means for you and what to do next, here is what you can add.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                title: "The full breakdown",
                price: `${STRIPE_PRODUCTS.breakdown.displayPrice} to ${STRIPE_PRODUCTS["premium-report"].displayPrice}`,
                line: "For the test you just took: your own answers quoted back, what they add up to, a 7-day plan and word-for-word scripts.",
                href: "/is-he-avoidant",
                cta: "Start with a free test",
              },
              {
                title: "A guided programme",
                price: `Week 1 free, then ${STRIPE_PRODUCTS.programme.displayPrice}`,
                line: "Four weeks, 10 to 15 minutes a day, to change the pattern your result found. Everything you write is saved.",
                href: "/workbook",
                cta: "See the programmes",
              },
              {
                title: "The Pattern Pass",
                price: STRIPE_PRODUCTS["report-workbook-bundle"].displayPrice,
                line: "Every programme and every report on the site, paid once. No subscription.",
                href: "/workbook",
                cta: "What's included",
              },
            ].map((p) => (
              <Link key={p.title} href={p.href} className="group flex flex-col rounded-3xl border-[2.5px] border-[#1A1033] shadow-[4px_4px_0_#1A1033] bg-[#FFF4FA] p-7 transition-transform hover:-translate-y-1">
                <h3 className="text-2xl font-extrabold text-[#1A1033] mb-1">{p.title}</h3>
                <p className="text-lg font-black text-[#FF4FA3] mb-3">{p.price}</p>
                <p className="text-gray-700 font-medium leading-relaxed mb-6 flex-1">{p.line}</p>
                <span className="inline-flex items-center gap-2 font-extrabold text-[#1A1033]">
                  {p.cta} <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            ))}
          </div>
          <PrivateDoor />
          <p className="mt-6 text-gray-600 font-medium">One payment each, never a subscription. 7-day money-back guarantee on everything.</p>
        </div>
      </section>

      {/* GUIDED PROGRAMMES. This used to tease an "Ultimate Clarity
          Bundle" that was really the premium report under another name.
          The programmes are the thing that changes the pattern, and week 1
          of each is free, so the homepage sends people straight into one. */}
      <section className="bg-white py-12 md:py-28">
        <div className="container mx-auto px-6 md:px-10 lg:px-14 max-w-6xl">
          <div className="max-w-3xl mb-12">
            <h2 className="text-[32px] md:text-[42px] font-extrabold text-[#1A1033] mb-5 leading-tight">
              Knowing your pattern is step one. Changing it takes practice.
            </h2>
            <p className="text-[18px] md:text-[20px] font-medium text-gray-700 leading-relaxed">
              Four-week guided programmes drawing on CBT, schema therapy and attachment research. Ten to fifteen minutes a day.
              Everything you write is saved, and at the end of each week you get a written review of what you actually wrote.
              <strong className="text-[#FF4FA3]"> Week 1 of every programme is free.</strong>
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {LIVE_PROGRAMS.map((p) => (
              <Link
                key={p.slug}
                href={`/workbook/${p.slug}/week-1/day-1`}
                className="group flex flex-col rounded-3xl border-2 bg-white p-7 transition-all hover:-translate-y-1 hover:shadow-xl"
                style={{ borderColor: p.accent }}
              >
                <h3 className="text-2xl font-extrabold text-[#1A1033] mb-2 leading-snug">{p.title}</h3>
                <p className="text-base font-bold mb-4" style={{ color: p.accent }}>{p.subtitle}</p>
                <p className="text-gray-600 font-medium leading-relaxed mb-6 flex-1">{p.whoFor}</p>
                <span className="inline-flex items-center gap-2 font-extrabold" style={{ color: p.accent }}>
                  Start week 1, free <span className="transition-transform group-hover:translate-x-1">→</span>
                </span>
              </Link>
            ))}
          </div>
          <p className="mt-8 text-gray-600 font-medium">
            Want all four weeks? {priceOf("patternPass")} opens every programme, once.{" "}
            <Link href="/workbook" className="font-extrabold text-[#FF4FA3] hover:underline">See all programmes</Link>
          </p>
        </div>
      </section>

      {/* NEW SECTION 5: GUARANTEE */}
      <section className="bg-[#FFF4FA]/80 py-24">
        <div className="container mx-auto px-6 md:px-10 lg:px-14 max-w-4xl text-center">
          <h2 className="text-[36px] md:text-[46px] font-extrabold text-[#1A1033] mb-10">Try It With Zero Risk.</h2>
          
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl mb-12 border-t-8 border-[#9B7BFF]">
             <div className="text-6xl mb-6">🛡️</div>
             <h3 className="text-2xl md:text-3xl font-extrabold text-[#1A1033] mb-4">7-Day Money-Back Guarantee</h3>
             <p className="text-[18px] md:text-[20px] font-medium text-gray-700 leading-relaxed mb-8">
               Email us within 7 days of purchase and we will give you all your money back. No questions asked.
             </p>
             
             <div className="bg-[#FFF4FA]/40 p-6 md:p-8 rounded-2xl border border-[#FF4FA3]/50 mt-8 text-left flex flex-col sm:flex-row gap-6 items-start">
               <span className="text-4xl">🔒</span>
               <div>
                 <h4 className="font-extrabold text-[#1A1033] text-xl mb-2">Your Secrets Are Safe</h4>
                 <p className="text-gray-700 text-[16px] leading-relaxed font-medium">Because these tests are highly personal, the answers you give are erased from our servers within 48 hours; we keep only your email address and which quiz you took. Your results stay in your own browser so you can reopen them.</p>
               </div>
             </div>
          </div>

          <Link href="/quizzes" className="inline-block bg-[#FF4FA3] text-white rounded-full px-12 py-5 text-[22px] font-extrabold hover:bg-[#FF4FA3] hover:shadow-[0_10px_25px_rgba(224,120,80,0.35)] hover:-translate-y-1 transition-all">
            Find My Free Test →
          </Link>
        </div>
      </section>

      {/* QUIZ DIRECTORY, every funnel, crawlable from the homepage */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-6 md:px-10 lg:px-14 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-[32px] md:text-[42px] font-bold text-[#1A1033] mb-5">
              Every Free Relationship Test We Offer
            </h2>
            <p className="text-[18px] md:text-[20px] font-medium leading-relaxed text-[#5E7183]">
              Research-informed quizzes with instant scored results. Pick the question keeping you up at night.
            </p>
          </div>
          {/* The short one goes first and across the full width. Every other
              card here asks for eight minutes or more, and somebody who is
              not sure they want to know anything yet will bounce off all of
              them. This is the one that costs her nothing to start. */}
          <Link
            href="/things-he-says"
            className="group flex flex-col sm:flex-row sm:items-center gap-5 bg-[#0E1621] text-white rounded-2xl p-7 md:p-8 mb-4 transition-transform hover:-translate-y-0.5"
          >
            <div className="flex-1">
              <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FF4FA3] mb-2 block">
                Start here · 40 seconds
              </span>
              <h3 className="text-[22px] md:text-[26px] font-extrabold leading-snug mb-2">
                Which of these has he said to you?
              </h3>
              <p className="text-[15px] text-white/60 font-medium leading-relaxed">
                Sixteen ordinary sentences. Tap the ones you recognise, and find
                out what each one is doing in the conversation. Nothing to fill in.
              </p>
            </div>
            <span className="shrink-0 inline-flex items-center gap-2 bg-white text-slate-900 font-extrabold px-6 py-3.5 rounded-xl">
              Open <ArrowRight className="w-4 h-4" />
            </span>
          </Link>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {allQuizzes.map((q) => (
              <Link
                key={q.slug}
                href={q.slug}
                className="group flex flex-col bg-[#FDFBF7] hover:bg-white ring-1 ring-black/5 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(58,85,108,0.10)]"
              >
                <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#FF4FA3] mb-2">
                  {q.hub === "him" ? "His Behavior" : q.hub === "me" ? "Your Patterns" : "Friendships"}
                  {q.minutes ? ` · ${q.minutes} min` : ""}
                </span>
                <h3 className="text-[19px] font-extrabold text-[#1A1033] leading-snug mb-2 group-hover:text-[#FF4FA3] transition-colors">
                  {q.title}
                </h3>
                <p className="text-[15px] text-[#5E7183] font-medium leading-relaxed line-clamp-2">{q.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FunBand />

      {/* PRESERVED SECTION: CONTINUOUS PROOF-POINTS CAROUSEL */}
      <section className="bg-[#1A1033] py-24 overflow-hidden">
        <div className="container mx-auto px-6 md:px-10 lg:px-14 mb-12">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-[32px] md:text-[44px] font-bold text-white mb-4">
              What Makes These Different
            </h2>
          </div>
        </div>
        <div className="relative w-full">
          <div className="absolute top-0 left-0 h-full w-12 md:w-32 bg-gradient-to-r from-[#1A1033] to-transparent z-10 pointer-events-none"></div>
          <div className="absolute top-0 right-0 h-full w-12 md:w-32 bg-gradient-to-l from-[#1A1033] to-transparent z-10 pointer-events-none"></div>
          <div className="marquee-track gap-6 px-6">
            {/* The list runs twice so the loop never shows a gap. The second copy is hidden
                from screen readers, and when motion is off (the track stands still). */}
            {carouselItems.map((item, index) => (
              <div
                key={index}
                aria-hidden={index >= proofPoints.length || undefined}
                className={`flex-shrink-0 w-80 md:w-96 rounded-2xl p-6 glass-dark shadow-[0_8px_30px_rgba(0,0,0,0.18)] ${index >= proofPoints.length ? "motion-reduce:hidden" : ""}`}
              >
                <p className="text-[#FFE68A] font-black text-4xl leading-none mb-2">{item.stat}</p>
                <p className="text-white font-bold text-[17px] leading-snug mb-3">{item.label}</p>
                <p className="text-white/60 font-medium text-[15px] leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRESERVED SECTION: ARTICLES */}
      <section className="bg-[#FFF4FA]/60 py-20">
        <div className="container mx-auto px-6 md:px-10 lg:px-14">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-[32px] md:text-[42px] font-extrabold text-[#1A1033] mb-6">
              Relationship Red Flags & Guides
            </h2>
            <p className="text-[18px] md:text-[22px] font-medium leading-relaxed text-[#1A1033]/80">
              Psychology-backed articles written for real, messy, confusing situations.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <Card variant="article" tag="Red Flags" title="Is He Gaslighting Me? Signs You're Not Imagining It" href="/is-he-gaslighting-me" />
            <Card variant="article" tag="Attachment Styles" title="The 4 Adult Attachment Styles Explained" href="/understanding-attachment-styles" />
            <Card variant="article" tag="Toxic Friendships" title="Subtle Signs of a Toxic Friend" href="/articles/is-my-friend-toxic" />
          </div>
          <div className="text-center">
            <Link href="/articles" className="text-[18px] text-[#9B7BFF] hover:text-[#1A1033] hover:underline underline-offset-4 font-bold transition-colors">
              Read all guides →
            </Link>
          </div>
        </div>
      </section>

      <div className="bg-[#FFF4FA]/60 px-4 pb-12">
        <div className="max-w-3xl mx-auto">
          <MerchCard from="home" className="!mb-0" title="The OopsCupid shop" line="Our cupid, on tees and hoodies. Printed and posted for you." />
        </div>
      </div>

      {/* PRESERVED SECTION: NEWSLETTER */}
      <section className="bg-[#1A1033] py-24 text-white">
        <div className="container mx-auto px-6 md:px-10 lg:px-14">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-20">
            <div className="lg:w-1/2 text-center lg:text-left">
              <h2 className="text-[36px] md:text-[46px] font-extrabold mb-6 leading-tight text-white">
                Get Relationship Clarity in Your Inbox
              </h2>
              <p className="text-[18px] md:text-[20px] font-medium text-[#FFF4FA] leading-relaxed max-w-xl mx-auto lg:mx-0">
                New quizzes and practical relationship guides, sent occasionally.
                Join the free list and unsubscribe any time.
              </p>
            </div>
            <div className="lg:w-1/2 w-full max-w-lg mx-auto lg:max-w-none lg:mx-0">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </section>
      <StickyTestBar />
    </main>
  );
}
