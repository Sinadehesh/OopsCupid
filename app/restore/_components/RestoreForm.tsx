"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, KeyRound, Loader2 } from "lucide-react";

type Item = { name: string; href: string; programme?: string };

/**
 * Gets a purchase back on this device. The buyer types the email they paid
 * with and the card's last 4 digits (both are on the Stripe receipt); the
 * server checks them against Stripe and sets the access cookie again.
 */
export default function RestoreForm() {
  const [email, setEmail] = useState("");
  const [proof, setProof] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [items, setItems] = useState<Item[] | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout/restore", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, proof }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.ok) {
        setItems(data.items as Item[]);
        try {
          localStorage.setItem("oc_unlocked", "1");
        } catch {}
      } else {
        setError(data?.error ?? "Something went wrong. Please try again.");
      }
    } catch {
      setError("We couldn't reach the server. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  };

  if (items) {
    return (
      <div className="max-w-md mx-auto bg-white rounded-3xl border border-[#3A556C]/10 shadow-[0_10px_40px_rgba(58,85,108,0.10)] p-8 md:p-10 text-center">
        <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-9 h-9 text-emerald-600" />
        </div>
        <h1 className="text-2xl md:text-3xl font-bold text-[#3A556C] mb-3">You&apos;re back in.</h1>
        <p className="text-[#5E7183] font-medium leading-relaxed mb-7">
          {items.length === 1 ? "Your purchase is" : `All ${items.length} of your purchases are`} open on this device again.
        </p>
        <div className="space-y-3 text-left">
          {items.map((it, i) => (
            <div key={i} className="rounded-2xl border border-[#3A556C]/15 p-4">
              <p className="font-extrabold text-[#3A556C] mb-2">{it.name}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                <Link href={it.href} className="inline-flex items-center gap-1.5 font-bold text-[#E07850] hover:text-[#EC8A66]">
                  Open it <ArrowRight className="w-4 h-4" />
                </Link>
                {it.programme && (
                  <Link href={it.programme} className="inline-flex items-center gap-1.5 font-bold text-[#3A556C] hover:underline">
                    Open the programme <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs font-medium text-[#8B93A1] mt-6">
          Reports are built from your answers, which stay on the device you took the quiz on. If a report asks you to
          take the quiz, take it here and it opens straight away: nothing more to pay.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-white rounded-3xl border border-[#3A556C]/10 shadow-[0_10px_40px_rgba(58,85,108,0.10)] p-8 md:p-10">
      <div className="w-14 h-14 rounded-2xl bg-[#F7F4ED] flex items-center justify-center mb-6">
        <KeyRound className="w-7 h-7 text-[#E07850]" />
      </div>
      <h1 className="text-2xl md:text-3xl font-bold text-[#3A556C] mb-3">Get your purchase back</h1>
      <p className="text-[#5E7183] font-medium leading-relaxed mb-7">
        Paid on another phone, in the Instagram or TikTok browser, or cleared your cookies? Enter the email you paid
        with, plus the receipt number from your Stripe receipt email (or the last 4 digits of the card you paid with).
      </p>
      <form onSubmit={submit} className="space-y-5" noValidate>
        <div>
          <label htmlFor="restore-email" className="block text-sm font-extrabold text-[#3A556C] mb-1.5">
            Email you paid with
          </label>
          <input
            id="restore-email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border-2 border-[#3A556C]/15 focus:border-[#EC8A66] outline-none px-4 py-3 text-base font-medium text-[#3A556C]"
          />
        </div>
        <div>
          <label htmlFor="restore-proof" className="block text-sm font-extrabold text-[#3A556C] mb-1.5">
            Receipt number, or the card&apos;s last 4 digits
          </label>
          <input
            id="restore-proof"
            inputMode="numeric"
            autoComplete="off"
            placeholder="e.g. 1234-5678"
            maxLength={40}
            required
            value={proof}
            onChange={(e) => setProof(e.target.value.replace(/[^\d\s#-]/g, ""))}
            className="w-full rounded-xl border-2 border-[#3A556C]/15 focus:border-[#EC8A66] outline-none px-4 py-3 text-base font-medium tracking-wider text-[#3A556C]"
          />
        </div>
        {error && (
          <p role="alert" className="text-sm font-bold text-rose-600">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={busy || !email || proof.replace(/\D/g, "").length < 4}
          className="w-full inline-flex items-center justify-center gap-2 bg-[#EC8A66] hover:bg-[#E07850] text-white font-extrabold text-lg py-4 rounded-2xl transition-colors disabled:opacity-60"
        >
          {busy ? <Loader2 className="w-5 h-5 animate-spin" /> : null}
          {busy ? "Checking with Stripe…" : "Restore my purchase"}
        </button>
      </form>
      <p className="text-xs font-medium text-[#8B93A1] mt-6 leading-relaxed">
        No receipt, or still stuck? Write to us (the address is on our{" "}
        <Link href="/privacy" className="underline underline-offset-2">privacy page</Link>) with the email you paid
        with, and we&apos;ll unlock it for you by hand.
      </p>
    </div>
  );
}
