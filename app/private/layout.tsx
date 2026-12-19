import Link from "next/link";
import type { ReactNode } from "react";
import { serif } from "@/components/private/style";

/**
 * OopsCupid Private's shell: ivory paper and its own quiet footer. The site's
 * pink footer hides itself here (app/globals.css, data-private-shell) and the
 * header switches to a plain one (components/layout/Header.tsx).
 */
export default function PrivateLayout({ children }: { children: ReactNode }) {
  return (
    <div data-private-shell className="min-h-screen bg-[#F6F3EC] text-[#1B2233] print:bg-white">
      {children}
      <footer className="mt-16 border-t border-[#D9D3C7] print:hidden">
        <div className="mx-auto max-w-3xl px-5 py-10 text-[14px] text-[#5B6272]">
          <p style={serif} className="text-[19px] text-[#1B2233]">
            OopsCupid <span className="italic text-[#9C7A3C]">Private</span>
          </p>
          <p className="mt-2 max-w-xl leading-relaxed">
            Private checks and kits for the relationship decisions with more at stake. Your answers stay in your browser. Not therapy,
            and not legal or financial advice.
          </p>
          <nav aria-label="OopsCupid Private" className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/private" className="hover:text-[#1B2233]">All checks</Link>
            <Link href="/restore" className="hover:text-[#1B2233]">Restore a purchase</Link>
            <Link href="/contact" className="hover:text-[#1B2233]">Contact</Link>
            <Link href="/privacy" className="hover:text-[#1B2233]">Privacy</Link>
            <Link href="/terms" className="hover:text-[#1B2233]">Terms</Link>
            <Link href="/" className="hover:text-[#1B2233]">OopsCupid home</Link>
          </nav>
          <p className="mt-6">© 2026 OopsCupid</p>
        </div>
      </footer>
    </div>
  );
}
