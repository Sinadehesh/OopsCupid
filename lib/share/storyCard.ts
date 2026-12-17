/**
 * STORY CARDS (Dec 17, 2026): the screenshot-ready receipt a result turns
 * into, drawn on a canvas and saved as a PNG in two sizes:
 *   story  1080 × 1920 (9:16, Instagram/TikTok stories)
 *   square 1080 × 1080 (1:1, feed posts and group chats)
 *
 * Two layouts share one look (a till receipt on a pink background):
 *   solo  "RECEIPT: 8/12 LOVABLE CHAOS", three of her picks, a verdict stamp
 *   duo   "JESS vs YOU · AGREED ON 7/12", the three biggest splits, the duo archetype
 *
 * Every card carries the oopscupid.com watermark and the quiz's address, so a
 * shared card is a free advert. Browser only (canvas, document.fonts).
 */

export type CardSize = "story" | "square";

export interface SoloCard {
  kind: "solo";
  /** The quiz, as it reads on a tile: "Is my girlfriend dumb?" */
  quiz: string;
  /** "8/12 LOVABLE CHAOS" (printed under "RECEIPT"). */
  headline: string;
  /** "Top 3 tells", "Exhibits A to C". */
  itemsLabel: string;
  /** Up to three of her answers or ticked items, already chosen for the laugh. */
  items: string[];
  /** The witty verdict, stamped across the bottom. */
  stamp: string;
  /** "oopscupid.com/is-my-girlfriend-dumb", printed as the call to action. */
  link: string;
}

export interface DuoCard {
  kind: "duo";
  quiz: string;
  names: [string, string];
  /** "AGREED ON 7/12". */
  headline: string;
  rows: { n: number; a: string; b: string }[];
  /** "🍿 Two Different Movies". */
  stamp: string;
  link: string;
}

export type Card = SoloCard | DuoCard;

const W = 1080;
const INK = "#1A1033";
const PINK = "#FF4FA3";
const STAMP = "#E0245E";

type Font = { sans: string; mono: string };

function fonts(): Font {
  let sans = "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif";
  try {
    const v = getComputedStyle(document.documentElement).getPropertyValue("--font-nunito").trim();
    if (v) sans = `${v}, ${sans}`;
  } catch {
    /* fall back to the system font */
  }
  return { sans, mono: "ui-monospace, 'SF Mono', Menlo, Consolas, 'Courier New', monospace" };
}

function wrap(ctx: CanvasRenderingContext2D, text: string, max: number): string[] {
  const words = text.replace(/\s+/g, " ").trim().split(" ");
  const out: string[] = [];
  let line = "";
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (ctx.measureText(next).width <= max || !line) line = next;
    else {
      out.push(line);
      line = w;
    }
  }
  if (line) out.push(line);
  return out;
}

/** Cap a block at n lines, ending the last with an ellipsis. */
function capLines(ctx: CanvasRenderingContext2D, lines: string[], n: number, max: number): string[] {
  if (lines.length <= n) return lines;
  const kept = lines.slice(0, n);
  let last = `${kept[n - 1]}…`;
  while (ctx.measureText(last).width > max && last.length > 2) last = `${last.slice(0, -2)}…`;
  kept[n - 1] = last;
  return kept;
}

type Op = (ctx: CanvasRenderingContext2D, y: number) => void;
interface Block {
  h: number;
  draw: Op;
}

