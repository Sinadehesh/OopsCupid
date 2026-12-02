"use client";

import React from "react";

/** Share the quiz (never the paid report) through the phone's share sheet. */
export default function ShareButton({ title, text, path, className = "", children }: { title: string; text: string; path: string; className?: string; children: React.ReactNode }) {
  const share = async () => {
    const url = window.location.origin + path;
    try {
      if (navigator.share) await navigator.share({ title, text, url });
      else await navigator.clipboard.writeText(`${text} ${url}`);
    } catch {
      // She closed the share sheet.
    }
  };
  return (
    <button type="button" onClick={share} className={className}>
      {children}
    </button>
  );
}
