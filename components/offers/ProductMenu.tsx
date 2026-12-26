"use client";

import Link from "next/link";
import { useRef } from "react";
import { ArrowUpRight, ShoppingBag, X } from "lucide-react";
import { priceOf } from "@/lib/pricing";
import { products } from "@/lib/productMenu";
import { countStep } from "@/lib/funnelCount";

// Browsing products must not interrupt a quiz or count as seeing a pay button.
export default function ProductMenu({ onOpen }: { onOpen: () => void }) {
  const panel = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => {
          onOpen();
          panel.current?.showModal();
          countStep("products_open");
        }}
        className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border-2 border-[#1A1033] bg-[#FFE68A] px-3 text-[13px] font-black text-[#1A1033] shadow-[2px_2px_0_#1A1033] hover:bg-[#FFD84D] print:hidden"
      >
        <ShoppingBag size={16} aria-hidden /> Products
      </button>
      <dialog ref={panel} aria-labelledby="product-heading"
        className="m-auto max-h-[85dvh] w-[min(94vw,30rem)] overscroll-contain rounded-3xl border-2 border-[#1A1033] bg-white text-[#1A1033] shadow-xl backdrop:bg-[#1A1033]/50"
        onClick={(event) => {
          if (event.target === panel.current) panel.current?.close();
        }}
      >
        <div className="sticky top-0 flex items-center justify-between gap-2 border-b-2 border-[#1A1033] bg-[#FFF4FA] px-5 py-3">
          <div>
            <h2 id="product-heading" className="text-xl font-black">OopsCupid products</h2>
            <p className="text-xs font-bold">One-time prices in USD · 7-day refund</p>
          </div>
          <button type="button" aria-label="Close products" onClick={() => panel.current?.close()} className="rounded-full bg-white p-2.5 hover:bg-[#FFE68A]">
            <X size={20} />
          </button>
        </div>
        <div className="divide-y divide-[#1A1033]/10">
          {products.map((item) => (
            <Link key={item.price} href={item.href} prefetch={false}
              className="flex items-center gap-3 px-5 py-3 hover:bg-[#FFF8EC] focus-visible:bg-[#FFF8EC]"
              onClick={() => {
                panel.current?.close();
                countStep("product_select", item.price);
              }}
            >
              <span className="grow">
                <span className="block font-black">{item.name}</span>
                <span className="mt-0.5 block text-[13px] font-semibold leading-snug text-[#514864]">{item.detail}</span>
              </span>
              <span className="text-sm font-black text-[#A31659]">{priceOf(item.price)}</span>
              <ArrowUpRight size={17} className="shrink-0" aria-hidden />
            </Link>
          ))}
        </div>
      </dialog>
    </>
  );
}