/** Lay the receipt out at a scale; returns its blocks and total height. */
function layout(ctx: CanvasRenderingContext2D, card: Card, s: number, f: Font, paperW: number) {
  const pad = Math.round(56 * s);
  const inner = paperW - pad * 2;
  const blocks: Block[] = [];
  const text = (str: string, font: string, color: string, lh: number, align: CanvasTextAlign = "center", maxLines = 4, indent = 0): Block => {
    ctx.font = font;
    const lines = capLines(ctx, wrap(ctx, str, inner - indent), maxLines, inner - indent);
    return {
      h: lines.length * lh,
      draw: (c, y) => {
        c.font = font;
        c.fillStyle = color;
        c.textAlign = align;
        c.textBaseline = "top";
        lines.forEach((l, i) => c.fillText(l, align === "center" ? paperW / 2 : pad + indent, y + i * lh));
      },
    };
  };
  const gap = (h: number): Block => ({ h: Math.round(h * s), draw: () => {} });
  const dashes: Block = {
    h: Math.round(36 * s),
    draw: (c, y) => {
      c.save();
      c.strokeStyle = "rgba(26,16,51,0.35)";
      c.lineWidth = Math.max(2, 3 * s);
      c.setLineDash([14 * s, 10 * s]);
      c.beginPath();
      c.moveTo(pad, y + 18 * s);
      c.lineTo(paperW - pad, y + 18 * s);
      c.stroke();
      c.restore();
    },
  };

  blocks.push(gap(8));
  blocks.push(text("OOPSCUPID · RECEIPT", `700 ${Math.round(30 * s)}px ${f.mono}`, "rgba(26,16,51,0.55)", Math.round(40 * s)));
  blocks.push(text(card.quiz.toUpperCase(), `700 ${Math.round(32 * s)}px ${f.mono}`, INK, Math.round(42 * s), "center", 2));
  blocks.push(dashes);

  if (card.kind === "solo") {
    blocks.push(text(card.headline.toUpperCase(), `900 ${Math.round(84 * s)}px ${f.sans}`, INK, Math.round(88 * s), "center", 3));
    blocks.push(dashes);
    blocks.push(text(card.itemsLabel.toUpperCase(), `700 ${Math.round(28 * s)}px ${f.mono}`, "rgba(26,16,51,0.55)", Math.round(40 * s), "left"));
    blocks.push(gap(6));
    card.items.slice(0, 3).forEach((it, i) => {
      const num = text(`0${i + 1}`, `800 ${Math.round(34 * s)}px ${f.mono}`, PINK, Math.round(46 * s), "left", 1);
      const body = text(it, `700 ${Math.round(36 * s)}px ${f.mono}`, INK, Math.round(46 * s), "left", 3, Math.round(74 * s));
      blocks.push({ h: body.h, draw: (c, y) => (num.draw(c, y), body.draw(c, y)) });
      blocks.push(gap(16));
    });
  } else {
    const [a, b] = card.names;
    blocks.push(text(`${a.toUpperCase()} vs ${b.toUpperCase()}`, `800 ${Math.round(40 * s)}px ${f.mono}`, PINK, Math.round(52 * s), "center", 2));
    blocks.push(text(card.headline.toUpperCase(), `900 ${Math.round(80 * s)}px ${f.sans}`, INK, Math.round(86 * s), "center", 2));
    blocks.push(dashes);
    blocks.push(text("BIGGEST SPLITS", `700 ${Math.round(28 * s)}px ${f.mono}`, "rgba(26,16,51,0.55)", Math.round(40 * s), "left"));
    blocks.push(gap(6));
    card.rows.slice(0, 3).forEach((r) => {
      blocks.push(text(`#${r.n}  ${a}: ${r.a}`, `700 ${Math.round(32 * s)}px ${f.mono}`, INK, Math.round(42 * s), "left", 2));
      blocks.push(text(`     ${b}: ${r.b}`, `700 ${Math.round(32 * s)}px ${f.mono}`, "rgba(26,16,51,0.7)", Math.round(42 * s), "left", 2));
      blocks.push(gap(18));
    });
  }

  // The stamp: tilted, inked, slightly see-through like a real one.
  ctx.font = `900 ${Math.round(46 * s)}px ${f.sans}`;
  const stampLines = capLines(ctx, wrap(ctx, card.stamp.toUpperCase(), inner - 120 * s), 3, inner - 120 * s);
  const stampLh = Math.round(54 * s);
  const stampH = stampLines.length * stampLh + Math.round(48 * s);
  blocks.push(gap(10));
  blocks.push({
    h: stampH + Math.round(30 * s),
    draw: (c, y) => {
      c.save();
      c.translate(paperW / 2, y + stampH / 2 + 10 * s);
      c.rotate(-0.06);
      c.globalAlpha = 0.9;
      c.strokeStyle = STAMP;
      c.lineWidth = 7 * s;
      const bw = inner - 40 * s;
      c.beginPath();
      c.roundRect(-bw / 2, -stampH / 2, bw, stampH, 18 * s);
      c.stroke();
      c.fillStyle = STAMP;
      c.font = `900 ${Math.round(46 * s)}px ${f.sans}`;
      c.textAlign = "center";
      c.textBaseline = "top";
      stampLines.forEach((l, i) => c.fillText(l, 0, -stampH / 2 + 24 * s + i * stampLh));
      c.restore();
    },
  });

  // A barcode, because it's a receipt.
  blocks.push({
    h: Math.round(96 * s),
    draw: (c, y) => {
      c.fillStyle = INK;
      let x = pad + 60 * s;
      let i = 0;
      while (x < paperW - pad - 60 * s) {
        const w = (i * 7) % 5 === 0 ? 7 * s : (i * 3) % 4 === 0 ? 4 * s : 2.5 * s;
        c.fillRect(x, y + 12 * s, w, 60 * s);
        x += w + ((i * 5) % 3 === 0 ? 7 * s : 4.5 * s);
        i++;
      }
    },
  });
  blocks.push(text("oopscupid.com", `800 ${Math.round(30 * s)}px ${f.mono}`, INK, Math.round(40 * s)));
  blocks.push(gap(18));

  const h = blocks.reduce((t, b) => t + b.h, 0);
  return { blocks, h, pad };
}

