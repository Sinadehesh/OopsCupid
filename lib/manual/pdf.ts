/**
 * A tiny PDF writer: one full-page JPEG per page. No library, no server. The
 * file is built on the buyer's device, so the name, photo and note in it
 * never leave it. tests/funnel/manual.test.ts checks its structure.
 */

export interface PdfPage {
  jpeg: Uint8Array;
  /** Pixels. */
  width: number;
  height: number;
}

const ascii = (s: string) => {
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i) & 0xff;
  return out;
};

/** A PDF text string in UTF-16, so any name works in the document title. */
function hexText(s: string): string {
  let out = "FEFF";
  for (let i = 0; i < s.length; i++) out += s.charCodeAt(i).toString(16).padStart(4, "0").toUpperCase();
  return `<${out}>`;
}

/** The finished file's bytes. `pt` is the page size in points. */
export function pdfBytes(pages: PdfPage[], pt: [number, number], title: string): Uint8Array<ArrayBuffer> {
  const parts: Uint8Array[] = [];
  const offsets: number[] = [];
  let length = 0;
  const push = (b: Uint8Array) => {
    parts.push(b);
    length += b.length;
  };
  const object = (id: number, body: string, stream?: Uint8Array) => {
    offsets[id] = length;
    push(ascii(`${id} 0 obj\n${body}\n`));
    if (stream) {
      push(ascii("stream\n"));
      push(stream);
      push(ascii("\nendstream\n"));
    }
    push(ascii("endobj\n"));
  };

  // The second line's high bytes tell mail programs this is a binary file.
  push(ascii("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n"));
  const [w, h] = pt;
  const first = 4;
  object(1, "<< /Type /Catalog /Pages 2 0 R /ViewerPreferences << /DisplayDocTitle true >> >>");
  object(2, `<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_, i) => `${first + i * 3} 0 R`).join(" ")}] >>`);
  object(3, `<< /Title ${hexText(title)} /Creator (OopsCupid) >>`);
  pages.forEach((page, i) => {
    const id = first + i * 3;
    object(id, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${w} ${h}] /Resources << /XObject << /Im0 ${id + 2} 0 R >> >> /Contents ${id + 1} 0 R >>`);
    const draw = ascii(`q ${w} 0 0 ${h} 0 0 cm /Im0 Do Q`);
    object(id + 1, `<< /Length ${draw.length} >>`, draw);
    object(
      id + 2,
      `<< /Type /XObject /Subtype /Image /Width ${page.width} /Height ${page.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${page.jpeg.length} >>`,
      page.jpeg
    );
  });

  const start = length;
  const count = first + pages.length * 3;
  let xref = `xref\n0 ${count}\n0000000000 65535 f \n`;
  for (let id = 1; id < count; id++) xref += `${String(offsets[id]).padStart(10, "0")} 00000 n \n`;
  push(ascii(`${xref}trailer\n<< /Size ${count} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${start}\n%%EOF\n`));

  const out = new Uint8Array(length);
  let at = 0;
  for (const b of parts) {
    out.set(b, at);
    at += b.length;
  }
  return out;
}

/** "Owners-Manual-Josh.pdf": only characters every phone and computer accepts. */
export function pdfName(name: string): string {
  const safe = name.normalize("NFKD").replace(/[^A-Za-z0-9 -]/g, "").replace(/\s+/g, " ").trim();
  return `Owners-Manual${safe ? `-${safe.replace(/ /g, "-")}` : ""}.pdf`;
}
