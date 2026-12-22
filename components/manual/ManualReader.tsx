"use client";

import React from "react";
import type { BookData } from "@/lib/manual/draw";
import { CANDY, display, stickerStatic } from "@/lib/ui/sticker";

/**
 * The whole manual as ordinary text, under the PDF maker: readable on a phone
 * without zooming, and by a screen reader (the PDF's pages are pictures).
 */
export default function ManualReader({ data }: { data: BookData }) {
  const m = data.manual;
  const tint = data.model.tint;
  const answered = Boolean(data.report.rows[0]?.answer);
  return (
    <article className="mt-10" aria-label={`The Owner's Manual: ${data.name}`}>
      <h2 className="text-[28px] leading-tight" style={display}>Read it here first</h2>

      <Part n={1} title="Welcome" tint={tint}>
        <p>{m.intro[0]}</p>
        <p className="mt-3">{m.intro[1]}</p>
        <Rows label={`Fig. 1: ${data.name}`} rows={m.parts.map((p) => [p.part, p.text])} tint={tint} />
        <Rows label="Specifications" rows={m.specs.map((s) => [s.k, s.v])} tint={tint} />
      </Part>

      <Part n={2} title="Quick start" tint={tint}>
        <ol className="space-y-3">
          {m.start.map((s, i) => (
            <li key={s} className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[2.5px] border-[#1A1033] text-[15px] font-black" style={{ background: tint }}>{i + 1}</span>
              <span className="pt-0.5">{s}</span>
            </li>
          ))}
        </ol>
        <Rows label="Settings" rows={m.modes.map((x) => [x.name, x.text])} tint={tint} />
      </Part>

      {answered && (
        <Part n={3} title={data.report.title} tint={tint}>
          <p>{data.report.note}</p>
          <Rows label="" rows={data.report.rows.map((r) => [r.topic, r.answer])} tint={tint} />
          <p className="mt-4 text-[15px] font-bold">Ingredients: {data.report.mix.map((x) => `${x.pct}% ${x.label}`).join(", ")}.</p>
        </Part>
      )}

      <Part n={4} title="Warning lights" tint={tint}>
        <Rows label="" rows={m.lights.map((l) => [l.says.startsWith("(") ? l.says : `“${l.says}”`, l.means])} tint={tint} />
        <Rows label="Troubleshooting" rows={m.faults.map((f) => [f.fault, f.fix])} tint={tint} />
      </Part>

      <Part n={5} title="Care and upkeep" tint={tint}>
        <Rows label="" rows={m.care.map((c) => [c.when, c.what])} tint={tint} />
        <h4 className="mt-5 text-[18px] font-black">Never</h4>
        <ul className="mt-2 space-y-2">
          {m.never.map((n) => (
            <li key={n} className="flex gap-2">
              <span aria-hidden="true">❌</span> {n}
            </li>
          ))}
        </ul>
      </Part>

      <Part n={6} title="Vouchers" tint={tint}>
        <p>{m.voucherNote}</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {m.vouchers.map((v, i) => (
            <li key={v.title} className="rounded-2xl border-[2.5px] border-dashed border-[#1A1033] p-3.5" style={{ background: `${CANDY[i % CANDY.length]}88` }}>
              <b className="block font-black leading-snug">{v.title}</b>
              {v.text}
            </li>
          ))}
        </ul>
      </Part>

      <Part n={7} title="Warranty" tint={tint}>
        <ul className="space-y-2">
          {m.warranty.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
        {data.note.trim() && (
          <>
            <h4 className="mt-5 text-[18px] font-black">{data.noteTitle}</h4>
            <p className="mt-1 whitespace-pre-line">{data.note.trim()}</p>
          </>
        )}
      </Part>
    </article>
  );
}

function Part({ n, title, tint, children }: { n: number; title: string; tint: string; children: React.ReactNode }) {
  return (
    <section className={`mt-5 overflow-hidden rounded-[24px] bg-white ${stickerStatic}`}>
      <h3 className="flex items-center gap-3 border-b-[2.5px] border-[#1A1033] px-4 py-3 text-[20px] leading-tight" style={{ ...display, background: tint }}>
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#1A1033] text-[14px] text-white">{n}</span>
        {title}
      </h3>
      <div className="p-4 text-[16px] font-semibold leading-relaxed md:p-5">{children}</div>
    </section>
  );
}

function Rows({ label, rows, tint }: { label: string; rows: [string, string][]; tint: string }) {
  return (
    <>
      {label && <h4 className="mt-5 text-[18px] font-black">{label}</h4>}
      <dl className={`${label ? "mt-2" : "mt-3"} overflow-hidden rounded-xl border-2 border-[#1A1033] first:mt-0`}>
        {rows.map(([a, b], i) => (
          <div key={a} className="px-3.5 py-2.5" style={{ background: i % 2 ? "#fff" : `${tint}44` }}>
            <dt className="font-black leading-snug">{a}</dt>
            <dd className="leading-snug">{b}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
