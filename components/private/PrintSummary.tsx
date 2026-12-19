"use client";

import { useEffect, useState } from "react";
import { storageKey } from "@/lib/private/score";
import { readSheet, WS_EVENT } from "./Worksheet";
import { btnPrimary, eyebrow, serif } from "./style";

export interface SummarySheet {
  id: string;
  title: string;
  fields: { id: string; label: string }[];
}

/**
 * The kit's one-page summary: every `summary` worksheet, filled in, plus her
 * own words from the check. Reads this device only; prints on its own.
 */
export default function PrintSummary({ kit, testSlug, title, sheets }: { kit: string; testSlug: string; title: string; sheets: SummarySheet[] }) {
  const [values, setValues] = useState<Record<string, Record<string, string>>>({});
  const [words, setWords] = useState("");

  useEffect(() => {
    const read = () => {
      const v: Record<string, Record<string, string>> = {};
      for (const s of sheets) v[s.id] = readSheet(kit, s.id).a ?? {};
      setValues(v);
      try {
        const raw = localStorage.getItem(storageKey(testSlug));
        const w = raw ? JSON.parse(raw)?.words : "";
        setWords(typeof w === "string" ? w.slice(0, 280) : "");
      } catch {
        setWords("");
      }
    };
    read();
    window.addEventListener(WS_EVENT, read);
    window.addEventListener("storage", read);
    return () => {
      window.removeEventListener(WS_EVENT, read);
      window.removeEventListener("storage", read);
    };
  }, [kit, testSlug, sheets]);

  const printSummary = () => {
    const done = () => {
      document.body.classList.remove("pv-print-summary");
      window.removeEventListener("afterprint", done);
    };
    document.body.classList.add("pv-print-summary");
    window.addEventListener("afterprint", done);
    window.print();
  };

  return (
    <div id="pv-summary" className="rounded-lg border-2 border-[#1B2233] bg-white p-6 md:p-8">
      <p className={eyebrow}>One page</p>
      <h3 style={serif} className="text-[28px] leading-tight text-[#1B2233] mt-2">
        {title}
      </h3>
      {words && (
        <blockquote className="mt-5 border-l-2 border-[#9C7A3C] pl-4 text-[17px] italic text-[#1B2233] leading-relaxed">
          &ldquo;{words}&rdquo;
        </blockquote>
      )}
      {sheets.map((s) => (
        <div key={s.id} className="mt-7">
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#5B6272]">{s.title}</p>
          <dl className="mt-3 space-y-3">
            {s.fields.map((f) => (
              <div key={f.id}>
                <dt className="text-[14px] text-[#5B6272] leading-snug">{f.label}</dt>
                <dd className="text-[16px] text-[#1B2233] whitespace-pre-wrap mt-0.5">
                  {values[s.id]?.[f.id] || <span className="text-[#A5A9B4]">Not filled in yet</span>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
      <p className="text-[13px] text-[#5B6272] mt-7 print:hidden">It fills in from the worksheets above, on this device only.</p>
      <div className="mt-4 print:hidden">
        <button type="button" onClick={printSummary} className={btnPrimary}>
          Print this page or save it as a PDF
        </button>
      </div>
    </div>
  );
}
