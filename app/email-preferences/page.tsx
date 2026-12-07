import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Email preferences",
  robots: { index: false, follow: false },
};

const MESSAGES: Record<string, { title: string; line: string }> = {
  confirmed: { title: "You're in 💌", line: "Thanks for confirming. You'll get new quizzes and the occasional offer, at most once a week. Every email has an unsubscribe link." },
  unsubscribed: { title: "You're unsubscribed", line: "You won't get any more emails from us. If you ask for a quiz result again, we'll send just that one email." },
  invalid: { title: "That link didn't work", line: "It may have been copied only partly. Try tapping it again from the email." },
  error: { title: "Something went wrong", line: "Please try the link again in a minute." },
};

export default async function EmailPreferences({ searchParams }: { searchParams: Promise<{ done?: string }> }) {
  const { done } = await searchParams;
  const m = MESSAGES[done ?? ""] ?? MESSAGES.invalid;
  return (
    <main className="min-h-[60vh] bg-[#FFF4FA] px-4 py-16">
      <div className="mx-auto max-w-md rounded-[22px] border-[2.5px] border-[#1A1033] bg-white p-6 text-center shadow-[4px_4px_0_#1A1033]">
        <h1 className="mb-3 text-[28px] font-black text-[#1A1033]">{m.title}</h1>
        <p className="mb-6 text-[16px] font-semibold text-[#1A1033]/75">{m.line}</p>
        <Link href="/" className="inline-block rounded-full border-[2.5px] border-[#1A1033] bg-[#FF4FA3] px-6 py-3 font-black text-white">
          Back to OopsCupid
        </Link>
      </div>
    </main>
  );
}
