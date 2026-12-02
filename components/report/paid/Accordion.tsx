"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

/** Tap a heading to open its paragraph. The text comes from the server-rendered report. */
export default function Accordion({ items }: { items: { label: string; full?: string; body: string }[] }) {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <div className="space-y-4">
      {items.map((item, i) => (
        <div key={item.label} className="border border-slate-200 rounded-2xl overflow-hidden">
          <button
            type="button"
            className="w-full text-left px-6 py-5 flex items-center justify-between hover:bg-slate-50 transition-colors"
            onClick={() => setOpen(open === i ? null : i)}
          >
            <div>
              <span className="font-black text-slate-800 mr-2">{item.label}</span>
              {item.full ? <span className="text-slate-400 text-sm">{item.full}</span> : null}
            </div>
            <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-200 shrink-0 ${open === i ? "rotate-180" : ""}`} />
          </button>
          {open === i && <div className="px-6 pb-5 text-slate-600 text-sm leading-relaxed bg-slate-50">{item.body}</div>}
        </div>
      ))}
    </div>
  );
}
