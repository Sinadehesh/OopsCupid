/**
 * REELS: turns a share-kit slideshow into a 9:16 video for TikTok and
 * Instagram Reels. Motion, transitions, countdowns and sound effects; no
 * music, because trending sounds are added in the app when posting (that
 * is what gets reach, and no API can pick one).
 *
 *   npm run reels -- --today                 today's two /kit posts
 *   npm run reels -- red-or-green-1 ask-him  any decks by slug
 *   options: --date 2026-12-04  --origin http://localhost:3123  --out out/reels
 *
 * Slides come from a running copy of the site (`npm run build && PORT=3123
 * npm run start`). Use a local one: hammering the live site from a cloud
 * machine trips Vercel's bot checkpoint. Sound effects are synthesised
 * here with ffmpeg, so there is nothing to license.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { PLAYS } from "@/lib/share/plays";
import { TEST_DECKS } from "@/lib/share/testDecks";
import { KIT, type Deck, type Slide } from "@/lib/share/kit";

const W = 1080;
const H = 1920;
const FPS = 30;
const T = 0.35; // transition length
const INK = "0x1A1033";
const FONT = resolve("public/fonts/Nunito-900.woff");

/* ------------------------------------------------------------ args */
const args = process.argv.slice(2);
const opt = (name: string, def: string) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : def;
};
const ORIGIN = opt("origin", "http://localhost:3123");
const OUT = resolve(opt("out", "out/reels"));
const DATE = opt("date", new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Rome" }).format(new Date()));

function decksToMake(): Deck[] {
  if (args.includes("--today")) {
    // Same choice as /kit's "Today's two posts" (components/share/TodayPost.tsx).
    const start = Date.UTC(2026, 10, 8);
    const [y, m, d] = DATE.split("-").map(Number);
    const day = Math.floor((Date.UTC(y, m - 1, d) - start) / 86400000);
    const at = <X,>(list: X[], n: number) => list[((n % list.length) + list.length) % list.length];
    // Video 1: a "test your man" reel for one of the four flagship tests
    // (the ones that sell). Video 2: a play-along or a quiz, alternating;
    // bingo cards only on Sundays (owner's call, Dec 4).
    const isBingo = (d: Deck) => d.slides.some((s) => s.kind === "bingo");
    const dow = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
    // Until Christmas, the gift quiz takes the quiz slot every other day.
    const gift = m === 12 && d <= 24 && dow !== 0 && day % 2 === 1 ? PLAYS.find((p) => p.slug === "ask-gift") : undefined;
    const second =
      gift ??
      (dow === 0 ? at(PLAYS.filter(isBingo), Math.floor(day / 7)) : day % 2 === 0 ? at(PLAYS.filter((p) => !isBingo(p)), Math.floor(day / 2)) : at(KIT, Math.floor(day / 2)));
    return [at(TEST_DECKS, day), second];
  }
  const all: Deck[] = [...PLAYS, ...TEST_DECKS, ...KIT];
  const slugs = args.filter((a, i) => !a.startsWith("--") && !args[i - 1]?.startsWith("--"));
  return slugs.map((s) => {
    const d = all.find((x) => x.slug === s);
    if (!d) throw new Error(`No deck called "${s}"`);
    return d;
  });
}

/* ------------------------------------------------------------ helpers */
const ff = (a: string[]) => execFileSync("ffmpeg", ["-v", "error", "-y", ...a], { stdio: ["ignore", "inherit", "inherit"] });
const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/'/g, "\u2019").replace(/:/g, "\\:").replace(/%/g, "\\%");

/* ------------------------------------------------------------ sound effects */
const SFX: Record<string, string[]> = {
  whoosh: ["-f", "lavfi", "-i", "anoisesrc=d=0.4:c=pink:a=0.9", "-af", "highpass=f=500,lowpass=f=5000,afade=t=in:d=0.18,afade=t=out:st=0.2:d=0.2,volume=0.55"],
  pop: ["-f", "lavfi", "-i", "aevalsrc='0.9*sin(2*PI*(260+900*exp(-t*38))*t)*exp(-t*26)':d=0.16"],
  tick: ["-f", "lavfi", "-i", "aevalsrc='0.55*sin(2*PI*2300*t)*exp(-t*85)+0.25*sin(2*PI*1150*t)*exp(-t*60)':d=0.08"],
  ding: ["-f", "lavfi", "-i", "aevalsrc='0.45*(sin(2*PI*1568*t)+0.5*sin(2*PI*3136*t)+0.2*sin(2*PI*4704*t))*exp(-t*3.5)':d=1.1"],
  buzzer: ["-f", "lavfi", "-i", "aevalsrc='0.28*(sgn(sin(2*PI*110*t))+0.7*sgn(sin(2*PI*116*t)))*if(lt(t,0.5),1,0)*exp(-t*1.2)':d=0.55", "-af", "lowpass=f=1800"],
  chime: ["-f", "lavfi", "-i", "aevalsrc='0.35*(sin(2*PI*1047*t)*exp(-t*4)+gte(t,0.09)*sin(2*PI*1319*(t-0.09))*exp(-(t-0.09)*4)+gte(t,0.18)*sin(2*PI*1568*(t-0.18))*exp(-(t-0.18)*4)+gte(t,0.27)*sin(2*PI*2093*(t-0.27))*exp(-(t-0.27)*4))':d=1.3"],
  shutter: ["-f", "lavfi", "-i", "anoisesrc=d=0.25:c=white:a=0.9", "-af", "volume='if(lt(t,0.025),1,if(between(t,0.1,0.13),0.8,0))':eval=frame,highpass=f=1500"],
  sparkle: ["-f", "lavfi", "-i", "aevalsrc='0.3*(sin(2*PI*2093*t)*exp(-t*7)+gte(t,0.11)*sin(2*PI*2637*(t-0.11))*exp(-(t-0.11)*7)+gte(t,0.22)*sin(2*PI*3136*(t-0.22))*exp(-(t-0.22)*7)+gte(t,0.33)*sin(2*PI*4186*(t-0.33))*exp(-(t-0.33)*6))':d=1.2"],
};

function makeSfx(dir: string): Record<string, string> {
  mkdirSync(dir, { recursive: true });
  const out: Record<string, string> = {};
  for (const [name, a] of Object.entries(SFX)) {
    const file = join(dir, `${name}.wav`);
    if (!existsSync(file)) ff([...a, "-ar", "44100", "-ac", "2", file]);
    out[name] = file;
  }
  return out;
}

/* ------------------------------------------------------------ timing */
const DUR: Record<Slide["kind"], number> = { hook: 2.6, list: 4.8, type: 3.2, ask: 4.2, flag: 4.0, verdict: 2.9, bingo: 7.0, end: 3.6 };

interface Cue { at: number; sfx: string }

/** Overlays drawn on one segment, in its own clock (t = 0 at its start). */
function overlays(s: Slide): { filters: string[]; cues: Cue[] } {
  const f: string[] = [];
  const cues: Cue[] = [];
  const sticker = (text: string, size: number, y: number, extra = "", pad = 28) => {
    // Dark offset shadow, then the white sticker: the site's card style.
    const base = `fontfile='${FONT}':text='${esc(text)}':fontsize=${size}:x=(w-tw)/2`;
    f.push(`drawtext=${base}:y=${y + 10}:fontcolor=${INK}:box=1:boxcolor=${INK}:boxborderw=${pad}:x=(w-tw)/2+10${extra}`);
    f.push(`drawtext=${base}:y=${y}:fontcolor=${INK}:box=1:boxcolor=white:boxborderw=${pad}${extra}`);
  };
  if (s.kind === "ask" || s.kind === "flag") {
    const label = s.kind === "ask" ? "Answer in" : "Red or green? Call it in";
    const t0 = 0.5;
    f.push(`drawtext=fontfile='${FONT}':text='${esc(label)}':fontsize=54:fontcolor=${INK}:x=(w-tw)/2:y=1380:alpha='min(1,t/0.25)'`);
    [3, 2, 1].forEach((n, i) => {
      const a = t0 + i;
      sticker(String(n), 170, 1480, `:enable='between(t,${a},${a + 1})':alpha='min(1,(t-${a})/0.08)'`, 56);
      cues.push({ at: a, sfx: "tick" });
    });
    if (s.kind === "ask") cues.push({ at: t0 + 3, sfx: "ding" });
  }
  if (s.kind === "bingo") {
    sticker("PAUSE + SCREENSHOT", 60, 1590, `:alpha='0.75+0.25*sin(2*PI*t*1.2)'`);
    cues.push({ at: 0.35, sfx: "shutter" });
  }
  if (s.kind === "list") {
    f.push(`drawtext=fontfile='${FONT}':text='Count yours':fontsize=54:fontcolor=${INK}:x=(w-tw)/2:y=1500:alpha='min(1,max(0,(t-0.6)/0.3))'`);
  }
  return { filters: f, cues };
}

function segmentCue(s: Slide): string {
  if (s.kind === "verdict") return s.flag === "red" ? "buzzer" : "chime";
  if (s.kind === "end") return "sparkle";
  return "pop";
}

/* ------------------------------------------------------------ render */
async function fetchSlides(deck: Deck, dir: string): Promise<string[]> {
  mkdirSync(dir, { recursive: true });
  const files: string[] = [];
  for (let i = 1; i <= deck.slides.length; i++) {
    // Retried: after a long render the server has dropped the kept-alive
    // connection, and the first request on it fails.
    let res: Response | undefined;
    for (let attempt = 1; attempt <= 3 && !res; attempt++) {
      try {
        res = await fetch(`${ORIGIN}/slides/${deck.slug}/${i}.png`, { headers: { connection: "close" } });
      } catch (e) {
        if (attempt === 3) throw e;
        await new Promise((r) => setTimeout(r, 500 * attempt));
      }
    }
    if (!res) throw new Error(`No response for slide ${i} of ${deck.slug}`);
    const type = res.headers.get("content-type") ?? "";
    if (!res.ok || !type.startsWith("image/png")) {
      throw new Error(`Slide ${i} of ${deck.slug} came back ${res.status} ${type}. Is the site running at ${ORIGIN}?`);
    }
    const file = join(dir, `${i}.png`);
    writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    files.push(file);
  }
  return files;
}

function renderSegment(png: string, s: Slide, out: string, first: boolean) {
  const d = DUR[s.kind];
  const { filters } = overlays(s);
  // A quick settle on every slide (bigger punch on the first), and a
  // short shake on a red verdict. Fast moves only: slow pans stutter.
  const S = first ? 1.18 : 1.06;
  const Z = first ? 0.45 : 0.3;
  const scale = `scale=w='trunc(${W}*(if(lt(t,${Z}),${S}-(${S}-1)*(1-pow(1-t/${Z},3)),1))/2)*2':h=-2:eval=frame:flags=lanczos`;
  const shake = s.kind === "verdict" && s.flag === "red";
  const vf = [
    "format=rgba",
    shake ? `scale=${W + 40}:-2,crop=${W}:${H}:x='20+16*sin(t*58)*exp(-t*7)':y='(ih-${H})/2'` : `${scale},crop=${W}:${H}`,
    ...filters,
    `fps=${FPS}`,
    "format=yuv420p",
  ].join(",");
  ff(["-loop", "1", "-framerate", String(FPS), "-t", String(d), "-i", png, "-vf", vf, "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", "-an", out]);
}

const TRANSITIONS = ["slideleft", "smoothleft", "slideleft", "circlecrop", "slideleft", "smoothup"];

function assemble(segs: string[], slides: Slide[], sfx: Record<string, string>, out: string) {
  const durs = slides.map((s) => DUR[s.kind]);
  const total = durs.reduce((a, b) => a + b, 0) - T * (slides.length - 1);
  const starts: number[] = [];
  let acc = 0;
  durs.forEach((d, i) => {
    starts.push(i === 0 ? 0 : acc - T * i);
    acc += d;
  });

  // Video: chain of crossfades, then a progress bar along the top.
  const v: string[] = [];
  let last = "[0:v]";
  for (let i = 1; i < segs.length; i++) {
    const kind = slides[i].kind === "verdict" ? "fadewhite" : TRANSITIONS[i % TRANSITIONS.length];
    const label = `[x${i}]`;
    v.push(`${last}[${i}:v]xfade=transition=${kind}:duration=${T}:offset=${(starts[i]).toFixed(3)}${label}`);
    last = label;
  }
  const n = segs.length;
  v.push(`color=c=${INK}:s=${W}x12:r=${FPS}:d=${total.toFixed(3)}[bar]`);
  v.push(`${last}[bar]overlay=x='-w+w*t/${total.toFixed(3)}':y=0:eval=frame:shortest=1,format=yuv420p[vout]`);

  // Audio: every cue placed on the timeline and mixed.
  const cues: Cue[] = [];
  slides.forEach((s, i) => {
    const at = starts[i];
    if (i > 0) cues.push({ at: Math.max(0, at - 0.05), sfx: "whoosh" });
    cues.push({ at: at + (i > 0 ? T : 0.05), sfx: segmentCue(s) });
    for (const c of overlays(s).cues) cues.push({ at: at + (i > 0 ? T : 0) + c.at, sfx: c.sfx });
  });
  const aIn: string[] = [];
  const a: string[] = [];
  cues.forEach((c, i) => {
    aIn.push("-i", sfx[c.sfx]);
    const ms = Math.round(c.at * 1000);
    a.push(`[${n + i}:a]adelay=${ms}|${ms}[a${i}]`);
  });
  a.push(`${cues.map((_, i) => `[a${i}]`).join("")}amix=inputs=${cues.length}:normalize=0:dropout_transition=0,apad,atrim=0:${total.toFixed(3)},alimiter=limit=0.9[aout]`);

  ff([
    ...segs.flatMap((s) => ["-i", s]),
    ...aIn,
    "-filter_complex", [...v, ...a].join(";"),
    "-map", "[vout]", "-map", "[aout]",
    "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p", "-r", String(FPS),
    "-c:a", "aac", "-b:a", "160k", "-ar", "44100",
    "-movflags", "+faststart",
    out,
  ]);
  return total;
}

async function main() {
  const decks = decksToMake();
  if (!decks.length) throw new Error("Nothing to make. Pass --today or deck slugs.");
  const day = join(OUT, DATE);
  const sfx = makeSfx(join(OUT, ".sfx"));
  for (const deck of decks) {
    const work = join(day, `.${deck.slug}`);
    const pngs = await fetchSlides(deck, work);
    const segs = pngs.map((p, i) => {
      const out = join(work, `seg${i + 1}.mp4`);
      renderSegment(p, deck.slides[i], out, i === 0);
      return out;
    });
    const file = join(day, `${deck.slug}.mp4`);
    const secs = assemble(segs, deck.slides, sfx, file);
    const caption = "tiktok" in deck && typeof (deck as { tiktok?: string }).tiktok === "string" ? (deck as { tiktok: string }).tiktok : `${deck.title} ${deck.emoji} Free on oopscupid.com`;
    writeFileSync(join(day, `${deck.slug}.txt`), `${caption}\n`);
    console.log(`✓ ${file} (${secs.toFixed(1)}s)`);
  }
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : e);
  process.exit(1);
});
