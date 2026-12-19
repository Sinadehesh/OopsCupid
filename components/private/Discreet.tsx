"use client";

import { useState } from "react";
import { forgetOnDevice } from "@/lib/private/score";
import type { PrivateSafety, PrivateTest } from "@/lib/private/types";
import { linkQuiet, serif } from "./style";

/** The line under the start button of a discreet check. */
export const DISCREET_LINE =
  "For more privacy, use a private browsing window on a device only you use. Quick exit, at the top, leaves at once.";

/**
 * Free safety information, shown above everything else when the answers
 * point to fear or control (lib/private/score.ts safetyShows). Never behind
 * the paywall.
 */
export function SafetyCard({ safety }: { safety: PrivateSafety }) {
  return (
    <section aria-label={safety.title} className="rounded-lg border-2 border-[#A04A3B] bg-white p-5 md:p-6">
      <h3 style={serif} className="text-[24px] leading-tight text-[#1B2233]">
        {safety.title}
      </h3>
      <p className="text-[16px] text-[#2A3142] leading-relaxed mt-3">{safety.text}</p>
      <ul className="mt-4 space-y-2.5">
        {safety.lines.map((l) => (
          <li key={l.label} className="text-[16px] text-[#1B2233] leading-snug">
            <span className="font-semibold">{l.label}: </span>
            {l.href ? (
              <a href={l.href} rel="noopener noreferrer" className={linkQuiet}>
                {l.detail}
              </a>
            ) : (
              l.detail
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Clears the check, and the kit's worksheets, from this browser. */
export function ForgetButton({ test, onDone }: { test: PrivateTest; onDone?: () => void }) {
  const [done, setDone] = useState(false);
  if (done) return <span role="status">Cleared from this device.</span>;
  return (
    <button
      type="button"
      className={linkQuiet}
      onClick={() => {
        if (!window.confirm("Clear your answers, and any worksheets for this kit, from this device? This can't be undone.")) return;
        forgetOnDevice(test);
        setDone(true);
        onDone?.();
      }}
    >
      Clear my answers from this device
    </button>
  );
}
