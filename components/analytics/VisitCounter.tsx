"use client";

import { useEffect } from "react";
import { countStep, isTestVisit, sessionSource } from "@/lib/funnelCount";

/**
 * Counts one "visit" per browser session, by landing page and source, for
 * the top of the funnel (lib/funnelCount.ts). No cookies, nothing personal.
 */
export default function VisitCounter() {
  useEffect(() => {
    try {
      if (isTestVisit()) return;
      if (sessionStorage.getItem("oc_visit")) return;
      sessionStorage.setItem("oc_visit", "1");
      const source = sessionSource();
      const landing = window.location.pathname.split("/").filter(Boolean)[0] ?? "home";
      const params = new URLSearchParams(window.location.search);
      const pin = params.get("utm_content") ?? "";
      if (source === "pinterest" && params.get("utm_campaign") === "solo" && /^solo-[a-z-]{2,45}$/.test(pin)) {
        countStep("pin_landing", pin);
      }
      countStep("visit", landing);
    } catch {
      // Storage blocked: skip counting rather than count every page.
    }
  }, []);
  return null;
}
