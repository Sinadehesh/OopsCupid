"use client";

import { useEffect, useState } from "react";
import type { Dossier, DossierTeaser } from "./dossier";
import type { ReportKey } from "./reportKeys";

type Loaded<T> =
  | { status: "loading" }
  | ({ status: "ready" } & T)
  | { status: "locked" }
  | { status: "unreadable" }
  | { status: "error" };

export type DossierState = Loaded<{ dossier: Dossier }>;
export type TeaserState = Loaded<{ teaser: DossierTeaser }>;

/** POST her saved result to /api/report/dossier and keep the answer. */
function useReport<T>(report: ReportKey, raw: unknown | null, mode: "full" | "teaser", pick: (data: unknown) => T | null): Loaded<T> {
  const [state, setState] = useState<Loaded<T>>({ status: "loading" });
  const key = raw ? JSON.stringify(raw) : "";

  useEffect(() => {
    if (!key) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch("/api/report/dossier", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ report, raw: JSON.parse(key), mode }),
          cache: "no-store",
        });
        if (cancelled) return;
        if (res.status === 403) return setState({ status: "locked" });
        if (res.status === 422) return setState({ status: "unreadable" });
        if (!res.ok) return setState({ status: "error" });
        const picked = pick(await res.json());
        if (!cancelled) setState(picked ? { status: "ready", ...picked } : { status: "error" });
      } catch {
        if (!cancelled) setState({ status: "error" });
      }
    })();
    return () => {
      cancelled = true;
    };
    // `pick` is a fixed reader per caller.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [report, key, mode]);

  return state;
}

/**
 * Ask the server to build a paid report from her saved result. The server
 * checks the access cookie first, so the report's text is never part of
 * the page for someone who hasn't paid. `raw` null means "not yet".
 */
export function useDossier(report: ReportKey, raw: unknown | null): DossierState {
  return useReport(report, raw, "full", (d) => {
    const dossier = (d as { dossier?: Dossier })?.dossier;
    return dossier ? { dossier } : null;
  });
}

/** The free summary of a report, for a result page. */
export function useTeaser(report: ReportKey, raw: unknown | null): TeaserState {
  return useReport(report, raw, "teaser", (d) => {
    const teaser = (d as { teaser?: DossierTeaser })?.teaser;
    return teaser ? { teaser } : null;
  });
}
