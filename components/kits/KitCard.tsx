"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FIRST_DATE_KIT_META } from "@/lib/kits/meta";
import { STRIPE_PRODUCTS } from "@/lib/stripe/products";
import CheckoutButton from "@/components/offers/CheckoutButton";
import { stickerStatic, display } from "@/lib/ui/sticker";

/**
 * Under the attraction report: a link to the First Date Field Kit for
 * someone who bought it (often as the checkout add-on), or the €7 offer.
 */
export default function KitCard() {
  const [owned, setOwned] = useState<boolean | null>(null);
  useEffect(() => {
    fetch("/api/access", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setOwned(Array.isArray(d?.reads) && d.reads.includes(`kits/${FIRST_DATE_KIT_META.slug}`)))
      .catch(() => setOwned(false));
  }, []);
  if (owned === null) return null;
  return (
    <section className={`max-w-2xl mx-auto my-12 rounded-[26px] bg-[#FFD1E8] text-[#1A1033] p-6 md:p-8 ${stickerStatic}`}>
      <p className="text-[11px] font-black uppercase tracking-[0.18em] opacity-60 mb-1">{owned ? "Yours" : "Before your next date"}</p>
      <h2 className="text-3xl leading-tight mb-3" style={display}>{FIRST_DATE_KIT_META.title}</h2>
      <p className="text-[16px] font-semibold leading-snug mb-5">{FIRST_DATE_KIT_META.pitch}</p>
      {owned ? (
        <Link href={`/kits/${FIRST_DATE_KIT_META.slug}`} className="inline-flex items-center justify-center w-full bg-[#1A1033] text-white font-extrabold text-lg py-4 rounded-2xl">
          Open my kit →
        </Link>
      ) : (
        <CheckoutButton
          sku="first-date-kit"
          returnTo={`/kits/${FIRST_DATE_KIT_META.slug}`}
          className="w-full inline-flex items-center justify-center gap-2 bg-[#FF4FA3] text-white font-extrabold text-lg py-4 rounded-2xl disabled:opacity-70"
        >
          Get the kit · {STRIPE_PRODUCTS["first-date-kit"].displayPrice}
        </CheckoutButton>
      )}
      {!owned && <p className="text-xs font-bold opacity-60 mt-3 text-center">One payment · instant access · 7-day money-back guarantee</p>}
    </section>
  );
}
