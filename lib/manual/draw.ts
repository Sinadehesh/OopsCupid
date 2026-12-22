/**
 * THE OWNER'S MANUAL, drawn: eight printable pages on a canvas (Dec 22, 2026).
 * Browser only. There is no manual text in this file: the paid text comes from
 * /api/manual, and the free cover needs only the public catalogue.
 *
 * Every page is a list of blocks measured at a text scale. The page takes the
 * largest scale that fits, then shares what is left between the blocks, so a
 * long name, a long note or a wordy page never runs off the paper.
 */
import type { ManualModel } from "./catalogue";
import type { Manual } from "./types";
import type { ReportRow } from "./report";

export type Paper = "letter" | "a4";

/** Page size in hundredths of an inch (drawing units) and in PDF points. */
export const PAPERS: Record<Paper, { w: number; h: number; pt: [number, number]; label: string }> = {
  letter: { w: 850, h: 1100, pt: [612, 792], label: "US Letter" },
  a4: { w: 827, h: 1169, pt: [595.28, 841.89], label: "A4" },
};

/** US Letter in the countries that print on it, A4 everywhere else. */
export function defaultPaper(): Paper {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const a4 = /^America\/(Argentina\/|Sao_Paulo|Bahia|Fortaleza|Recife|Manaus|Belem|Cuiaba|Campo_Grande|Montevideo|Asuncion|Lima|La_Paz|Guayaquil|Buenos_Aires)/;
    return (/^America\//.test(tz) && !a4.test(tz)) || /^(US|Canada)\/|^Pacific\/Honolulu$|^Asia\/Manila$/.test(tz) ? "letter" : "a4";
  } catch {
    return "letter";
  }
}

export type Picture = CanvasImageSource & { width: number; height: number };

export interface CoverData {
  /** Already cleaned and with its fallback ("Josh", "Boyfriend"). */
  name: string;
  model: ManualModel;
  tagline: string;
  /** The line at the foot of the cover: "Prepared by Jess". */
  credit: string;
  picture?: Picture | null;
}

export interface BookData extends CoverData {
  /** With its tokens filled in (lib/manual/fill.ts). */
  manual: Manual;
  he: string;
  report: { title: string; note: string; rows: ReportRow[]; mix: { label: string; pct: number }[] };
  /** Heading over the note, and the note ("" prints lines to write on). */
  noteTitle: string;
  note: string;
}

const INK = "#1A1033";
const SOFT = "rgba(26,16,51,0.62)";
const PAPER_WHITE = "#FFFFFF";
const CANDY = ["#FFE3F1", "#E9E1FF", "#FFF3C4", "#DDF7EA", "#FFE6D6", "#DFF0FF", "#FFE1E8", "#EDF9D2"];
const M = 56;

interface Pen {
  c: CanvasRenderingContext2D;
  f: string;
  W: number;
  H: number;
  tint: string;
}

interface Block {
  h: number;
  draw: (y: number) => void;
}

/** The site's font, with the system's as a fallback. */
export function manualFont(): string {
  const base = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
  try {
    const v = getComputedStyle(document.documentElement).getPropertyValue("--font-nunito").trim();
    return v ? `${v}, ${base}` : base;
  } catch {
    return base;
  }
}

/** Canvas text only uses a web font once it has loaded. */
export async function loadManualFont(): Promise<void> {
  try {
    const f = manualFont();
    await Promise.all([500, 700, 800, 900].map((w) => document.fonts.load(`${w} 24px ${f}`)));
  } catch {
    /* the system font is fine */
  }
}

