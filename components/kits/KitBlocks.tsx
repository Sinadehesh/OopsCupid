import type { KitBlock } from "@/lib/kits/types";
import { stickerStatic, display } from "@/lib/ui/sticker";
import KitPrompt from "./KitPrompt";

/** Renders one block of a paid kit. Server component: only buyers ever receive this HTML. */
export default function KitBlocks({ blocks, kit }: { blocks: KitBlock[]; kit: string }) {
  return (
    <>
      {blocks.map((b, i) => {
        switch (b.kind) {
          case "text":
            return (
              <div key={i} className="mb-5">
                {b.paragraphs.map((p, j) => (
                  <p key={j} className="text-[17px] text-slate-700 font-medium leading-relaxed mb-3">{p}</p>
                ))}
              </div>
            );
          case "checklist":
            return (
              <div key={i} className="mb-6">
                {b.title && <h3 className="text-lg font-black text-[#1A1033] mb-3">{b.title}</h3>}
                <ul className="space-y-2.5">
                  {b.items.map((it) => (
                    <li key={it.label} className="flex gap-3 rounded-2xl bg-white border-2 border-[#1A1033]/15 p-3.5">
                      <span className="mt-0.5 h-5 w-5 shrink-0 rounded-md border-2 border-[#1A1033]" aria-hidden="true" />
                      <span>
                        <span className="block font-extrabold text-[#1A1033] leading-snug">{it.label}</span>
                        {it.detail && <span className="block text-[15px] text-slate-600 font-medium leading-snug mt-0.5">{it.detail}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          case "flags":
            return (
              <div key={i} className="mb-6">
                {b.title && <h3 className="text-lg font-black text-[#1A1033] mb-3">{b.title}</h3>}
                <div className="space-y-3">
                  {b.flags.map((f) => (
                    <div
                      key={f.sign}
                      className={`rounded-2xl p-4 break-inside-avoid ${stickerStatic}`}
                      style={{ backgroundColor: f.tone === "red" ? "#FFD1DC" : f.tone === "amber" ? "#FFE68A" : "#B8F2D8" }}
                    >
                      <p className="text-[11px] font-black uppercase tracking-[0.15em] opacity-70 mb-1">
                        {f.tone === "red" ? "🚩 Red flag" : f.tone === "amber" ? "⚠️ Watch this" : "💚 Green flag"}
                      </p>
                      <p className="font-black text-[#1A1033] text-lg leading-snug">{f.sign}</p>
                      <p className="mt-2 text-[15px] text-[#1A1033] font-semibold leading-snug">
                        <span className="opacity-60">What it looks like: </span>
                        {f.looksLike}
                      </p>
                      <p className="mt-1.5 text-[15px] text-[#1A1033]/80 font-medium leading-snug">
                        <span className="opacity-70 font-bold">Why it matters: </span>
                        {f.why}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          case "scripts":
            return (
              <div key={i} className="mb-6">
                {b.title && <h3 className="text-lg font-black text-[#1A1033] mb-3">{b.title}</h3>}
                <div className="space-y-3">
                  {b.scripts.map((sc) => (
                    <div key={sc.moment} className="rounded-2xl bg-white border-2 border-[#1A1033]/15 p-4 break-inside-avoid">
                      <p className="text-[12px] font-black uppercase tracking-[0.12em] text-slate-500 mb-2">{sc.moment}</p>
                      <p className="rounded-xl bg-[#E8F0FF] px-3 py-2 text-[16px] font-semibold text-[#1A1033]">“{sc.say}”</p>
                      {sc.ifTheyPush && (
                        <p className="mt-2 rounded-xl bg-[#FFE6EC] px-3 py-2 text-[15px] font-semibold text-[#1A1033]">
                          <span className="opacity-60">If he pushes: </span>“{sc.ifTheyPush}”
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          case "questions":
            return (
              <div key={i} className="mb-6">
                {b.title && <h3 className="text-lg font-black text-[#1A1033] mb-3">{b.title}</h3>}
                <ol className="space-y-3">
                  {b.questions.map((q, n) => (
                    <li key={q.ask} className="rounded-2xl bg-white border-2 border-[#1A1033]/15 p-4">
                      <p className="font-black text-[#1A1033] leading-snug">
                        {n + 1}. “{q.ask}”
                      </p>
                      <p className="mt-1.5 text-[15px] text-slate-600 font-medium leading-snug">
                        <span className="font-bold text-slate-700">Listen for: </span>
                        {q.listenFor}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            );
          case "prompt":
            return <KitPrompt key={b.id} storageKey={`kit:${kit}:${b.id}`} prompt={b.prompt} hint={b.hint} />;
          case "card":
            return (
              <div key={i} className={`my-8 rounded-[26px] bg-[#1A1033] text-white p-6 break-inside-avoid ${stickerStatic}`}>
                <p className="text-[11px] font-black uppercase tracking-[0.2em] text-[#FFE68A] mb-2">Screenshot this</p>
                <h3 className="text-2xl leading-snug mb-4" style={display}>{b.title}</h3>
                <ul className="space-y-2">
                  {b.lines.map((l) => (
                    <li key={l} className="flex gap-2 text-[15px] font-semibold leading-snug">
                      <span className="text-[#FFE68A]" aria-hidden="true">✦</span>
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            );
          case "note":
            return (
              <p
                key={i}
                className={`mb-6 rounded-2xl p-4 text-[15px] font-semibold leading-snug border-2 ${
                  b.tone === "safety" ? "bg-[#FFF4E5] border-[#E07850] text-[#7A2E12]" : "bg-[#F1ECFF] border-[#9B7BFF] text-[#2A1D5C]"
                }`}
              >
                {b.tone === "safety" ? "🛟 " : "💡 "}
                {b.text}
              </p>
            );
        }
      })}
    </>
  );
}
