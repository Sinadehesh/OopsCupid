"use client";

import { useEffect, useState } from "react";
import type { Dossier } from "./dossier";
import type { ReportKey } from "./reportKeys";

export type DossierState =
  | { status: "loading" }
  | { status: "ready"; dossier: Dossier }
  | { status: "locked" }
  | { status: "unreadable" }
  | { status: "error" };

/**
 * Ask the server to build a paid report from her saved result. The server
 * checks the access cookie first, so the report's text is never part of
 * the page for someone who hasn't paid. `raw` null means "not yet".
 */
export function useDossier(report: ReportKey, raw: unknown | null): DossierState {
  const [state, setState] = useState<DossierState>({ status: "loading" });
  const key = raw ? JSON.stringify(raw) : "";

  useEffect(() => {
    if (!key) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/report/dossier", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ report, raw: JSON.parse(key) }),
          cache: "no-store",
        });
        if (cancelled) return;
        if (res.status === 403) return setState({ status: "locked" });
        if (res.status === 422) return setState({ status: "unreadable" });
        if (!res.ok) return setState({ status: "error" });
        const data = await res.json();
        if (!cancelled) setState(data?.dossier ? { status: "ready", dossier: data.dossier } : { status: "error" });
      } catch {
        if (!cancelled) setState({ status: "error" });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [report, key]);

  return state;
}
