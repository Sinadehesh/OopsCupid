"use client";

import { usePathname } from "next/navigation";
import MoreQuickTests from "@/components/tick/MoreQuickTests";
import { isFunnelSlug } from "@/lib/funnel/slugs";

/**
 * The footer's "Got 40 seconds?" row, on every page except the ones that
 * sell: the 12-question funnel quizzes (their paywall and their own "next
 * test" already sit above) and the programme pages. Panel, Dec 9: no row of
 * 40 other tests under an offer.
 */
export function hideQuickTestsOn(path: string | null): boolean {
  const p = (path ?? "").replace(/\/+$/, "");
  return isFunnelSlug(p.slice(1)) || p === "/workbook" || p.startsWith("/workbook/");
}

export default function FooterQuickTests() {
  const pathname = usePathname();
  if (hideQuickTestsOn(pathname)) return null;
  return (
    <div className="container mx-auto px-5 md:px-10 lg:px-14 mb-12 overflow-hidden">
      <MoreQuickTests title="Got 40 seconds? Try one of these" className="!mt-6" />
    </div>
  );
}
