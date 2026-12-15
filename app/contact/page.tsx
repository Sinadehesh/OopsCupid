import type { Metadata } from "next";
import Link from "next/link";

/**
 * Contact page (Dec 15). An SEO audit marked the site down for "limited
 * business details and contact points"; Google and chatbots trust and cite
 * pages that say plainly who is behind them and how to reach them. Only true,
 * checkable details: the email address (hello@ forwards to the owner) and the
 * site's real policies. No invented address, phone or registration number.
 */
const EMAIL = "hello@oopscupid.com";

export const metadata: Metadata = {
  title: "Contact OopsCupid",
  description: "How to reach OopsCupid: email hello@oopscupid.com for help with a purchase, refunds, your data, creator questions or press.",
  alternates: { canonical: "https://www.oopscupid.com/contact" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact OopsCupid",
  url: "https://www.oopscupid.com/contact",
  mainEntity: {
    "@type": "Organization",
    "@id": "https://www.oopscupid.com/#organization",
    name: "OopsCupid",
    url: "https://www.oopscupid.com/",
    email: EMAIL,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: EMAIL,
      availableLanguage: "English",
    },
  },
};

const box = "rounded-2xl border-[2.5px] border-[#1A1033] bg-white p-6 shadow-[4px_4px_0_#1A1033]";

export default function ContactPage() {
  return (
    <div className="bg-[#FFF4FA] min-h-screen">
      <div className="mx-auto max-w-2xl px-4 py-16 text-[#1A1033]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <h1 className="text-4xl font-black tracking-tight mb-4">Contact OopsCupid</h1>
        <p className="text-lg font-semibold mb-8 text-[#1A1033]/80">
          OopsCupid is a small independent website that makes free relationship quizzes, 40-second checklists and
          guides. The quickest way to reach us is email, and we read every message.
        </p>

        <div className={`${box} mb-8`}>
          <p className="text-[11px] font-black uppercase tracking-wider opacity-70 mb-1">Email us</p>
          <a href={`mailto:${EMAIL}`} className="text-2xl font-black underline underline-offset-4 break-all">
            {EMAIL}
          </a>
          <p className="mt-3 text-sm opacity-70">Replying to any email we sent you reaches us too.</p>
        </div>

        <div className="space-y-6">
          <section>
            <h2 className="text-xl font-black mb-2">Bought something?</h2>
            <p className="leading-relaxed">
              If your breakdown, report or programme isn&apos;t showing, use{" "}
              <Link href="/restore" className="underline font-bold">Restore my purchase</Link> with the email you paid with.
              Not useful? Email us within 7 days of buying for a full refund, no questions asked.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black mb-2">Your email and your data</h2>
            <p className="leading-relaxed">
              Every email we send has a one-tap unsubscribe link. To have your address deleted completely, email us from
              that address and say so. The details are in our{" "}
              <Link href="/privacy" className="underline font-bold">privacy policy</Link>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black mb-2">Creators and press</h2>
            <p className="leading-relaxed">
              Make content about relationships? Our{" "}
              <Link href="/creators" className="underline font-bold">creator programme</Link> pays 30% of every sale you
              send. For press or anything else, email us.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-black mb-2">If you need help right now</h2>
            <p className="leading-relaxed">
              Our quizzes are for self-reflection, not a diagnosis or a substitute for professional support. If you feel
              unsafe at home in the US, the National Domestic Violence Hotline is free and confidential: call
              1-800-799-7233 or text START to 88788 (<a href="https://www.thehotline.org" className="underline">thehotline.org</a>).
              In an emergency, call your local emergency number.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
