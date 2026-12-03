import React from "react";
import { LifeBuoy } from "lucide-react";

/**
 * Shown, free, whenever a quiz answer touches her safety. Never behind a
 * paywall. Numbers checked Dec 2026: US National Domestic Violence Hotline,
 * UK National Domestic Abuse Helpline (Refuge).
 */
export default function SafetyNote({ intro, className = "" }: { intro: string; className?: string }) {
  return (
    <section className={`rounded-3xl border-2 border-amber-300 bg-amber-50 p-6 md:p-8 text-left ${className}`}>
      <p className="font-black text-amber-900 text-lg mb-2 flex items-center gap-2">
        <LifeBuoy className="w-5 h-5 shrink-0" /> Your safety comes first
      </p>
      <p className="text-amber-900/90 font-medium leading-relaxed mb-4">{intro}</p>
      <ul className="space-y-2 text-amber-950 font-bold">
        <li>🇺🇸 National Domestic Violence Hotline: call 1-800-799-7233 or text START to 88788 (free, confidential, 24/7)</li>
        <li>🇬🇧 National Domestic Abuse Helpline: 0808 2000 247 (free, 24/7)</li>
        <li>🚨 If you are in danger right now, call your emergency number (911 in the US, 999 in the UK, 112 in the EU).</li>
      </ul>
      <p className="text-sm text-amber-900/70 font-medium mt-4">
        If he checks your phone or browser, use a private window, or a friend&apos;s phone, to look these up.
      </p>
    </section>
  );
}
