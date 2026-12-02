"use client";

import React from "react";

/** "Download PDF": the browser's print dialog, which saves as PDF. */
export default function PrintButton({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <button type="button" onClick={() => window.print()} className={className}>
      {children}
    </button>
  );
}
