import type { Metadata } from "next";
import KnowTake from "@/components/knowme/KnowTake";

// Personal links with names and answers in them: nothing here for search,
// and kept under /survey so Analytics never loads on them. The preview a
// chat app shows is generic: no name or note goes into it.
export async function generateMetadata({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }): Promise<Metadata> {
  const k = (await searchParams).k;
  const gift = k === "gift";
  const title = gift ? "🎁 Someone made you a quiz | OopsCupid" : "How well do you know me? 👀 | OopsCupid";
  const description = gift
    ? "Unwrap it: ten guesses about them, and a note at the end."
    : "Ten guesses. Find out how well you really know them.";
  const image = `https://www.oopscupid.com/api/og?t=${encodeURIComponent(gift ? "Someone made you a quiz 🎁" : "How well do you know me? 👀")}&q=${encodeURIComponent(gift ? "Unwrap it and guess their answers" : "Ten guesses. Prove it")}`;
  return {
    title,
    description,
    robots: { index: false, follow: true },
    openGraph: { title, description, images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export default function Page() {
  return <KnowTake />;
}
