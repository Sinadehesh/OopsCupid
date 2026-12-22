"use client";

import React, { useEffect, useRef, useState } from "react";
import { drawCover, loadManualFont, type CoverData, type Paper } from "@/lib/manual/draw";

/** The manual's cover, redrawn as the name is typed. The same drawing as page 1 of the PDF. */
export default function CoverCanvas({ data, paper = "letter", className = "" }: { data: CoverData; paper?: Paper; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const { name, model, tagline, credit, picture } = data;

  useEffect(() => {
    let off = false;
    loadManualFont().then(() => !off && setReady(true));
    return () => {
      off = true;
    };
  }, []);

  useEffect(() => {
    if (ready && ref.current) drawCover(ref.current, { name, model, tagline, credit, picture }, paper, 640);
  }, [ready, name, model, tagline, credit, picture, paper]);

  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={`The cover: The Owner's Manual, ${name}, ${model.model}. ${tagline}`}
      width={640}
      height={828}
      className={`block h-auto w-full bg-white ${className}`}
    />
  );
}
