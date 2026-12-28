import { soloPins } from "@/lib/share/soloPins";
import { KIT, SITE } from "@/lib/share/kit";
import { XMAS_KIT } from "@/lib/share/christmasKit";

export const dynamic = "force-dynamic";

/**
 * Pinterest's bulk upload file: one pin per quiz, spread over the next two
 * weeks at three a day so a new account doesn't post everything at once.
 * The board has to exist with exactly this name before uploading.
 */
const BOARD = "Relationship Quizzes";
const SLOTS = [9, 14, 20];

const cell = (v: string) => `"${v.replace(/"/g, '""')}"`;

/** ?only=christmas: just the Christmas pins (Dec 4), for an account that already has the quiz pins. */
export function GET(req: Request) {
  const only = new URL(req.url).searchParams.get("only");
  const entries = only === "solo" ? soloPins : only === "christmas" ? XMAS_KIT : KIT;
  const slots = only === "solo" ? [16, 23] : SLOTS;
  const start = new Date();
  start.setUTCDate(start.getUTCDate() + 1);
  const rows = entries.map((k, i) => {
    const day = new Date(start);
    day.setUTCDate(start.getUTCDate() + Math.floor(i / slots.length));
    day.setUTCHours(slots[i % slots.length], 0, 0, 0);
    const link = "link" in k ? k.link : `${k.url}?utm_source=pinterest&utm_medium=social&utm_campaign=pins`;
    return [k.pinTitle, `${SITE}/pins/${k.slug}.png`, BOARD, "", k.pinDescription, link, day.toISOString().slice(0, 19), k.pinKeywords ?? "relationship quiz, dating quiz, free quiz"]
      .map(cell)
      .join(",");
  });
  const csv = ["Title,Media URL,Pinterest board,Thumbnail,Description,Link,Publish date,Keywords", ...rows].join("\n");
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="oopscupid-${only === "solo" ? "solo-" : only === "christmas" ? "christmas-" : ""}pins.csv"`,
    },
  });
}
