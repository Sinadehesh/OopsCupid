"use client";

import { useEffect } from "react";

/** Where Quick exit goes: a neutral page that says nothing about this site. */
const NEUTRAL_PAGE = "https://www.google.com/";

function leave() {
  // replace(), not a link: pressing Back afterwards skips this page.
  window.location.replace(NEUTRAL_PAGE);
}

/**
 * Quick exit for the discreet pages (lib/private/discreet.ts), after the
 * GOV.UK "Exit this page" pattern: one tap, or the Shift key tapped on its
 * own three times, swaps this page for a neutral one. Shift held for a
 * capital letter doesn't count, so typing never triggers it.
 */
export default function QuickExit() {
  useEffect(() => {
    let bare = false;
    let taps: number[] = [];
    const down = (e: KeyboardEvent) => {
      bare = e.key === "Shift" && !e.repeat ? true : e.key === "Shift" ? bare : false;
    };
    const up = (e: KeyboardEvent) => {
      if (e.key !== "Shift" || !bare) return;
      bare = false;
      const now = Date.now();
      taps = [...taps.filter((t) => now - t < 2000), now];
      if (taps.length >= 3) leave();
    };
    window.addEventListener("keydown", down);
    window.addEventListener("keyup", up);
    return () => {
      window.removeEventListener("keydown", down);
      window.removeEventListener("keyup", up);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={leave}
      className="rounded-md bg-[#1B2233] px-4 py-2 text-[14px] font-semibold text-[#FBF9F4] transition-colors hover:bg-[#2A3349] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7A3C]"
    >
      Quick exit
      <span className="sr-only">: leave this page at once. You can also tap the Shift key three times.</span>
    </button>
  );
}
