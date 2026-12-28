"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { MessagesSquare } from "lucide-react";
import { DECK_READ, deckPath, quizTopic, topics } from "@/lib/replies/catalogue";
import { deckEnabled, soloGuide } from "@/lib/replies/solo";
import { priceOf, PRICE } from "@/lib/pricing";
import { trackPaywallView } from "@/lib/track";
import CheckoutButton from "./CheckoutButton";
import PriceTag from "./PriceTag";

export const replyButton = "flex min-h-[54px] w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-2xl border-[2.5px] border-[#1A1033] bg-[#BF1469] px-2 py-2 text-base sm:text-lg font-black leading-tight text-white shadow-[3px_3px_0_#1A1033] active:translate-y-px disabled:opacity-70";

// Match the solo offer to the quiz. No answers go into the URL.
export default function ReplyOffer({ slug }: { slug: string }) {
  const topic = quizTopic[slug];
  const guide = soloGuide(slug);
  const sku = deckEnabled ? "reply-deck" : "guide";
  const price = deckEnabled ? "replyDeck" : "guide";
  const path = deckEnabled ? deckPath(topic) : `/guides/${guide?.slug}`;
  const [access, setAccess] = useState<"checking" | "owned" | "guest" | "failed">("checking");
  const card = useRef<HTMLElement>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/access", { cache: "no-store" })
      .then(async r => {
        if (!r.ok) throw new Error();
        const data = await r.json();
        const owned = deckEnabled ? data.reads?.includes(DECK_READ)
          : data.premiumReport || data.reads?.includes(path.slice(1));
        if (active) setAccess(owned ? "owned" : "guest");
      })
      .catch(() => { if (active) setAccess("failed"); });
    return () => { active = false; };
  }, [path]);

  useEffect(() => {
    if (access !== "guest" || !card.current || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      trackPaywallView(slug, sku, PRICE[price]);
      observer.disconnect();
    });
    observer.observe(card.current);
    return () => observer.disconnect();
  }, [access, slug, sku, price]);

  if (!topic || !guide) return null;
  const sample = topics[topic];
  const label = deckEnabled ? "The Reply Deck" : guide.title;
  return (
    <section ref={card} data-testid="reply-offer" aria-label={label}
      className="mb-4 rounded-[22px] border-[2.5px] border-[#1A1033] bg-white p-3 sm:p-5 text-left text-[#1A1033] shadow-[4px_4px_0_#1A1033] print:hidden">
      <h2 className="flex items-center gap-2 text-xs font-black uppercase tracking-wide text-[#981352]">
        <MessagesSquare size={17} aria-hidden /> {deckEnabled ? `The Reply Deck · ${sample.label}` : `Optional guide · ${guide.minutes} min read`}
      </h2>
      <p className="mt-1 text-[15px] sm:text-lg font-black leading-tight">{deckEnabled ? sample.scene : guide.title}</p>
      <p className="my-2 rounded-xl rounded-bl-none px-3 py-2 text-sm sm:text-base font-bold leading-tight" style={{ backgroundColor: deckEnabled ? sample.tint : guide.bg }}>
        {deckEnabled ? `“${sample.line}”` : guide.hook}
      </p>
      {access === "guest" ? (
        <CheckoutButton sku={sku} primaryOffer returnTo={path} compact className={replyButton}>
          {deckEnabled ? "Get 72 replies" : "Get the guide"} <PriceTag>{priceOf(price)}</PriceTag>
        </CheckoutButton>
      ) : (
        <Link prefetch={false} href={path} className={replyButton}>
          {access === "owned" ? (deckEnabled ? "Open my 72 replies" : "Read my guide") : (deckEnabled ? "See all 24 situations" : "Preview the guide")}
        </Link>
      )}
      <p className="mt-2 text-center text-xs font-bold leading-snug">
        {access === "owned" ? "Already yours" : (
          <>
            {deckEnabled && <>24 situations · 3 tones each<br /></>}
            {access === "guest" && <><Link prefetch={false} href={path} className="underline underline-offset-2">{deckEnabled ? "Try six free replies" : "Free preview"}</Link> · </>}
            One payment · 7-day refund
          </>
        )}
      </p>
    </section>
  );
}
