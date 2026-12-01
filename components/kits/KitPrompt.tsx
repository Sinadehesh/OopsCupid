"use client";

import { useEffect, useState } from "react";

/** A writing space inside a kit. Saved in this browser only; nothing is sent anywhere. */
export default function KitPrompt({ storageKey, prompt, hint }: { storageKey: string; prompt: string; hint?: string }) {
  const [text, setText] = useState("");
  useEffect(() => {
    try {
      // Restoring from localStorage has to wait for mount: the server renders it empty.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setText(localStorage.getItem(storageKey) ?? "");
    } catch {
      /* private mode */
    }
  }, [storageKey]);
  return (
    <label className="block mb-6">
      <span className="block font-black text-[#1A1033] leading-snug mb-1">{prompt}</span>
      {hint && <span className="block text-sm text-slate-500 font-medium mb-2">{hint}</span>}
      <textarea
        data-oc-skip
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          try {
            localStorage.setItem(storageKey, e.target.value);
          } catch {
            /* private mode */
          }
        }}
        rows={4}
        className="w-full rounded-2xl border-2 border-[#1A1033]/20 bg-white p-3 text-[16px] font-medium text-slate-800 focus:border-[#1A1033] outline-none"
        placeholder="Write here. It stays on this phone."
      />
    </label>
  );
}