/** Draw the card; returns the canvas. */
export function drawCard(card: Card, size: CardSize, canvas: HTMLCanvasElement = document.createElement("canvas")): HTMLCanvasElement {
  const H = size === "story" ? 1920 : 1080;
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  const f = fonts();

  // Background.
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#FF4FA3");
  g.addColorStop(0.55, "#FF6F7D");
  g.addColorStop(1, "#FF9A4D");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "rgba(255,255,255,0.12)";
  for (let i = 0; i < 14; i++) {
    ctx.beginPath();
    ctx.arc((i * 263) % W, (i * 491) % H, 30 + ((i * 37) % 70), 0, Math.PI * 2);
    ctx.fill();
  }

  const header = size === "story" ? 150 : 0;
  const footer = size === "story" ? 210 : 96;
  const room = H - header - footer - (size === "story" ? 40 : 48);
  const paperW = size === "story" ? 900 : 820;

  // Shrink until the receipt fits the room.
  let s = size === "story" ? 1.08 : 0.8;
  let lay = layout(ctx, card, s, f, paperW);
  while (lay.h > room && s > 0.45) {
    s -= 0.04;
    lay = layout(ctx, card, s, f, paperW);
  }

  if (size === "story") {
    ctx.fillStyle = "#FFFFFF";
    ctx.font = `900 64px ${f.sans}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillText(card.kind === "duo" ? "We compared answers 👀" : "I got receipts 🧾", W / 2, 70);
  }

  const x = (W - paperW) / 2;
  const y = header + Math.max(20, (room - lay.h) / 2);

  // The paper, with a torn (zigzag) bottom edge and a drop shadow.
  const tooth = 22;
  const paper = (c: CanvasRenderingContext2D) => {
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + paperW, y);
    c.lineTo(x + paperW, y + lay.h);
    for (let px = x + paperW; px > x; px -= tooth * 2) {
      c.lineTo(px - tooth, y + lay.h + tooth);
      c.lineTo(Math.max(x, px - tooth * 2), y + lay.h);
    }
    c.closePath();
  };
  ctx.save();
  ctx.translate(10, 12);
  ctx.fillStyle = INK;
  paper(ctx);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = "#FFFBF2";
  paper(ctx);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;
  paper(ctx);
  ctx.stroke();

  ctx.save();
  ctx.translate(x, y);
  let cy = 0;
  for (const b of lay.blocks) {
    b.draw(ctx, cy);
    cy += b.h;
  }
  ctx.restore();

  // Call to action and watermark.
  ctx.fillStyle = "#FFFFFF";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  const fy = H - footer + (size === "story" ? 40 : 22);
  ctx.font = `900 ${size === "story" ? 50 : 38}px ${f.sans}`;
  ctx.fillText(card.kind === "duo" ? "Compare yours 👉" : "Your turn 👉", W / 2, fy);
  ctx.font = `800 ${size === "story" ? 40 : 30}px ${f.mono}`;
  ctx.fillText(card.link, W / 2, fy + (size === "story" ? 66 : 48));
  return canvas;
}

export function cardBlob(card: Card, size: CardSize): Promise<Blob | null> {
  return new Promise((resolve) => {
    try {
      drawCard(card, size).toBlob((b) => resolve(b), "image/png");
    } catch {
      resolve(null);
    }
  });
}

/**
 * Save a rendered card: the phone's share sheet where it can take files (on an
 * iPhone that sheet has "Save Image"), a download everywhere else. Call it
 * straight from a tap, with the blob already made, or Safari refuses the sheet.
 */
export async function saveCard(blob: Blob, filename: string): Promise<"shared" | "downloaded" | "cancelled"> {
  const file = new File([blob], filename, { type: "image/png" });
  try {
    if (typeof navigator !== "undefined" && navigator.canShare?.({ files: [file] })) {
      await navigator.share({ files: [file] });
      return "shared";
    }
  } catch (e) {
    if ((e as Error)?.name === "AbortError") return "cancelled";
    /* NotAllowedError and friends: fall through to a download */
  }
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  return "downloaded";
}

/** Share a link with prewritten text; copies it when the browser can't share. */
export async function shareLink(text: string, url: string): Promise<"shared" | "copied" | "cancelled" | "failed"> {
  try {
    if (typeof navigator !== "undefined" && navigator.share) {
      await navigator.share({ text: `${text} ${url}` });
      return "shared";
    }
  } catch (e) {
    if ((e as Error)?.name === "AbortError") return "cancelled";
  }
  try {
    await navigator.clipboard.writeText(`${text} ${url}`);
    return "copied";
  } catch {
    return "failed";
  }
}
