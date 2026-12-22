"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import CheckoutButton from "@/components/offers/CheckoutButton";
import PriceTag from "@/components/offers/PriceTag";
import CoverCanvas from "./CoverCanvas";
import { MANUAL_LINES, manualCredit, manualModel, manualPath, type ManualSlug } from "@/lib/manual/catalogue";
import { NAME_MAX, cleanManualName, fallbackName, fillAll } from "@/lib/manual/fill";
import { loadDraft, saveDraft } from "@/lib/manual/store";
import type { ManualPreview } from "@/lib/manual/types";
import { PRICE, priceOf } from "@/lib/pricing";
import { countStep } from "@/lib/funnelCount";
import { trackPaywallView } from "@/lib/track";
import { display, stickerStatic } from "@/lib/ui/sticker";

/**
 * THE OWNER'S MANUAL on a comedy result (Dec 22, 2026, docs/growth/PANEL.md):
 * the free verdict first, then this. One field (the name), the cover changes
 * as she types, one button. The photo and the note come after paying.
 *
 * `preview` holds a few real lines from the paid manual, chosen on the server;
 * the rest is only sent by /api/manual to someone who bought it.
 */
export default function ManualOffer({
  slug,
  type,
  letters,
  preview,
  owned,
  className = "",
}: {
  slug: ManualSlug;
  /** The quiz's result id. */
  type: string;
  /** Her answers, one letter per question (lib/manual/report.ts). */
  letters: string;
  preview: ManualPreview;
  /** Already bought for this quiz? Left out, the card asks /api/access itself. */
  owned?: boolean;
  className?: string;
}) {
  const line = MANUAL_LINES[slug];
  const model = manualModel(slug, type)!;
  const self = line.about === "self";
  const he = line.who;
  const his = he === "he" ? "his" : "her";
  const [name, setName] = useState("");
  const [checked, setChecked] = useState(false);
  const has = owned ?? checked;
  const card = useRef<HTMLElement>(null);
  const cta = useRef<HTMLDivElement>(null);
  const named = useRef(false);

  useEffect(() => {
    // The name typed last time, read after mount: the server renders the card without it.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setName(loadDraft(slug).name ?? "");
    // Her answers are kept on this device from now on, so the manual's own page
    // (a reload, or the button in her result email) can still quote them.
    if (letters) saveDraft(slug, { type, letters });
  }, [slug, type, letters]);

  useEffect(() => {
    if (owned !== undefined) return;
    let off = false;
    fetch("/api/access", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!off && Array.isArray(d?.reads) && d.reads.includes(`${slug}:manual`)) setChecked(true);
      })
      .catch(() => {});
    return () => {
      off = true;
    };
  }, [owned, slug]);

  // Counted when it is really on screen: the card on its first pixel, the button at half.
  useEffect(() => {
    if (has || !card.current || !cta.current || typeof IntersectionObserver === "undefined") return;
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      trackPaywallView(slug, type, PRICE.ownersManual);
      seen.disconnect();
    });
    const reached = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        countStep("paywall_cta_seen", slug);
        reached.disconnect();
      },
      { threshold: 0.5 }
    );
    seen.observe(card.current);
    reached.observe(cta.current);
    return () => {
      seen.disconnect();
      reached.disconnect();
    };
  }, [has, slug, type]);

  const typed = cleanManualName(name).trim();
  const shown = typed || fallbackName(he);
  const look = fillAll(preview, name, he);
  const whose = typed ? `${typed}’s` : self ? "my" : his;
  const saysHead = `When ${he} says`;

  const onName = (raw: string) => {
    setName(cleanManualName(raw));
    if (!named.current && cleanManualName(raw).trim()) {
      named.current = true;
      // Only that a name was typed, never the name.
      countStep("manual_named", slug);
    }
  };
  const keep = () => saveDraft(slug, { type, letters, name: typed });

  return (
    <section
      ref={card}
      aria-labelledby="manual-offer"
      data-testid="manual-offer"
      className={`rounded-[28px] bg-white p-5 md:p-7 text-[#1A1033] print:hidden ${stickerStatic} ${className}`}
    >
      <p className="text-[12px] font-black uppercase tracking-[0.14em]">📖 The Owner&apos;s Manual</p>
      <h2 id="manual-offer" className="mt-2 text-[29px] md:text-[36px] leading-[1.05]" style={display}>
        {has ? `${typed ? `${typed}’s` : self ? "Your" : he === "he" ? "His" : "Her"} manual is waiting.` : model.headline}
      </h2>
      <p className="mt-3 text-[16px] font-semibold leading-snug">{has ? "It's yours already, for every result of this quiz." : model.sub}</p>

      <div className="mx-auto mt-5 w-[62%] max-w-[250px] -rotate-2 overflow-hidden rounded-md border-[2.5px] border-[#1A1033] shadow-[6px_6px_0_#1A1033]">
        <CoverCanvas data={{ name: shown, model, tagline: look.tagline, credit: manualCredit(slug, type) }} />
      </div>

      {has ? (
        <Link
          href={manualPath(slug, type)}
          onClick={keep}
          className="mt-7 flex min-h-[56px] w-full items-center justify-center rounded-2xl border-[2.5px] border-[#1A1033] bg-[#FF4FA3] px-4 text-[20px] font-black text-white shadow-[4px_4px_0_#1A1033]"
        >
          Open the manual
        </Link>
      ) : (
        <>
          <label className="mt-7 block text-[15px] font-black" htmlFor="manual-name">
            {self ? "Your first name" : he === "he" ? "His first name" : "Her first name"}
          </label>
          <input
            id="manual-name"
            value={name}
            onChange={(e) => onName(e.target.value)}
            maxLength={NAME_MAX}
            autoComplete="off"
            autoCapitalize="words"
            enterKeyHint="done"
            onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
            placeholder={self ? "Mia" : he === "he" ? "Josh" : "Mia"}
            className="mt-1.5 h-14 w-full rounded-2xl border-[2.5px] border-[#1A1033] bg-[#FFF4FA] px-4 text-[20px] font-black outline-none placeholder:text-[#1A1033]/35 focus:bg-white focus:ring-4 focus:ring-[#FF4FA3]/35"
          />
          <p className="mt-1.5 text-[13px] font-semibold text-[#1A1033]/70">It goes on the cover. It stays on your device; we never see it.</p>

          <div ref={cta} className="mt-4">
            <CheckoutButton
              sku="owners-manual"
              // Her answers stay in the draft on this device: this address goes to Stripe.
              returnTo={manualPath(slug, type)}
              beforeCheckout={keep}
              compact
              className="flex min-h-[58px] w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-2xl border-[2.5px] border-[#1A1033] bg-[#FF4FA3] px-4 py-3 text-[20px] font-black leading-tight text-white shadow-[4px_4px_0_#1A1033] transition-all active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#1A1033] disabled:opacity-70"
            >
              Make {whose} manual <PriceTag>{priceOf("ownersManual")}</PriceTag>
            </CheckoutButton>
          </div>
          <p className="mt-3 text-center text-[13px] font-semibold leading-snug text-[#1A1033]/75">
            It opens straight after you pay, ready to print or send as a PDF. Not funny? Email us within 7 days and get your money back.
          </p>
        </>
      )}

      {!has && (
        <div className="mt-6 border-t-[2.5px] border-dashed border-[#1A1033]/25 pt-5">
          <h3 className="text-[19px] leading-tight" style={display}>A look inside</h3>
          <dl className="mt-3 overflow-hidden rounded-2xl border-[2.5px] border-[#1A1033]">
            {look.lights.map((l, i) => (
              <div key={l.says} className="px-4 py-3" style={{ background: i % 2 ? "#fff" : `${model.tint}55` }}>
                <dt className="text-[15px] font-black leading-snug">
                  <span className="font-bold text-[#1A1033]/65">{saysHead}</span> “{l.says}”
                </dt>
                <dd className="mt-0.5 text-[15px] font-semibold leading-snug">{l.means}</dd>
              </div>
            ))}
            {look.specs.map((s, i) => (
              <div key={s.k} className="px-4 py-3" style={{ background: (i + look.lights.length) % 2 ? "#fff" : `${model.tint}55` }}>
                <dt className="text-[15px] font-black leading-snug">{s.k}</dt>
                <dd className="text-[15px] font-semibold leading-snug">{s.v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-3 rounded-2xl border-[2.5px] border-dashed border-[#1A1033] bg-[#FFF3C4] px-4 py-3">
            <p className="text-[11px] font-black uppercase tracking-[0.14em] text-[#1A1033]/65">✂️ Voucher, one of eight</p>
            <p className="mt-0.5 text-[17px] font-black leading-snug">{look.voucher.title}</p>
            <p className="text-[15px] font-semibold leading-snug">{look.voucher.text}</p>
          </div>
          <p className="mt-4 text-[15px] font-semibold leading-relaxed">
            <b className="font-black">Also in there:</b> a labelled Fig. 1 with room for {self ? "your" : his} photo, {line.kind === "type" ? "your ten" : "your twelve"} answers written up as a report, a quick start,
            troubleshooting, a care schedule, a warranty to sign and a page for your own note.
          </p>
        </div>
      )}
    </section>
  );
}
