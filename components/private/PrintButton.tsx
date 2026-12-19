"use client";

import { btnQuiet } from "./style";

/** Prints the whole kit (or saves it as a PDF from the print dialog). */
export default function PrintButton({ label = "Print or save as PDF" }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={`${btnQuiet} print:hidden`}>
      {label}
    </button>
  );
}
