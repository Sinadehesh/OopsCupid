"use client";

import { useEffect, useState } from "react";

/** Fired after a worksheet saves, so the one-page summary on the same page refreshes. */
export const WS_EVENT = "oc-private-ws";
export const wsKey = (kit: string, id: string) => `oc_private_ws:${kit}:${id}`;

/** "a" is the person filling it in; "b" their partner, on worksheets each of them fills. */
type Saved = { a?: Record<string, string>; b?: Record<string, string> };

export function readSheet(kit: string, id: string): Saved {
  try {
    const raw = localStorage.getItem(wsKey(kit, id));
    const v = raw ? JSON.parse(raw) : {};
    return v && typeof v === "object" ? (v as Saved) : {};
  } catch {
    return {};
  }
}

/**
 * A kit worksheet. Saves on this device as she types (never sent anywhere);
 * prints as plain lines. `each`: two tabs, one per partner.
 */
export default function Worksheet({
  kit,
  id,
  title,
  each,
  fields,
}: {
  kit: string;
  id: string;
  title: string;
  each?: boolean;
  fields: { id: string; label: string; rows?: number }[];
}) {
  const [who, setWho] = useState<"a" | "b">("a");
  const [data, setData] = useState<Saved>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    // Saved answers live in browser storage, readable only after hydration.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setData(readSheet(kit, id));
  }, [kit, id]);

  const update = (field: string, value: string) => {
    const next: Saved = { ...data, [who]: { ...(data[who] ?? {}), [field]: value.slice(0, 2000) } };
    setData(next);
    try {
      localStorage.setItem(wsKey(kit, id), JSON.stringify(next));
      window.dispatchEvent(new Event(WS_EVENT));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  };

  return (
    <div className="rounded-lg border border-[#D9D3C7] bg-white p-5 md:p-6 break-inside-avoid">
      <p className="font-semibold text-[17px] text-[#1B2233]">{title}</p>
      {each && (
        <div className="mt-3 inline-flex rounded-md border border-[#D9D3C7] p-0.5 print:hidden" role="tablist" aria-label="Whose answers">
          {(["a", "b"] as const).map((w) => (
            <button
              key={w}
              type="button"
              role="tab"
              aria-selected={who === w}
              onClick={() => setWho(w)}
              className={`px-4 py-1.5 text-[14px] rounded transition-colors ${who === w ? "bg-[#1B2233] text-[#FBF9F4]" : "text-[#1B2233]"}`}
            >
              {w === "a" ? "Me" : "My partner"}
            </button>
          ))}
        </div>
      )}
      <div className="mt-4 space-y-4">
        {fields.map((f) => (
          <label key={f.id} className="block">
            <span className="block text-[15px] text-[#3A4152] leading-snug mb-1.5">{f.label}</span>
            <textarea
              rows={f.rows ?? 2}
              value={data[who]?.[f.id] ?? ""}
              onChange={(e) => update(f.id, e.target.value)}
              className="w-full rounded-md border border-[#D9D3C7] bg-[#FBF9F4] p-3 text-[16px] text-[#1B2233] leading-relaxed focus:border-[#1B2233] focus:outline-none print:hidden"
            />
            <span className="hidden print:block whitespace-pre-wrap border-b border-[#D9D3C7] min-h-[2.5em] text-[14px]">
              {data[who]?.[f.id] ?? ""}
            </span>
          </label>
        ))}
      </div>
      <p className="text-[12px] text-[#5B6272] mt-3 print:hidden">
        {each ? "Each of you fills in your own: take turns on this device, or print the page. " : ""}
        {saved ? "Saved on this device." : "Saves on this device as you type."}
      </p>
    </div>
  );
}
