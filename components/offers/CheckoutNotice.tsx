"use client";

import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

/**
 * Someone who backs out of Stripe Checkout lands where they started, with
 * ?checkout=cancelled added by /api/checkout. Without a word from us, that
 * moment reads as "did it charge me?". This says plainly that it didn't,
 * then tidies the address bar so a refresh or a shared link doesn't repeat it.
 */
export default function CheckoutNotice() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.get("checkout") !== "cancelled") return;
      url.searchParams.delete("checkout");
      window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
      // Shown on the next tick (after hydration), hidden again after 9 seconds.
      const open = window.setTimeout(() => setShow(true), 0);
      const close = window.setTimeout(() => setShow(false), 9000);
      return () => {
        window.clearTimeout(open);
        window.clearTimeout(close);
      };
    } catch {
      // Nothing to show.
    }
  }, []);

  if (!show) return null;
  return (
    <div role="status" className="fixed inset-x-0 top-3 z-[70] flex justify-center px-4 pointer-events-none">
      <div className="pointer-events-auto max-w-md w-full flex items-start gap-3 rounded-2xl bg-[#3A556C] text-white shadow-xl px-5 py-4">
        <div className="flex-1">
          <p className="font-extrabold leading-snug">Checkout closed. Nothing was charged.</p>
          <p className="text-sm text-white/80 font-medium mt-0.5">Everything is where you left it. Take your time.</p>
        </div>
        <button onClick={() => setShow(false)} aria-label="Close" className="shrink-0 p-1 -m-1 rounded-lg hover:bg-white/10">
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
