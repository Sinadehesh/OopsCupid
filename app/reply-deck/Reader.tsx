"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Copy, MessagesSquare, Search } from "lucide-react";
import { deckPath, topics, topicIds, tones, type Deck, type Topic } from "@/lib/replies/catalogue";
import { priceOf } from "@/lib/pricing";
import { display } from "@/lib/ui/sticker";
import CheckoutButton from "@/components/offers/CheckoutButton";
import PriceTag from "@/components/offers/PriceTag";
import { replyButton } from "@/components/offers/ReplyOffer";

function TextLine({ text, tone }: { text: string; tone: string }) {
  const [state, setState] = useState<"copy" | "copied" | "manual">("copy");
  return (
    <button type="button" className="group flex w-full items-start gap-3 rounded-xl p-3 text-left hover:bg-[#FFF4FA] focus-visible:outline-2 focus-visible:outline-[#BF1469]"
      onClick={async (event) => {
        const line = event.currentTarget.querySelector("span[data-message]");
        try {
          await navigator.clipboard.writeText(text);
          setState("copied");
          window.setTimeout(() => setState("copy"), 2000);
        } catch {
          if (line) {
            const range = document.createRange();
            range.selectNodeContents(line);
            const selection = window.getSelection();
            selection?.removeAllRanges();
            selection?.addRange(range);
          }
          setState("manual");
        }
      }}>
      <span className="grow">
        <span className="mb-1 block text-xs font-black uppercase tracking-wider text-[#981352]">{tone}</span>
        <span data-message className="select-text font-semibold leading-snug">{text}</span>
      </span>
      <span aria-live="polite" className="mt-1 flex shrink-0 flex-col items-center gap-1 text-xs font-bold print:hidden">
        {state === "copied" ? <Check size={18} /> : <Copy size={18} />}
        {state === "copied" ? "Copied" : state === "manual" ? "Select text" : "Copy"}
      </span>
    </button>
  );
}

export default function Reader({ deck, initial }: { deck: Deck | null; initial: Topic }) {
  const [topic, setTopic] = useState(initial);
  const [search, setSearch] = useState("");
  const q = search.trim().toLowerCase();
  const active = topics[topic];
  const results = deck ? (q ? topicIds : [topic]).flatMap(id =>
    deck[id].filter(s => [s.title, topics[id].label, ...s.replies].join(" ").toLowerCase().includes(q))
      .map(s => ({ ...s, id }))) : [];
  return (
    <div className="min-h-screen bg-[#FFF6F0] px-4 py-6 text-[#1A1033] md:py-12">
      <div className="mx-auto max-w-xl">
        <p className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-[#981352]"><MessagesSquare size={18} /> 24 situations · 72 replies</p>
        <h1 className="mt-2 text-[38px] leading-none tracking-tight sm:text-5xl" style={display}>The Reply Deck</h1>
        <p className="my-3 font-semibold leading-snug">{deck ? "Pick a situation, tap a reply to copy it, then make it sound like you." : "Try a free text in each topic. Get all 72 for warm, cheeky and direct ways to answer each message."}</p>
        {deck && (
          <label className="mb-3 flex items-center gap-2 rounded-xl border-2 border-[#1A1033] bg-white px-3 print:hidden">
            <Search size={18} aria-hidden />
            <input type="search" aria-label="Search all replies" placeholder="Search all replies" className="min-h-12 w-full min-w-0 bg-white" value={search} onChange={e => setSearch(e.target.value)} />
          </label>
        )}
        <div className="mb-4 flex flex-wrap gap-2 print:hidden" aria-label="Topics">
          {topicIds.map(id => (
            <button type="button" key={id} aria-pressed={!q && topic === id}
              className="min-h-10 rounded-full border-2 border-[#1A1033] bg-white px-3 text-sm font-black aria-pressed:bg-[#1A1033] aria-pressed:text-white"
              onClick={() => { setSearch(""); setTopic(id); }}>{topics[id].label}</button>
          ))}
        </div>
        {deck ? (
          <div className="space-y-5">
            {!results.length && <p>No matches. Try “dinner”, “friend” or “date”.</p>}
            {results.map(s => (
              <section key={s.title} className="break-inside-avoid overflow-hidden rounded-[24px] border-2 border-[#1A1033] bg-white shadow-[4px_4px_0_#1A1033]">
                <h2 className="p-4 text-xl font-black leading-tight" style={{ backgroundColor: topics[s.id].tint }}>{s.title}</h2>
                <div className="divide-y divide-[#1A1033]/15 p-1.5">{s.replies.map((text, i) => <TextLine key={text} text={text} tone={tones[i]} />)}</div>
              </section>
            ))}
          </div>
        ) : (
          <>
            <section className="overflow-hidden rounded-[24px] border-2 border-[#1A1033] bg-white shadow-[4px_4px_0_#1A1033]">
              <h2 className="p-4 text-xl font-black leading-tight" style={{ backgroundColor: active.tint }}>{active.scene}</h2>
              <div className="p-1.5"><TextLine key={topic} text={active.line} tone="Cheeky · Free sample" /></div>
            </section>
            <div className="mt-5">
              <CheckoutButton sku="reply-deck" returnTo={deckPath(topic)} className={replyButton} compact>
                Get 72 replies <PriceTag>{priceOf("replyDeck")}</PriceTag>
              </CheckoutButton>
            </div>
            <p className="my-3 text-center text-sm font-bold">All six topics · One payment · 7-day refund</p>
            <p className="text-center text-sm"><Link href="/restore" className="font-bold underline">Already bought it? Restore access</Link></p>
          </>
        )}
      </div>
    </div>
  );
}
