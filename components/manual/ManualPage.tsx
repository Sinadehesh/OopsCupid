"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Download, Loader2, Send } from "lucide-react";
import CoverCanvas from "./CoverCanvas";
import ManualOffer from "./ManualOffer";
import ManualReader from "./ManualReader";
import { MANUAL_LINES, PAGES, manualCredit, manualModel, manualPath, mixLabel, type ManualModel, type ManualSlug } from "@/lib/manual/catalogue";
import { PAPERS, defaultPaper, drawPage, loadManualFont, type BookData, type Paper, type Picture } from "@/lib/manual/draw";
import { NAME_MAX, cleanManualName, fallbackName, fillAll, fillText } from "@/lib/manual/fill";
import { pdfBytes, pdfName, type PdfPage } from "@/lib/manual/pdf";
import { cleanLetters, mixOf, reportRows, type ReportQuestion } from "@/lib/manual/report";
import { NOTE_MAX, loadDraft, saveDraft } from "@/lib/manual/store";
import type { Manual, ManualPreview } from "@/lib/manual/types";
import { countStep } from "@/lib/funnelCount";
import { inAppBrowser } from "@/lib/ui/inApp";
import { display, sticker, stickerStatic } from "@/lib/ui/sticker";

/**
 * /owners-manual/<quiz>?type=<result>: where The Owner's Manual opens after
 * paying. The text comes from /api/manual (signed cookie); the name, photo,
 * note and quiz answers are added here, on her device, and the PDF is drawn
 * here too, so none of them ever reach us. Her own private link carries the
 * answers after a # (#a=...), which browsers never send to a server.
 * Without ?type= (the button in an email) it shows the result saved here.
 */
type Access = { state: "loading" | "none" | "owned" | "error"; manual?: Manual; keep?: string };

const field =
  "mt-1.5 w-full rounded-2xl border-[2.5px] border-[#1A1033] bg-[#FFF4FA] px-4 text-[18px] font-bold outline-none placeholder:text-[#1A1033]/35 focus:bg-white focus:ring-4 focus:ring-[#FF4FA3]/35";
const bigButton =
  "flex min-h-[58px] w-full items-center justify-center gap-2 rounded-2xl border-[2.5px] border-[#1A1033] px-4 py-3 text-[20px] font-black leading-tight shadow-[4px_4px_0_#1A1033] transition-all active:translate-x-[3px] active:translate-y-[3px] active:shadow-[1px_1px_0_#1A1033] disabled:opacity-70";

/** Any photo to a small square-ish canvas: enough for print, small enough to keep. */
async function toPicture(src: string): Promise<HTMLCanvasElement> {
  const img = new Image();
  img.src = src;
  await img.decode();
  const s = Math.min(1, 900 / Math.max(img.naturalWidth, img.naturalHeight));
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(img.naturalWidth * s));
  c.height = Math.max(1, Math.round(img.naturalHeight * s));
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.drawImage(img, 0, 0, c.width, c.height);
  return c;
}

