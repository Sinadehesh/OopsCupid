"use client";

import { useEffect } from "react";
import { countStep, sessionSource } from "@/lib/funnelCount";

/**
 * Counts one "visit" per browser session, by landing page and source, for
 * the top of the funnel (lib/funnelCount.ts). No cookies, nothing personal.
 */
export default function VisitCounter() {
  useEffect(() => {
    try {
      if (sessionStorage.getItem("oc_visit")) return;
      sessionStorage.setItem("oc_visit", "1");
      sessionSource();
      const landing = window.location.pathname.split("/").filter(Boolean)[0] ?? "home";
      countStep("visit", landing);
    } catch {
      // Storage blocked: skip counting rather than count every page.
    }
  }, []);
  return null;
}
