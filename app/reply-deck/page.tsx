import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { deckEnabled } from "@/lib/replies/solo";
import { cookies } from "next/headers";
import { ACCESS_COOKIE, readAccessToken } from "@/lib/stripe/access";
import { DECK_READ, isTopic } from "@/lib/replies/catalogue";
import { deck } from "@/lib/replies/deck";
import Reader from "./Reader";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "The Reply Deck | 72 texts for awkward moments",
  description: "What to text a crush, friend or ex. Try six replies free and choose from warm, cheeky and direct versions of each situation in the full deck.",
  alternates: { canonical: "https://www.oopscupid.com/reply-deck" },
};

export default async function ReplyDeckPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  if (!deckEnabled) notFound();
  const { topic } = await searchParams;
  const access = readAccessToken((await cookies()).get(ACCESS_COOKIE)?.value);
  const own = access?.reads?.includes(DECK_READ);
  if (!deck) return (
    <main className="mx-auto max-w-xl px-5 py-12 text-[#1A1033]">
      <h1 className="text-3xl font-black">The Reply Deck is temporarily unavailable</h1>
      <p className="mt-4">Please try again later. If you already own it, your purchase still counts.</p>
    </main>
  );
  // Only authenticated owners get the full text in the server component payload.
  return <Reader initial={isTopic(topic) ? topic : "friends"} deck={own ? deck : null} />;
}
