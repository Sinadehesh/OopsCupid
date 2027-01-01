import { pinFeed } from "@/lib/share/pinFeed";

export const dynamic = "force-dynamic";

/** /pins.xml: the feed Pinterest turns into pins by itself, three new ones a day. */
export function GET() {
  return new Response(pinFeed(new Date()), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=0, s-maxage=1800" },
  });
}
