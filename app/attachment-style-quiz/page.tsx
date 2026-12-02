import type { Metadata } from 'next';
import QuizWidget from '@/components/features/QuizWidget';
import { ShieldCheck, Target, Heart, BrainCircuit } from 'lucide-react';
import QuizSeoFooter from "@/components/seo/QuizSeoFooter";
import Link from "next/link";

const ATTACHMENT_STYLES = [
  {
    name: "Secure",
    text: "Closeness feels comfortable and so does time apart. You can say what you need, and a quiet day reads as a quiet day, not a warning.",
  },
  {
    name: "Anxious",
    text: "Closeness matters a lot and distance sets off an alarm: a slow reply can feel like a sign something is wrong, so you look for reassurance or replay conversations.",
  },
  {
    name: "Avoidant",
    text: "Independence feels safest. When things get very close you may go quiet, get busy or pull back, often without meaning to hurt anyone.",
  },
  {
    name: "Fearful-avoidant (disorganised)",
    text: "You want closeness and fear it at the same time, so you move towards someone and then away. It often grows out of relationships that felt unpredictable.",
  },
];

/**
 * This page carries 63% of the site's search impressions, every variant of
 * "attachment style test", and ranked at position 87 under the title
 * "The Master Psychological Battery", which nobody has ever typed into
 * Google. 23% of those queries contain "free" and several spell out
 * "no email", so both now appear in the title, the H1 and the first line.
 */
export const metadata: Metadata = {
  title: "Attachment Style Quiz & Test: Free, No Email Required",
  description:
    "Find your attachment style free, with no sign-up and no email required. A 92-question assessment built on the ECR-RS, DERS-16 and Rosenberg scales, results shown instantly on screen.",
  alternates: { canonical: "https://www.oopscupid.com/attachment-style-quiz" },
  openGraph: {
    title: "Free Attachment Style Test: No Email Required",
    description:
      "Anxious, avoidant, disorganised or secure, scored across five domains. Free, no sign-up, results on screen.",
    url: "https://www.oopscupid.com/attachment-style-quiz",
    type: "website",
  },
};