export default function ManualPage({
  slug,
  quizTitle,
  questions,
  previews,
}: {
  slug: ManualSlug;
  quizTitle: string;
  questions: ReportQuestion[];
  previews: Record<string, ManualPreview>;
}) {
  const asked = useSearchParams().get("type") ?? "";
  const line = MANUAL_LINES[slug];
  const model = manualModel(slug, asked);
  const [saved, setSaved] = useState("");
  const [letters, setLetters] = useState("");
  const [ready, setReady] = useState(false);
  const [access, setAccess] = useState<Access>({ state: "loading" });

  useEffect(() => {
    // The answers are on this device, or arrive after the # of her own private link.
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const fromLink = cleanLetters(hash.get("a"), questions);
    if (fromLink) {
      saveDraft(slug, { letters: fromLink });
      window.history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    const draft = loadDraft(slug);
    // Read after mount: the server renders the page without them.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLetters(cleanLetters(draft.letters, questions));
    setSaved(draft.type ?? "");
    setReady(true);
  }, [slug, questions]);

  useEffect(() => {
    let off = false;
    fetch(`/api/manual?quiz=${slug}&type=${encodeURIComponent(asked)}`, { cache: "no-store" })
      .then(async (r) => {
        if (off) return;
        if (r.status === 402) return setAccess({ state: "none" });
        const d = r.ok ? await r.json().catch(() => null) : null;
        if (!off) setAccess(d?.owned ? { state: "owned", manual: d.manual, keep: d.keep } : { state: "error" });
      })
      .catch(() => !off && setAccess({ state: "error" }));
    return () => {
      off = true;
    };
  }, [slug, asked]);

  if (!ready || access.state === "loading") {
    return (
      <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-label="Opening the manual">
        <Loader2 className="h-10 w-10 animate-spin text-[#1A1033]" />
      </div>
    );
  }

  if (access.state === "error") {
    return (
      <Shell>
        <h1 className="text-[32px] leading-[1.05]" style={display}>We couldn&apos;t open the manual just now.</h1>
        <p className="mt-3 text-[17px] font-semibold">Check your connection and try again. If you&apos;ve paid, it&apos;s safe.</p>
        <button type="button" onClick={() => window.location.reload()} className={`${bigButton} mt-6 bg-[#FF4FA3] text-white`}>Try again</button>
      </Shell>
    );
  }

  if (access.state === "owned") {
    if (model && access.manual) {
      return <Maker key={`${slug}:${model.id}`} slug={slug} model={model} manual={access.manual} keep={access.keep} letters={letters} questions={questions} />;
    }
    return (
      <Shell>
        <h1 className="text-[34px] leading-[1.05]" style={display}>Which manual shall we make?</h1>
        <p className="mt-3 text-[17px] font-semibold">You own every result of this quiz, so make as many as you like.</p>
        <ModelList slug={slug} />
      </Shell>
    );
  }

  const offer = model ?? manualModel(slug, saved);
  return (
    <Shell>
      {offer && letters ? (
        <>
          <ManualOffer slug={slug} type={offer.id} letters={letters} preview={previews[offer.id]} owned={false} />
          <p className="mt-6 text-center text-[15px] font-black">
            <Link href={`/${slug}`} className="underline underline-offset-4">{line.kind === "funnel" ? "Back to my result" : "Back to the quiz"}</Link>
          </p>
        </>
      ) : (
        <>
          <p className="text-[12px] font-black uppercase tracking-[0.14em]">📖 The Owner&apos;s Manual</p>
          <h1 className="mt-2 text-[34px] leading-[1.05]" style={display}>It starts with the quiz.</h1>
          <p className="mt-3 text-[17px] font-semibold leading-snug">
            The manual is built from your answers, so take the free quiz first. It&apos;s {questions.length} questions and about {line.kind === "type" ? "a minute" : "two minutes"}.
          </p>
          <Link href={`/${slug}`} className={`${bigButton} mt-6 bg-[#FF4FA3] text-center text-white`}>{quizTitle}</Link>
        </>
      )}
      <p className="mt-4 text-center text-[14px] font-semibold text-[#1A1033]/75">
        Bought it already, on another phone or browser?{" "}
        <Link href="/restore" className="font-black underline underline-offset-4">Get it back here</Link>
      </p>
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-xl px-4 py-8 text-[#1A1033] md:py-12">{children}</div>;
}

function ModelList({ slug, except }: { slug: ManualSlug; except?: string }) {
  return (
    <ul className="mt-4 grid gap-3">
      {MANUAL_LINES[slug].models
        .filter((m) => m.id !== except)
        .map((m) => (
          <li key={m.id}>
            <Link href={manualPath(slug, m.id)} className={`flex min-h-[58px] items-center gap-3 rounded-2xl px-4 py-3 text-[17px] font-black ${sticker}`} style={{ background: m.tint }}>
              <span className="text-2xl" aria-hidden="true">{m.emoji}</span> {m.model}
            </Link>
          </li>
        ))}
    </ul>
  );
}

function Maker({
  slug,
  model,
  manual,
  keep,
  letters,
  questions,
}: {
  slug: ManualSlug;
  model: ManualModel;
  manual: Manual;
  keep?: string;
  letters: string;
  questions: ReportQuestion[];
}) {
  const line = MANUAL_LINES[slug];
  const self = line.about === "self";
  const [name, setName] = useState("");
  const [other, setOther] = useState("");
  const [note, setNote] = useState("");
  const [picture, setPicture] = useState<Picture | null>(null);
  const [photoError, setPhotoError] = useState(false);
  const [paper, setPaper] = useState<Paper>("letter");
  const [page, setPage] = useState(0);
  const [book, setBook] = useState<{ file: File; url: string; pages: string[] } | null>(null);
  const [failed, setFailed] = useState(false);
  const [canSend, setCanSend] = useState(false);
  const [inApp, setInApp] = useState(false);
  const [copied, setCopied] = useState(false);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const d = loadDraft(slug);
    // What she typed before paying, and last time. Read after mount.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setName(d.name ?? "");
    setOther(d.other ?? "");
    setNote(d.note ?? "");
    setPaper(defaultPaper());
    setInApp(inAppBrowser());
    if (d.photo) toPicture(d.photo).then(setPicture).catch(() => {});
    saveDraft(slug, { type: model.id });
  }, [slug, model.id]);

  // A change after the PDF was made means that PDF is out of date.
  const drop = useCallback(() => {
    setBook((b) => {
      if (b) [b.url, ...b.pages].forEach((u) => URL.revokeObjectURL(u));
      return null;
    });
  }, []);

  const shown = cleanManualName(name).trim() || fallbackName(line.who);
  const data: BookData = useMemo(() => {
    const filled = fillAll(manual, name, line.who);
    return {
      name: shown,
      model,
      tagline: filled.tagline,
      credit: manualCredit(slug, model.id, cleanManualName(other).trim()),
      picture,
      manual: filled,
      he: line.who,
      report: {
        title: line.reportTitle,
        note: fillText(line.reportNote, name, line.who),
        rows: reportRows(questions, letters),
        mix: mixOf(questions, letters).map((m) => ({ label: mixLabel(slug, m.t), pct: m.pct })),
      },
      noteTitle: self ? "A note from the unit" : "A note from the owner",
      note,
    };
  }, [manual, name, other, note, picture, shown, model, slug, line, questions, letters, self]);

  const onPhoto = async (file: File | undefined) => {
    if (!file) return;
    setPhotoError(false);
    const src = URL.createObjectURL(file);
    try {
      const c = await toPicture(src);
      drop();
      setPicture(c);
      saveDraft(slug, { photo: c.toDataURL("image/jpeg", 0.86) });
    } catch {
      setPhotoError(true);
    } finally {
      URL.revokeObjectURL(src);
    }
  };

  const make = async () => {
    drop();
    setFailed(false);
    setPage(1);
    const urls: string[] = [];
    try {
      await loadManualFont();
      const canvas = document.createElement("canvas");
      const pages: PdfPage[] = [];
      for (let n = 1; n <= PAGES; n++) {
        setPage(n);
        // Lets the page number show before the next one is drawn.
        await new Promise((r) => setTimeout(r, 20));
        drawPage(canvas, n, data, paper, paper === "letter" ? 1700 : 1654);
        const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.9));
        if (!blob) throw new Error("no image");
        pages.push({ jpeg: new Uint8Array(await blob.arrayBuffer()), width: canvas.width, height: canvas.height });
        urls.push(URL.createObjectURL(blob));
      }
      canvas.width = 0;
      const file = new File([pdfBytes(pages, PAPERS[paper].pt, `The Owner's Manual: ${shown}`)], pdfName(cleanManualName(name)), { type: "application/pdf" });
      const nav = navigator as Navigator & { canShare?: (d: ShareData) => boolean };
      setCanSend(Boolean(nav.canShare?.({ files: [file] })));
      setBook({ file, url: URL.createObjectURL(file), pages: urls });
      countStep("manual_made", slug);
      setTimeout(() => done.current?.scrollIntoView({ behavior: "smooth", block: "center" }), 60);
    } catch {
      urls.forEach((u) => URL.revokeObjectURL(u));
      setFailed(true);
    } finally {
      setPage(0);
    }
  };

  const send = async () => {
    if (!book) return;
    try {
      await navigator.share({ files: [book.file], title: `The Owner's Manual: ${shown}` });
    } catch {
      /* she closed the share sheet */
    }
  };

  const copyLink = async () => {
    // Her answers go after the #, so the manual is complete in the other browser and they still never reach a server.
    const url = keep ? `${window.location.origin}${keep}${letters ? `#a=${letters}` : ""}` : window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 4000);
    } catch {
      window.prompt("Copy this link:", url);
    }
  };

  return (
    <Shell>
      <p className="text-[12px] font-black uppercase tracking-[0.14em]">📖 Paid and yours</p>
      <h1 className="mt-2 text-[34px] leading-[1.05] md:text-[42px]" style={display}>
        Make it {self ? "yours" : line.who === "he" ? "his" : "hers"}, then hand it over.
      </h1>
      <p className="mt-3 text-[17px] font-semibold leading-snug">
        Everything here is optional. It all stays on your device: the PDF is made right here, not on our side.
      </p>

      {inApp && (
        <div className={`mt-5 rounded-2xl bg-[#FFF3C4] p-4 ${stickerStatic}`}>
          <p className="text-[16px] font-black leading-snug">You&apos;re inside another app&apos;s browser, and those often can&apos;t save files.</p>
          <p className="mt-1 text-[15px] font-semibold leading-snug">Copy your private link, then paste it into Safari or Chrome. Your manual opens there, paid for.</p>
          <button type="button" onClick={copyLink} className={`mt-3 min-h-[48px] rounded-xl bg-white px-4 font-black ${sticker}`}>{copied ? "Copied ✓" : "Copy my link"}</button>
        </div>
      )}

      <div className={`mt-6 rounded-[28px] bg-white p-5 md:p-7 ${stickerStatic}`}>
        <div className="mx-auto w-[66%] max-w-[270px] overflow-hidden rounded-md border-[2.5px] border-[#1A1033] shadow-[6px_6px_0_#1A1033]">
          <CoverCanvas data={data} paper={paper} />
        </div>

        <label className="mt-7 block text-[15px] font-black" htmlFor="m-name">{self ? "Your name" : line.who === "he" ? "His name" : "Her name"}</label>
        <input
          id="m-name"
          value={name}
          maxLength={NAME_MAX}
          autoComplete="off"
          autoCapitalize="words"
          onChange={(e) => {
            const v = cleanManualName(e.target.value);
            drop();
            setName(v);
            saveDraft(slug, { name: v.trim() });
          }}
          className={`${field} h-14`}
        />

        <label className="mt-4 block text-[15px] font-black" htmlFor="m-other">{self ? "Who is it for?" : "Who is it from?"}</label>
        <input
          id="m-other"
          value={other}
          maxLength={NAME_MAX}
          autoComplete="off"
          autoCapitalize="words"
          onChange={(e) => {
            const v = cleanManualName(e.target.value);
            drop();
            setOther(v);
            saveDraft(slug, { other: v.trim() });
          }}
          className={`${field} h-14`}
        />

        <p className="mt-4 text-[15px] font-black" id="m-photo-label">A photo for the cover and Fig. 1</p>
        <div className="mt-1.5 flex flex-wrap items-center gap-3">
          <label className={`flex min-h-[48px] cursor-pointer items-center rounded-xl bg-[#C9B6FF] px-4 font-black focus-within:ring-4 focus-within:ring-[#FF4FA3]/35 ${sticker}`}>
            {picture ? "Change the photo" : "Add a photo"}
            <input
              type="file"
              accept="image/*"
              aria-labelledby="m-photo-label"
              className="sr-only"
              onChange={(e) => {
                void onPhoto(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
          </label>
          {picture && (
            <button
              type="button"
              onClick={() => {
                drop();
                setPicture(null);
                saveDraft(slug, { photo: undefined });
              }}
              className="min-h-[48px] px-1 text-[15px] font-black underline underline-offset-4"
            >
              Use the {model.emoji} instead
            </button>
          )}
        </div>
        {photoError && <p role="alert" className="mt-2 text-[14px] font-bold text-[#B3123A]">That photo wouldn&apos;t open. Try a JPG or a PNG.</p>}

        <label className="mt-4 block text-[15px] font-black" htmlFor="m-note">Your note, for the last page</label>
        <textarea
          id="m-note"
          value={note}
          maxLength={NOTE_MAX}
          rows={4}
          aria-describedby="m-note-help"
          onChange={(e) => {
            drop();
            setNote(e.target.value);
            saveDraft(slug, { note: e.target.value });
          }}
          className={`${field} py-3 leading-snug`}
        />
        <p id="m-note-help" className="mt-1 text-[13px] font-semibold text-[#1A1033]/70">Leave it empty and we&apos;ll print lines to write on by hand.</p>

        <fieldset className="mt-4">
          <legend className="text-[15px] font-black">Paper</legend>
          <div className="mt-1.5 flex gap-3">
            {(Object.keys(PAPERS) as Paper[]).map((p) => (
              <label key={p} className={`flex min-h-[48px] flex-1 cursor-pointer items-center justify-center rounded-xl border-[2.5px] border-[#1A1033] px-3 font-black focus-within:ring-4 focus-within:ring-[#FF4FA3]/35 ${paper === p ? "bg-[#1A1033] text-white" : "bg-white"}`}>
                <input
                  type="radio"
                  name="paper"
                  className="sr-only"
                  checked={paper === p}
                  onChange={() => {
                    drop();
                    setPaper(p);
                  }}
                />
                {PAPERS[p].label}
              </label>
            ))}
          </div>
        </fieldset>

        <button type="button" onClick={make} disabled={page > 0} aria-busy={page > 0} className={`${bigButton} mt-6 ${book ? "bg-white" : "bg-[#FF4FA3] text-white"}`}>
          {page > 0 ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" /> Drawing page {page} of {PAGES}…
            </>
          ) : book ? (
            "Make it again"
          ) : (
            "Make the PDF"
          )}
        </button>
        {failed && <p role="alert" className="mt-3 text-[15px] font-bold text-[#B3123A]">That didn&apos;t work. Try once more, or open this page in Safari or Chrome.</p>}

        {book && (
          <div ref={done} className="mt-6" role="status">
            <p className="text-[22px] leading-tight" style={display}>🎉 Done. {PAGES} pages, ready to print.</p>
            <div className="mt-3 grid gap-3">
              <a href={book.url} download={book.file.name} className={`${bigButton} bg-[#FF4FA3] text-white`}>
                <Download className="h-5 w-5" strokeWidth={3} /> Save the PDF
              </a>
              {canSend && (
                <button type="button" onClick={send} className={`${bigButton} bg-[#C9B6FF]`}>
                  <Send className="h-5 w-5" strokeWidth={3} /> Send or print it
                </button>
              )}
            </div>
            <div className="mt-4 flex snap-x gap-3 overflow-x-auto pb-2">
              {book.pages.map((u, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={u} src={u} alt={`Page ${i + 1} of ${PAGES}`} className="w-36 shrink-0 snap-start rounded border-2 border-[#1A1033]" />
              ))}
            </div>
            <p className="mt-2 text-[14px] font-semibold leading-snug text-[#1A1033]/75">
              Nothing saved? Some apps block it.{" "}
              <button type="button" onClick={copyLink} className="font-black underline underline-offset-4">{copied ? "Link copied ✓" : "Copy your private link"}</button>{" "}
              and open it in Safari or Chrome.
            </p>
          </div>
        )}
      </div>

      <ManualReader data={data} />

      <section className="mt-10">
        <h2 className="text-[24px] leading-tight" style={display}>Know another one?</h2>
        <p className="mt-2 text-[16px] font-semibold">Your purchase covers every result of this quiz. Make one for a friend.</p>
        <ModelList slug={slug} except={model.id} />
      </section>

      <p className="mt-8 text-center text-[14px] font-semibold leading-snug text-[#1A1033]/75">
        New phone? <Link href="/restore" className="font-black underline underline-offset-4">Restore it</Link> with the email you paid with. Not what you hoped for? Email{" "}
        <a href="mailto:hello@oopscupid.com" className="font-black underline underline-offset-4">hello@oopscupid.com</a> within 7 days for a full refund.
      </p>
    </Shell>
  );
}
