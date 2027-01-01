"use client";

import React from "react";
import ReportTeaser from "@/components/report/premium/ReportTeaser";

/**
 * Her free attraction result: the score, what it means, her pattern and all
 * seven area scores, with the full report as the paid step.
 *
 * This used to be a sales page that gave everyone the same alarm whatever they
 * scored, and sold things the report never had (five "trap" texts, a "brain
 * rewire guide"). ReportTeaser lists what the report really holds.
 */
export default function AttractionFreeResult({ raw }: { raw: unknown }) {
  return <ReportTeaser report="attraction" raw={raw} quizPath="/attraction-patterns" firstDateKit />;
}