export default function MegaBatteryPage() {
  return (
    <main className="min-h-screen bg-[#F8FBFF] pb-24 font-sans">
      
      {/* HERO SECTION */}
      <section className="relative bg-[#00A6ED] pt-24 pb-48 px-6 md:px-10 lg:px-14 text-white text-center shadow-sm">
        <div className="max-w-4xl mx-auto">
          <span className="text-[#FFB400] font-bold uppercase tracking-widest text-sm mb-4 block drop-shadow-sm">
            Free · No sign-up · No email
          </span>
          <h1 className="text-[40px] md:text-[56px] font-bold mb-6 leading-tight tracking-tight drop-shadow-sm">
            Free Attachment Style Test
          </h1>
          <p className="text-[20px] md:text-[24px] font-medium mb-4 text-white/95 max-w-2xl mx-auto drop-shadow-sm">
            Find out whether you&rsquo;re anxious, avoidant, disorganised or secure,
            and how that changes between your partner, your parents and your work.
          </p>
          <p className="text-[16px] md:text-[18px] font-medium mb-10 text-white/80 max-w-2xl mx-auto">
            Most attachment quizzes ask twenty questions and give you one word. This one
            uses the ECR-RS, DERS-16 and Rosenberg scales, scores five domains separately,
            and shows your results on screen the moment you finish.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-x-6 gap-y-2 text-sm md:text-base font-semibold text-white">
            <span className="flex items-center gap-2">✓ Completely free</span>
            <span className="flex items-center gap-2">✓ No email needed</span>
            <span className="flex items-center gap-2">✓ 92 questions &middot; ~12 min</span>
            <span className="flex items-center gap-2">✓ Results on screen</span>
          </div>
          <p className="mt-6 text-[15px] md:text-base font-semibold text-white/90">
            Short on time?{" "}
            <Link href="/quick-attachment-style-quiz" className="underline underline-offset-2 font-bold text-white">
              Take the 10-question version →
            </Link>
          </p>
        </div>
      </section>

      {/* WIDE CONTAINER */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-8 -mt-32 relative z-10 mb-24">
        <QuizWidget quizName="attachment-style" />
      </section>

      {/* THE FOUR STYLES: what most people searching "what attachment style am i" want first */}
      <section className="max-w-4xl mx-auto px-6 md:px-10 mb-24">
        <h2 className="text-[32px] md:text-[42px] font-extrabold text-[#0D2C54] mb-4 text-center">The four attachment styles</h2>
        <p className="text-[#0D2C54]/80 text-[17px] leading-relaxed font-medium mb-8 text-center">
          Attachment style is the pattern you fall into when someone matters to you: how you handle closeness, distance and
          the fear of losing them. Adult attachment research describes four.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {ATTACHMENT_STYLES.map((s) => (
            <div key={s.name} className="bg-white rounded-2xl border border-[#00A6ED]/20 p-6 shadow-sm">
              <h3 className="text-xl font-extrabold text-[#0D2C54] mb-2">{s.name}</h3>
              <p className="text-[#0D2C54]/85 text-[15px] leading-relaxed font-medium">{s.text}</p>
            </div>
          ))}
        </div>
        <p className="text-[#0D2C54]/70 text-[14px] leading-relaxed font-medium mt-6 text-center">
          The styles come from attachment theory (John Bowlby and Mary Ainsworth) and adult attachment research (Hazan and
          Shaver; Bartholomew and Horowitz&rsquo;s four-category model). Most people sit somewhere on a spectrum, and a style
          can change over time. This test is for self-reflection, not a diagnosis.
        </p>
      </section>

      {/* THE 4 PILLARS EXPLAINED */}
      <section className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14">
        <div className="text-center mb-16">
          <h2 className="text-[32px] md:text-[42px] font-extrabold text-[#0D2C54] mb-6">
            What This Test Measures
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div className="bg-white rounded-2xl shadow-sm border border-[#00A6ED]/20 overflow-hidden flex flex-col hover:shadow-lg transition-all">
            <div className="bg-[#006ba6] text-white text-[13px] font-bold uppercase tracking-widest py-3 text-center">Phase 1: Attachment</div>
            <div className="p-8 flex justify-center items-center bg-[#0496ff]/5"><ShieldCheck className="w-20 h-20 text-[#0D2C54] stroke-[1.5]" /></div>
            <div className="p-6 text-center flex-grow"><p className="text-[#0D2C54] text-[15px] leading-relaxed font-medium">Uses the 9-item ECR-RS structure to map your exact levels of attachment anxiety and avoidance.</p></div>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-[#00A6ED]/20 overflow-hidden flex flex-col hover:shadow-lg transition-all">
            <div className="bg-[#d81159] text-white text-[13px] font-bold uppercase tracking-widest py-3 text-center">Phase 2: Self-Esteem</div>
            <div className="p-8 flex justify-center items-center bg-[#d81159]/5"><Target className="w-20 h-20 text-[#d81159] stroke-[1.5]" /></div>
            <div className="p-6 text-center flex-grow"><p className="text-[#0D2C54] text-[15px] leading-relaxed font-medium">Uses the 10-item Rosenberg scale to determine your baseline self-worth and boundaries.</p></div>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-[#00A6ED]/20 overflow-hidden flex flex-col hover:shadow-lg transition-all">
            <div className="bg-[#8f2d56] text-white text-[13px] font-bold uppercase tracking-widest py-3 text-center">Phase 3: Emotion</div>
            <div className="p-8 flex justify-center items-center bg-[#8f2d56]/5"><BrainCircuit className="w-20 h-20 text-[#8f2d56] stroke-[1.5]" /></div>
            <div className="p-6 text-center flex-grow"><p className="text-[#0D2C54] text-[15px] leading-relaxed font-medium">Uses the 16-item DERS scale to measure how dysregulated your nervous system gets during stress.</p></div>
          </div>
          <div className="bg-white rounded-2xl shadow-sm border border-[#00A6ED]/20 overflow-hidden flex flex-col hover:shadow-lg transition-all">
            <div className="bg-[#ffbc42] text-white text-[13px] font-bold uppercase tracking-widest py-3 text-center">Phase 4: Love Styles</div>
            <div className="p-8 flex justify-center items-center bg-[#ffbc42]/10"><Heart className="w-20 h-20 text-[#FFB400] stroke-[1.5]" /></div>
            <div className="p-6 text-center flex-grow"><p className="text-[#0D2C54] text-[15px] leading-relaxed font-medium">Maps your approach to romance using Hendrick's typologies (Eros, Ludus, Pragma, etc).</p></div>
          </div>
        </div>
      </section>
    <QuizSeoFooter slug="/attachment-style-quiz" />
    </main>
  );
}
