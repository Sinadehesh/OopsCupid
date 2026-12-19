import type { PBlock } from "@/lib/private/kits/types";
import PrintSummary, { type SummarySheet } from "./PrintSummary";
import Worksheet from "./Worksheet";
import { serif } from "./style";

/**
 * Renders a Private kit's blocks. A server component: it is only ever used
 * on the kit page after the access check, so the text reaches buyers only.
 * Worksheets and the one-page summary are small client islands.
 */
export default function KitBlocks({
  blocks,
  kit,
  testSlug,
  sheets,
}: {
  blocks: PBlock[];
  kit: string;
  testSlug: string;
  /** Every `summary` worksheet in the kit, for the one-page summary block. */
  sheets: SummarySheet[];
}) {
  return (
    <div className="space-y-7">
      {blocks.map((b, i) => (
        <Block key={i} b={b} kit={kit} testSlug={testSlug} sheets={sheets} />
      ))}
    </div>
  );
}

const h3 = "text-[12px] font-semibold uppercase tracking-[0.16em] text-[#5B6272] mb-3";
const body = "text-[17px] text-[#2A3142] leading-[1.75]";

function Block({ b, kit, testSlug, sheets }: { b: PBlock; kit: string; testSlug: string; sheets: SummarySheet[] }) {
  switch (b.kind) {
    case "p":
      return <p className={body}>{b.text}</p>;
    case "list":
      return (
        <div className="break-inside-avoid">
          {b.title && <h3 className={h3}>{b.title}</h3>}
          <ul className="space-y-3">
            {b.items.map((it) => (
              <li key={it} className={`${body} flex gap-3`}>
                <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-[#9C7A3C]" aria-hidden />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "steps":
      return (
        <div>
          {b.title && <h3 className={h3}>{b.title}</h3>}
          <ol className="space-y-4">
            {b.items.map((it, i) => (
              <li key={it.label} className="flex gap-4 break-inside-avoid">
                <span style={serif} className="text-[22px] leading-none text-[#9C7A3C] w-6 shrink-0 pt-0.5">
                  {i + 1}
                </span>
                <div>
                  <p className="text-[17px] font-semibold text-[#1B2233] leading-snug">{it.label}</p>
                  {it.detail && <p className="text-[16px] text-[#3A4152] leading-relaxed mt-1">{it.detail}</p>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      );
    case "check":
      return (
        <div className="break-inside-avoid">
          {b.title && <h3 className={h3}>{b.title}</h3>}
          <ul className="space-y-3">
            {b.items.map((it) => (
              <li key={it} className={`${body} flex gap-3`}>
                <span className="mt-[0.35em] h-4 w-4 shrink-0 rounded-[3px] border-[1.5px] border-[#1B2233]" aria-hidden />
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "questions":
      return (
        <div>
          {b.title && <h3 className={h3}>{b.title}</h3>}
          <ol className="list-decimal pl-6 space-y-2.5 marker:text-[#9C7A3C]">
            {b.items.map((it) => (
              <li key={it} className={body}>
                {it}
              </li>
            ))}
          </ol>
        </div>
      );
    case "scripts":
      return (
        <div>
          {b.title && <h3 className={h3}>{b.title}</h3>}
          <div className="space-y-5">
            {b.items.map((it) => (
              <div key={it.moment + it.say} className="rounded-lg bg-[#FBF9F4] border border-[#D9D3C7] p-5 break-inside-avoid">
                <p className="text-[13px] font-semibold text-[#5B6272]">{it.moment}</p>
                <p style={serif} className="text-[19px] italic text-[#1B2233] leading-relaxed mt-2">
                  &ldquo;{it.say}&rdquo;
                </p>
                {it.ifPushed && (
                  <p className="text-[15px] text-[#3A4152] leading-relaxed mt-3">
                    <span className="font-semibold text-[#1B2233]">If they push: </span>&ldquo;{it.ifPushed}&rdquo;
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    case "note": {
      const label = b.tone === "legal" ? "Legal note" : b.tone === "safety" ? "Safety first" : "Worth knowing";
      const border = b.tone === "safety" ? "border-[#A04A3B]" : b.tone === "legal" ? "border-[#5B6272]" : "border-[#9C7A3C]";
      return (
        <aside className={`border-l-[3px] ${border} bg-[#FBF9F4] px-5 py-4 break-inside-avoid`}>
          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#5B6272]">{label}</p>
          <p className="text-[15px] text-[#2A3142] leading-relaxed mt-1.5">{b.text}</p>
        </aside>
      );
    }
    case "worksheet":
      return <Worksheet kit={kit} id={b.id} title={b.title} each={b.each} fields={b.fields} />;
    case "summary":
      return <PrintSummary kit={kit} testSlug={testSlug} title={b.title} sheets={sheets} />;
  }
}