/** Printer's quotes and apostrophes: the quiz answers are typed with straight ones. */
export const curly = (s: string) => s.replace(/(^|[\s(])"/g, "$1“").replace(/"/g, "”").replace(/'/g, "’");

const setFont = (p: Pen, size: number, weight: number) => {
  p.c.font = `${weight} ${size}px ${p.f}`;
};

function wrap(p: Pen, text: string, size: number, weight: number, max: number): string[] {
  setFont(p, size, weight);
  const out: string[] = [];
  for (const para of curly(text).split("\n")) {
    let line = "";
    for (const word of para.replace(/\s+/g, " ").trim().split(" ")) {
      let w = word;
      // A word longer than the line is broken, never drawn over the edge.
      while (p.c.measureText(w).width > max && w.length > 1) {
        let cut = w.length - 1;
        while (cut > 1 && p.c.measureText(w.slice(0, cut)).width > max) cut--;
        if (line) out.push(line);
        out.push(w.slice(0, cut));
        line = "";
        w = w.slice(cut);
      }
      const next = line ? `${line} ${w}` : w;
      if (p.c.measureText(next).width <= max || !line) line = next;
      else {
        out.push(line);
        line = w;
      }
    }
    out.push(line);
  }
  return out;
}

/** Draws lines from the top edge y; each line's capitals sit in the middle of its height. */
function put(p: Pen, lines: string[], x: number, y: number, size: number, weight: number, lh: number, color = INK, align: CanvasTextAlign = "left") {
  setFont(p, size, weight);
  p.c.fillStyle = color;
  p.c.textAlign = align;
  p.c.textBaseline = "alphabetic";
  lines.forEach((l, i) => p.c.fillText(l, x, y + i * lh + lh / 2 + size * 0.35));
}

/** One line, shrunk until it fits. Returns the size used. */
function fitLine(p: Pen, raw: string, x: number, y: number, max: number, size: number, weight: number, color = INK, align: CanvasTextAlign = "center", min = 12): number {
  const text = curly(raw);
  let s = size;
  setFont(p, s, weight);
  while (s > min && p.c.measureText(text).width > max) {
    s -= 1;
    setFont(p, s, weight);
  }
  put(p, [text], x, y, s, weight, s * 1.2, color, align);
  return s;
}

function box(p: Pen, x: number, y: number, w: number, h: number, r: number, fill?: string, line = 0, stroke = INK) {
  p.c.beginPath();
  p.c.roundRect(x, y, w, h, Math.min(r, w / 2, h / 2));
  if (fill) {
    p.c.fillStyle = fill;
    p.c.fill();
  }
  if (line) {
    p.c.lineWidth = line;
    p.c.strokeStyle = stroke;
    p.c.stroke();
  }
}

function emoji(p: Pen, e: string, cx: number, cy: number, size: number) {
  p.c.font = `${size}px "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", sans-serif`;
  p.c.fillStyle = INK;
  p.c.textAlign = "center";
  p.c.textBaseline = "middle";
  p.c.fillText(e, cx, cy + size * 0.05);
}

/** The round picture: her photo, or the model's emoji. */
function portrait(p: Pen, d: CoverData, cx: number, cy: number, r: number) {
  p.c.save();
  p.c.beginPath();
  p.c.arc(cx, cy, r, 0, Math.PI * 2);
  p.c.fillStyle = PAPER_WHITE;
  p.c.fill();
  if (d.picture) {
    p.c.clip();
    const { width: w, height: h } = d.picture;
    const s = Math.max((2 * r) / w, (2 * r) / h);
    p.c.drawImage(d.picture, cx - (w * s) / 2, cy - (h * s) / 2, w * s, h * s);
  }
  p.c.restore();
  if (!d.picture) emoji(p, d.model.emoji, cx, cy, r * 1.2);
  p.c.beginPath();
  p.c.arc(cx, cy, r, 0, Math.PI * 2);
  p.c.lineWidth = 5;
  p.c.strokeStyle = INK;
  p.c.stroke();
}

/* ---------- page 1 ---------- */

function cover(p: Pen, d: CoverData) {
  const { c, W, H } = p;
  const x = 40;
  const w = W - 80;
  const mid = W / 2;
  // Inset from the edge: home printers can't print right up to it.
  box(p, x, 40, w, H - 80, 34, p.tint, 5);
  box(p, x + 16, 56, w - 32, H - 112, 24, undefined, 2);

  // The label at the top.
  setFont(p, 30, 900);
  c.letterSpacing = "6px";
  const label = "THE OWNER’S MANUAL";
  const lw = c.measureText(label).width + 56;
  box(p, mid - lw / 2, 92, lw, 58, 29, INK);
  put(p, [label], mid + 3, 92, 30, 900, 58, "#FFFFFF", "center");
  c.letterSpacing = "0px";

  // Everything under the picture is measured first, so the picture takes what is left.
  const ph = 104;
  const py = H - 56 - 34 - 44 - ph;
  let ns = 138;
  setFont(p, ns, 900);
  while (ns > 34 && c.measureText(d.name).width > w - 110) setFont(p, --ns, 900);
  const tag = wrap(p, d.tagline, 26, 700, w - 150);
  const words = ns * 1.2 + 2 + 58 + tag.length * 35;
  const r = Math.round(Math.min(H * 0.176, (py - 30 - words - 34 - 188) / 2));
  const cy = 188 + r;
  c.beginPath();
  c.arc(mid + 8, cy + 8, r, 0, Math.PI * 2);
  c.fillStyle = INK;
  c.fill();
  portrait(p, d, mid, cy, r);

  // Centred in the space between the picture and the plate.
  let y = cy + r + 34 + Math.max((py - 30 - (cy + r + 34) - words) / 2, 0);
  const s = fitLine(p, d.name, mid, y, w - 110, ns, 900, INK, "center", 34);
  y += s * 1.2 + 2;
  fitLine(p, d.model.model, mid, y, w - 110, 40, 900);
  y += 58;
  put(p, tag, mid, y, 26, 700, 35, INK, "center");

  // Three facts on a white plate.
  box(p, x + 56, py, w - 112, ph, 18, PAPER_WHITE, 3);
  const facts = [
    ["Edition", new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" })],
    ["Number made", "One"],
    ["Condition", "Loved"],
  ];
  const cw = (w - 112) / 3;
  facts.forEach(([k, v], i) => {
    const fx = x + 56 + cw * i + cw / 2;
    put(p, [k.toUpperCase()], fx, py + 20, 14, 800, 20, SOFT, "center");
    fitLine(p, v, fx, py + 46, cw - 20, 25, 900);
    if (i) {
      c.beginPath();
      c.moveTo(x + 56 + cw * i, py + 16);
      c.lineTo(x + 56 + cw * i, py + ph - 16);
      c.lineWidth = 2;
      c.strokeStyle = "rgba(26,16,51,0.25)";
      c.stroke();
    }
  });
  fitLine(p, d.credit, mid, py + ph + 18, w - 120, 20, 800);
}

/* ---------- blocks ---------- */

function heading(p: Pen, text: string, k: number, sub?: string): Block {
  const s = 26 * k;
  const subs = sub ? wrap(p, sub, 16 * k, 600, p.W - 2 * M) : [];
  const h = s * 1.3 + subs.length * 22 * k + 6 * k;
  return {
    h,
    draw: (y) => {
      put(p, [text], M, y, s, 900, s * 1.3);
      if (subs.length) put(p, subs, M, y + s * 1.3, 16 * k, 600, 22 * k, SOFT);
    },
  };
}

function paragraph(p: Pen, text: string, k: number, size = 19): Block {
  const s = size * k;
  const ls = wrap(p, text, s, 600, p.W - 2 * M);
  return { h: ls.length * s * 1.42, draw: (y) => put(p, ls, M, y, s, 600, s * 1.42) };
}

/** Two columns with an outline and striped rows. */
function table(p: Pen, rows: [string, string][], k: number, o: { left: number; head?: [string, string]; size?: number; pad?: number; blank?: boolean }): Block {
  const w = p.W - 2 * M;
  const s = (o.size ?? 17) * k;
  const lh = s * 1.32;
  const pad = (o.pad ?? 9) * k;
  const lw = w * o.left;
  const cells = rows.map(([a, b]) => {
    const la = wrap(p, a, s, 900, lw - 30);
    const lb = wrap(p, b, s, 600, w - lw - 30);
    return { la, lb, h: Math.max(la.length, lb.length, o.blank ? 1.5 : 1) * lh + pad * 2 };
  });
  const hh = o.head ? 32 * k : 0;
  const h = hh + cells.reduce((n, r) => n + r.h, 0);
  return {
    h,
    draw: (y) => {
      p.c.save();
      p.c.beginPath();
      p.c.roundRect(M, y, w, h, 16);
      p.c.clip();
      p.c.fillStyle = PAPER_WHITE;
      p.c.fillRect(M, y, w, h);
      if (o.head) {
        p.c.fillStyle = INK;
        p.c.fillRect(M, y, w, hh);
        put(p, [o.head[0]], M + 16, y, 15 * k, 900, hh, "#FFFFFF");
        put(p, [o.head[1]], M + lw + 14, y, 15 * k, 900, hh, "#FFFFFF");
      }
      let ry = y + hh;
      cells.forEach((r, i) => {
        if (i % 2 === 0) {
          p.c.globalAlpha = 0.3;
          p.c.fillStyle = p.tint;
          p.c.fillRect(M, ry, w, r.h);
          p.c.globalAlpha = 1;
        }
        put(p, r.la, M + 16, ry + (r.h - r.la.length * lh) / 2, s, 900, lh);
        if (o.blank) {
          p.c.beginPath();
          p.c.moveTo(M + lw + 14, ry + r.h - pad - 3);
          p.c.lineTo(M + w - 18, ry + r.h - pad - 3);
          p.c.lineWidth = 1.5;
          p.c.strokeStyle = "rgba(26,16,51,0.45)";
          p.c.stroke();
        } else put(p, r.lb, M + lw + 14, ry + (r.h - r.lb.length * lh) / 2, s, 600, lh);
        ry += r.h;
      });
      p.c.restore();
      box(p, M, y, w, h, 16, undefined, 3);
    },
  };
}

/** Fig. 1: the picture in the middle with five labels pointing at it. */
function figure(p: Pen, d: BookData, k: number): Block {
  const w = p.W - 2 * M;
  const r = 88 * k;
  const col = (w - 2 * r - 96) / 2;
  const s = 15.5 * k;
  const lh = s * 1.3;
  const items = d.manual.parts.map((part) => {
    const title = wrap(p, part.part, s + 1.5 * k, 900, col);
    const text = wrap(p, part.text, s, 600, col);
    return { title, text, h: title.length * lh * 1.08 + text.length * lh };
  });
  const sides = [[0, 2, 4], [1, 3]];
  const gap = 14 * k;
  const total = (ix: number[]) => ix.reduce((n, i) => n + items[i].h, 0) + gap * (ix.length - 1);
  const cap = 24 * k;
  const h = Math.max(total(sides[0]), total(sides[1]), 2 * r + 24) + cap;
  return {
    h,
    draw: (y) => {
      const cx = p.W / 2;
      const cy = y + (h - cap) / 2;
      p.c.beginPath();
      p.c.arc(cx, cy, r + 15 * k, 0, Math.PI * 2);
      p.c.fillStyle = p.tint;
      p.c.fill();
      sides.forEach((ix, side) => {
        const left = side === 0;
        const free = h - cap - total(ix);
        const step = free / ix.length;
        let iy = y + step / 2;
        ix.forEach((i, n) => {
          const it = items[i];
          const tx = left ? M + col : p.W - M - col;
          const align: CanvasTextAlign = left ? "right" : "left";
          put(p, it.title, tx, iy, s + 1.5 * k, 900, lh * 1.08, INK, align);
          put(p, it.text, tx, iy + it.title.length * lh * 1.08, s, 600, lh, INK, align);
          // The pointer runs from the label's title to the picture's edge.
          const spread = ix.length === 3 ? [-0.72, 0, 0.72][n] : [-0.4, 0.4][n];
          const ex = cx + (left ? -1 : 1) * Math.cos(spread) * (r - 6);
          const ey = cy + Math.sin(spread) * (r - 6);
          const sx = tx + (left ? 9 : -9);
          const sy = iy + (lh * 1.08) / 2;
          p.c.beginPath();
          p.c.moveTo(sx, sy);
          p.c.lineTo(sx + (left ? 14 : -14), sy);
          p.c.lineTo(ex, ey);
          p.c.lineWidth = 2;
          p.c.strokeStyle = INK;
          p.c.stroke();
          iy += it.h + gap + step;
        });
      });
      portrait(p, d, cx, cy, r);
      sides.forEach((ix, side) =>
        ix.forEach((_, n) => {
          const spread = ix.length === 3 ? [-0.72, 0, 0.72][n] : [-0.4, 0.4][n];
          p.c.beginPath();
          p.c.arc(cx + (side === 0 ? -1 : 1) * Math.cos(spread) * (r - 6), cy + Math.sin(spread) * (r - 6), 5.5, 0, Math.PI * 2);
          p.c.fillStyle = "#FF4FA3";
          p.c.fill();
          p.c.lineWidth = 2;
          p.c.strokeStyle = INK;
          p.c.stroke();
        })
      );
      put(p, [`Fig. 1: ${d.name}. Not to scale.`], cx, y + h - cap + 4 * k, 14 * k, 700, 20 * k, SOFT, "center");
    },
  };
}

function steps(p: Pen, list: string[], k: number): Block {
  const s = 19 * k;
  const lh = s * 1.36;
  const tx = M + 62 * k;
  const rows = list.map((t) => {
    const ls = wrap(p, t, s, 600, p.W - M - tx);
    return { ls, h: Math.max(ls.length * lh, 44 * k) + 12 * k };
  });
  return {
    h: rows.reduce((n, r) => n + r.h, 0),
    draw: (y) => {
      rows.forEach((r, i) => {
        const mid = y + (r.h - 12 * k) / 2;
        p.c.beginPath();
        p.c.arc(M + 22 * k, mid, 21 * k, 0, Math.PI * 2);
        p.c.fillStyle = p.tint;
        p.c.fill();
        p.c.lineWidth = 3;
        p.c.strokeStyle = INK;
        p.c.stroke();
        put(p, [String(i + 1)], M + 22 * k, mid - 15 * k, 22 * k, 900, 30 * k, INK, "center");
        put(p, r.ls, tx, mid - (r.ls.length * lh) / 2, s, 600, lh);
        y += r.h;
      });
    },
  };
}

/** Cards in two columns; both cards of a row share the taller one's height. */
function cards(p: Pen, list: { title: string; text: string }[], k: number): Block {
  const gap = 16 * k;
  const w = (p.W - 2 * M - gap) / 2;
  const pad = 16 * k;
  const ts = 20 * k;
  const s = 16.5 * k;
  const items = list.map((m) => {
    const t = wrap(p, m.title, ts, 900, w - pad * 2);
    const b = wrap(p, m.text, s, 600, w - pad * 2);
    return { t, b, h: pad * 2 + t.length * ts * 1.25 + 4 * k + b.length * s * 1.35 };
  });
  const rows: number[] = [];
  for (let i = 0; i < items.length; i += 2) rows.push(Math.max(items[i].h, items[i + 1]?.h ?? 0));
  return {
    h: rows.reduce((n, r) => n + r, 0) + gap * (rows.length - 1),
    draw: (y) => {
      items.forEach((it, i) => {
        const row = Math.floor(i / 2);
        const cx = M + (i % 2) * (w + gap);
        const cy = y + rows.slice(0, row).reduce((n, r) => n + r + gap, 0);
        box(p, cx, cy, w, rows[row], 16, CANDY[(i * 3) % CANDY.length], 3);
        put(p, it.t, cx + pad, cy + pad, ts, 900, ts * 1.25);
        put(p, it.b, cx + pad, cy + pad + it.t.length * ts * 1.25 + 4 * k, s, 600, s * 1.35);
      });
    },
  };
}

/** The mix behind the result, as bars. */
function bars(p: Pen, title: string, mix: { label: string; pct: number }[], k: number): Block {
  const pad = 18 * k;
  const row = 32 * k;
  const h = pad * 2 + 30 * k + mix.length * row;
  return {
    h,
    draw: (y) => {
      const w = p.W - 2 * M;
      box(p, M, y, w, h, 16, "#FFFFFF", 3);
      put(p, [title], M + pad, y + pad - 4 * k, 20 * k, 900, 28 * k);
      const lw = 250 * k;
      const bx = M + pad + lw;
      const bw = w - pad * 2 - lw - 66 * k;
      mix.forEach((m, i) => {
        const ry = y + pad + 30 * k + i * row;
        fitLine(p, m.label, M + pad, ry + 5 * k, lw - 12, 16.5 * k, 800, INK, "left");
        box(p, bx, ry + 6 * k, bw, 18 * k, 9 * k, "#FFFFFF", 2.5);
        if (m.pct > 0) box(p, bx, ry + 6 * k, Math.max((bw * m.pct) / 100, 18 * k), 18 * k, 9 * k, i === 0 ? p.tint : CANDY[(i * 3 + 1) % CANDY.length], 2.5);
        put(p, [`${m.pct}%`], M + w - pad, ry + 5 * k, 16.5 * k, 900, 20 * k, INK, "right");
      });
    },
  };
}

function nevers(p: Pen, list: string[], k: number): Block {
  const pad = 20 * k;
  const s = 18 * k;
  const lh = s * 1.36;
  const tx = M + pad + 42 * k;
  const rows = list.map((t) => {
    const ls = wrap(p, t, s, 700, p.W - M - pad - tx);
    return { ls, h: Math.max(ls.length * lh, 28 * k) + 13 * k };
  });
  const h = pad * 2 + rows.reduce((n, r) => n + r.h, 0) - 13 * k;
  return {
    h,
    draw: (y) => {
      box(p, M, y, p.W - 2 * M, h, 18, "#FFE9E9", 3);
      let ry = y + pad;
      rows.forEach((r) => {
        const mid = ry + (r.h - 13 * k) / 2;
        const cx = M + pad + 14 * k;
        p.c.beginPath();
        p.c.arc(cx, mid, 14 * k, 0, Math.PI * 2);
        p.c.fillStyle = "#D7263D";
        p.c.fill();
        p.c.beginPath();
        const a = 5.5 * k;
        p.c.moveTo(cx - a, mid - a);
        p.c.lineTo(cx + a, mid + a);
        p.c.moveTo(cx + a, mid - a);
        p.c.lineTo(cx - a, mid + a);
        p.c.lineWidth = 3.4 * k;
        p.c.lineCap = "round";
        p.c.strokeStyle = "#FFFFFF";
        p.c.stroke();
        p.c.lineCap = "butt";
        put(p, r.ls, tx, mid - (r.ls.length * lh) / 2, s, 700, lh);
        ry += r.h;
      });
    },
  };
}

function signature(p: Pen, k: number, labels: [string, string]): Block {
  return {
    h: 62 * k,
    draw: (y) => {
      const w = p.W - 2 * M - 96;
      const x = M + 48;
      const line = y + 34 * k;
      const a = w * 0.6;
      p.c.lineWidth = 2;
      p.c.strokeStyle = INK;
      p.c.beginPath();
      p.c.moveTo(x, line);
      p.c.lineTo(x + a, line);
      p.c.moveTo(x + a + 40, line);
      p.c.lineTo(x + w, line);
      p.c.stroke();
      put(p, [labels[0]], x, line + 5, 14 * k, 700, 20 * k, SOFT);
      put(p, [labels[1]], x + a + 40, line + 5, 14 * k, 700, 20 * k, SOFT);
    },
  };
}

/* ---------- the frame of pages 2 to 8 ---------- */

const TOP = 142;
const footY = (p: Pen) => p.H - 58;

function frame(p: Pen, d: BookData, n: number, title: string) {
  const { c, W } = p;
  box(p, M, 50, W - 2 * M, 64, 18, p.tint, 3);
  c.beginPath();
  c.arc(M + 38, 82, 20, 0, Math.PI * 2);
  c.fillStyle = INK;
  c.fill();
  put(p, [String(n - 1)], M + 38, 62, 22, 900, 40, "#FFFFFF", "center");
  put(p, [title], M + 72, 62, 28, 900, 40);
  const tw = c.measureText(title).width;
  fitLine(p, `${d.name} · ${d.model.model}`, W - M - 20, 71, W - 2 * M - 72 - tw - 56, 16, 800, INK, "right", 9);
  put(p, ["The Owner’s Manual"], M, footY(p) + 12, 13, 700, 20, SOFT);
  put(p, [`Page ${n} of 8`], W - M, footY(p) + 12, 13, 700, 20, SOFT, "right");
}

/** Largest text scale that fits, then the spare height shared between blocks. */
function flow(p: Pen, build: (k: number) => Block[], top = TOP, bottom = footY(p) - 6) {
  const room = bottom - top;
  let blocks: Block[] = [];
  let used = 0;
  for (let k = 1.16; k >= 0.5; k -= 0.02) {
    blocks = build(k);
    used = blocks.reduce((n, b) => n + b.h, 0);
    if (used + (blocks.length - 1) * 16 <= room) break;
  }
  const gap = Math.min(Math.max((room - used) / Math.max(blocks.length - 1, 1), 10), 44);
  // Whatever is still spare after the widest gaps goes above and below, evenly.
  let y = top + Math.max((room - used - gap * (blocks.length - 1)) / 2, 0) * 0.6;
  for (const b of blocks) {
    b.draw(y);
    y += b.h + gap;
  }
}

const quoted = (s: string) => (s.startsWith("(") ? s : `“${s}”`);
/** A heading that never drifts away from the block under it. */
const joined = (a: Block, b: Block, gap: number): Block => ({
  h: a.h + gap + b.h,
  draw: (y) => {
    a.draw(y);
    b.draw(y + a.h + gap);
  },
});

function vouchers(p: Pen, d: BookData) {
  const intro = wrap(p, d.manual.voucherNote, 18, 700, p.W - 2 * M);
  put(p, intro, M, TOP - 4, 18, 700, 25);
  const top = TOP + intro.length * 25 + 12;
  const gap = 16;
  const w = (p.W - 2 * M - gap) / 2;
  const h = (footY(p) - 4 - top - gap * 3) / 4;
  d.manual.vouchers.forEach((v, i) => {
    const x = M + (i % 2) * (w + gap);
    const y = top + Math.floor(i / 2) * (h + gap);
    box(p, x, y, w, h, 14, CANDY[(i * 3 + 2) % CANDY.length]);
    p.c.save();
    p.c.setLineDash([11, 8]);
    box(p, x, y, w, h, 14, undefined, 3);
    p.c.restore();
    emoji(p, "✂️", x + w - 26, y + 1, 22);
    put(p, ["VOUCHER"], x + 18, y + 14, 12, 900, 18, SOFT);
    let k = 1;
    let t = wrap(p, v.title, 23, 900, w - 40);
    let b = wrap(p, v.text, 17, 600, w - 40);
    const room = h - 34 - 40;
    while (k > 0.6 && t.length * 28 * k + 6 + b.length * 23 * k > room) {
      k -= 0.04;
      t = wrap(p, v.title, 23 * k, 900, w - 40);
      b = wrap(p, v.text, 17 * k, 600, w - 40);
    }
    put(p, t, x + 18, y + 34, 23 * k, 900, 28 * k);
    put(p, b, x + 18, y + 40 + t.length * 28 * k, 17 * k, 600, 23 * k);
    p.c.beginPath();
    p.c.moveTo(x + 74, y + h - 18);
    p.c.lineTo(x + w - 20, y + h - 18);
    p.c.lineWidth = 1.5;
    p.c.strokeStyle = "rgba(26,16,51,0.55)";
    p.c.stroke();
    put(p, ["Signed"], x + 18, y + h - 33, 14, 800, 20, SOFT);
  });
}

function lastPage(p: Pen, d: BookData) {
  const w = p.W - 2 * M;
  const inner = w - 96;
  const clauses = (k: number): Block => {
    const s = 18 * k;
    const lh = s * 1.4;
    const rows = d.manual.warranty.map((t) => wrap(p, t, s, 600, inner));
    const h = rows.reduce((n, r) => n + r.length * lh + 11 * k, 0) - 11 * k;
    return {
      h,
      draw: (y) => {
        rows.forEach((r) => {
          put(p, r, p.W / 2, y, s, 600, lh, INK, "center");
          y += r.length * lh + 11 * k;
        });
      },
    };
  };
  const cert = (k: number): Block => {
    const body = clauses(k);
    const sign = signature(p, k, ["Signed", "Date"]);
    const top = 104 * k;
    const h = top + body.h + 26 * k + sign.h + 22 * k;
    return {
      h,
      draw: (y) => {
        box(p, M, y, w, h, 20, "#FFFDF4", 4);
        box(p, M + 11, y + 11, w - 22, h - 22, 13, undefined, 2);
        emoji(p, "🏅", p.W / 2, y + 40 * k, 34 * k);
        fitLine(p, `This certifies that ${d.name} is the real thing`, p.W / 2, y + 62 * k, inner, 25 * k, 900);
        body.draw(y + top);
        sign.draw(y + top + body.h + 26 * k);
      },
    };
  };
  const note = (k: number): Block => {
    const s = 20 * k;
    const lh = s * 1.45;
    const text = d.note.trim();
    const ls = text ? wrap(p, text, s, 700, w - 52) : [];
    const count = text ? ls.length : 6;
    const h = 24 * k * 2 + (text ? count * lh : count * 38 * k);
    return {
      h,
      draw: (y) => {
        box(p, M, y, w, h, 18, "#FFFFFF", 3);
        if (text) put(p, ls, M + 26, y + 24 * k, s, 700, lh);
        else
          for (let i = 0; i < count; i++) {
            const ly = y + 24 * k + (i + 0.85) * 38 * k;
            p.c.beginPath();
            p.c.moveTo(M + 26, ly);
            p.c.lineTo(M + w - 26, ly);
            p.c.lineWidth = 1.5;
            p.c.strokeStyle = "rgba(26,16,51,0.35)";
            p.c.stroke();
          }
      },
    };
  };
  flow(p, (k) => [cert(k), joined(heading(p, d.noteTitle, k), note(k), 4)], TOP, footY(p) - 34);
  put(p, ["Made with love, and with oopscupid.com"], p.W / 2, footY(p) - 24, 14, 700, 20, SOFT, "center");
}

/* ---------- drawing ---------- */

export const PAGE_COUNT = 8;

function pen(canvas: HTMLCanvasElement, paper: Paper, px: number, tint: string): Pen {
  const size = PAPERS[paper];
  const scale = px / size.w;
  canvas.width = Math.round(size.w * scale);
  canvas.height = Math.round(size.h * scale);
  const c = canvas.getContext("2d")!;
  c.setTransform(scale, 0, 0, scale, 0, 0);
  c.fillStyle = PAPER_WHITE;
  c.fillRect(0, 0, size.w, size.h);
  return { c, f: manualFont(), W: size.w, H: size.h, tint };
}

/** The cover alone, `px` pixels wide. Used for the free preview. */
export function drawCover(canvas: HTMLCanvasElement, d: CoverData, paper: Paper, px: number) {
  cover(pen(canvas, paper, px, d.model.tint), d);
}

/** Page n (1 to 8) of the whole manual, `px` pixels wide. */
export function drawPage(canvas: HTMLCanvasElement, n: number, d: BookData, paper: Paper, px: number) {
  const p = pen(canvas, paper, px, d.model.tint);
  const m = d.manual;
  if (n === 1) return cover(p, d);
  if (n === 2) {
    frame(p, d, n, "Welcome");
    return flow(p, (k) => [
      joined(paragraph(p, m.intro[0], k), paragraph(p, m.intro[1], k), 10 * k),
      figure(p, d, k),
      joined(heading(p, "Specifications", k), table(p, m.specs.map((s) => [s.k, s.v]), k, { left: 0.36, pad: 6.5 }), 2),
    ]);
  }
  if (n === 3) {
    frame(p, d, n, "Quick start");
    return flow(p, (k) => [
      steps(p, m.start, k),
      joined(heading(p, "Settings", k), cards(p, m.modes.map((x) => ({ title: x.name, text: x.text })), k), 4),
    ]);
  }
  if (n === 4) {
    frame(p, d, n, d.report.title);
    const blank = !d.report.rows[0]?.answer;
    return flow(p, (k) => [
      joined(
        paragraph(p, blank ? "To be filled in by hand, honestly, ideally in the same room." : d.report.note, k, 18),
        table(p, d.report.rows.map((r) => [r.topic, r.answer]), k, { left: 0.31, size: 16.5, pad: 8, blank, head: ["We checked", "What we found"] }),
        12 * k
      ),
      ...(d.report.mix.length ? [bars(p, "Ingredients", d.report.mix, k)] : []),
    ]);
  }
  if (n === 5) {
    frame(p, d, n, "Warning lights");
    return flow(p, (k) => [
      table(p, m.lights.map((l) => [quoted(l.says), l.means]), k, { left: 0.4, head: [`When ${d.he} says`, "It means"] }),
      joined(heading(p, "Troubleshooting", k), table(p, m.faults.map((f) => [f.fault, f.fix]), k, { left: 0.4, head: ["Fault", "What to do"] }), 4),
    ]);
  }
  if (n === 6) {
    frame(p, d, n, "Care and upkeep");
    return flow(p, (k) => [
      table(p, m.care.map((x) => [x.when, x.what]), k, { left: 0.24, size: 18, pad: 11 }),
      joined(heading(p, "Never", k), nevers(p, m.never, k), 4),
    ]);
  }
  if (n === 7) {
    frame(p, d, n, "Vouchers");
    return vouchers(p, d);
  }
  frame(p, d, n, "Warranty");
  return lastPage(p, d);
}
