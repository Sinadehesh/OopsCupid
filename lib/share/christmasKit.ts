import type { KitEntry } from "./kit";
import { blurb, caption, type SixPs } from "./sixPs";
import { CHRISTMAS_PAGES, freeGiftIdeas, giftCount, messageCount, messageGroups, type Who } from "@/lib/seo/christmas";

/**
 * Pins and slideshows for the Christmas pages (Dec 4, 2026), so Pinterest
 * (where "christmas messages for boyfriend" is searched all December) and
 * the daily reels lead to them. Built from the same text as the pages.
 */
const SITE = "https://www.oopscupid.com";
const INK = "#1A1033";
const TAGS = "#christmas #christmasgift #boyfriendgift #giftideas";
const TAGS_GF = "#christmas #christmasgift #girlfriendgift #giftideas";

function entry(d: {
  slug: string;
  title: string;
  emoji: string;
  bg: string;
  badge: string;
  pinLines: string[];
  pinMore: string;
  pinCta: string;
  pinTitle: string;
  ps: SixPs;
  tags: string;
  slides: KitEntry["slides"];
}): KitEntry {
  const page = CHRISTMAS_PAGES.find((p) => p.slug === d.slug)!;
  return {
    slug: d.slug,
    url: `${SITE}/${d.slug}`,
    title: d.title,
    emoji: d.emoji,
    bg: d.bg,
    fg: INK,
    badge: d.badge,
    pinLines: d.pinLines,
    pinStyle: "type",
    pinMore: d.pinMore,
    pinCta: d.pinCta,
    slides: d.slides,
    ps: d.ps,
    tiktok: caption(d.ps, d.tags),
    pinTitle: d.pinTitle.slice(0, 100),
    pinKeywords: page.terms.join(", "),
    pinDescription: `${page.description} ${blurb(d.ps)}`.slice(0, 500),
  };
}

const shortest = (xs: string[], n: number) => [...xs].sort((a, b) => a.length - b.length).slice(0, n);

function forWho(who: Who): KitEntry[] {
  const b = who === "boyfriend" ? "bf" : "gf";
  const He = who === "boyfriend" ? "him" : "her";
  const Bf = who === "boyfriend" ? "Boyfriend" : "Girlfriend";
  const tags = who === "boyfriend" ? TAGS : TAGS_GF;
  const groups = messageGroups(who);
  const short = groups.find((g) => g.id === "short")!.messages;
  const funny = groups.find((g) => g.id === "funny")!.messages;
  const count = messageCount(who);
  const ideas = freeGiftIdeas(who).flatMap((g) => g.ideas);
  const gifts = giftCount(who);
  return [
    entry({
      slug: `christmas-messages-for-${who}`,
      title: `Christmas messages for your ${who}`,
      emoji: "💌",
      bg: "#FFD1E8",
      badge: `${count} to copy · free`,
      pinLines: shortest(short, 4),
      pinMore: `+ ${count - 4} more: sweet, funny, deep and long distance`,
      pinCta: "Copy one, free →",
      pinTitle: `Christmas Messages for Your ${Bf} (${count} to Copy, Free)`,
      ps: {
        hook: `Christmas texts for your ${who}, ready to send 💌`,
        people: `If you never know what to write in ${who === "boyfriend" ? "his" : "her"} card`,
        cta: `save this and send ${He} one 👇`,
        product: `Copy any of the ${count} Christmas messages`,
        place: `oopscupid.com/${b}-xmas`,
        process: `${count} messages in 8 styles, tap one to copy it, takes a minute`,
        price: "Free, no sign-up",
      },
      tags,
      slides: [
        { kind: "hook", emoji: "💌", title: `Christmas texts for your ${who}`, sub: "Steal one 👇" },
        { kind: "list", heading: "Short and sweet", lines: shortest(short, 4) },
        { kind: "list", heading: "Funny", lines: shortest(funny, 3) },
        { kind: "end", title: `${count - 7} more, free to copy`, sub: "Sweet, deep, card messages and long distance:", cta: `oopscupid.com/${b}-xmas` },
      ],
    }),
    entry({
      slug: `christmas-letter-to-${who}`,
      title: `Christmas letter to your ${who}`,
      emoji: "✍️",
      bg: "#FFE68A",
      badge: "Free letter builder",
      pinLines: ["💗 A moment from this year", `🫶 One thing you love about ${He}`, "✨ A wish for next year", "✍️ It writes the letter for you"],
      pinMore: "+ 5 templates to copy: sweet, funny, deep",
      pinCta: "Write it, free →",
      pinTitle: `Christmas Letter to My ${Bf}: Free Builder + 5 Templates`,
      ps: {
        hook: `Write ${He} a Christmas letter in 5 minutes ✍️`,
        people: "If you want to say more than \"Merry Christmas\" this year",
        cta: "tap the link and answer 6 short questions 👇",
        product: "The free builder writes the whole letter for you",
        place: `oopscupid.com/${b}-letter`,
        process: "6 short questions, about 5 minutes, then copy or print it",
        price: "Free, no sign-up, nothing you type is saved",
      },
      tags,
      slides: [
        { kind: "hook", emoji: "✍️", title: `Write ${He} a Christmas letter in 5 minutes`, sub: "Even if you're bad with words 👇" },
        { kind: "list", heading: "Answer 3 things", lines: ["💗 A moment from this year you loved", `🫶 Finish this: "I love the way you…"`, `✨ Finish this: "Next year, I can't wait to…"`] },
        { kind: "end", title: "It writes the letter for you", sub: "Free letter builder, plus 5 templates:", cta: `oopscupid.com/${b}-letter` },
      ],
    }),
    entry({
      slug: `free-christmas-gifts-for-${who}`,
      title: `Free Christmas gifts for your ${who}`,
      emoji: "🎁",
      bg: "#B8F2D8",
      badge: `${gifts} ideas · cost nothing`,
      pinLines: shortest(ideas.map((i) => i.title), 4).map((t) => `🎁 ${t}`),
      pinMore: `+ ${gifts - 4} more that mean more than money`,
      pinCta: `See all ${gifts}, free →`,
      pinTitle: `Free Christmas Gifts for Your ${Bf}: ${gifts} Ideas That Cost Nothing`,
      ps: {
        hook: `Free Christmas gifts that mean more than anything you could buy 🎁`,
        people: `If money's tight this year but you still want ${He} to feel special`,
        cta: "save this for December 👇",
        product: `See all ${gifts} free gift ideas, two you can make online`,
        place: `oopscupid.com/${b}-gifts`,
        process: `${gifts} ideas, from 15 minutes to an evening each`,
        price: "Free, every one of them",
      },
      tags,
      slides: [
        { kind: "hook", emoji: "🎁", title: `Free Christmas gifts for your ${who}`, sub: "They cost nothing. They mean more 👇" },
        { kind: "list", heading: "Ideas", lines: shortest(ideas.map((i) => i.title), 4) },
        { kind: "end", title: `${gifts - 4} more ideas`, sub: "All free, two you can make online:", cta: `oopscupid.com/${b}-gifts` },
      ],
    }),
  ];
}

export const XMAS_KIT: KitEntry[] = [
  ...forWho("boyfriend"),
  ...forWho("girlfriend"),
  entry({
    slug: "free-personalized-christmas-gift",
    title: "Free personalised Christmas gift",
    emoji: "🎄",
    bg: "#C9B6FF",
    badge: "Make it in 5 minutes",
    pinLines: ["🎁 A quiz about you, sent wrapped", "✍️ A letter written from your answers", "💌 Christmas messages to copy", "🎄 For a partner, bestie or family"],
    pinMore: "Free, no sign-up, nothing to download",
    pinCta: "Make one, free →",
    pinTitle: "Free Personalized Christmas Gift You Can Make in 5 Minutes",
    ps: {
      hook: "A free Christmas gift that's actually personal 🎄",
      people: "If you want something for your bestie, partner or family that only you could give",
      cta: "make one and send it today 👇",
      product: "Make a quiz about you as a gift, or a letter from your answers",
      place: "oopscupid.com/xmas",
      process: "10 questions or 6 prompts, about 5 minutes",
      price: "Free, no sign-up",
    },
    tags: "#christmas #christmasgift #diygift #giftideas",
    slides: [
      { kind: "hook", emoji: "🎄", title: "A free Christmas gift that's actually personal", sub: "Make it in 5 minutes 👇" },
      { kind: "list", heading: "Pick one", lines: ["🎁 A quiz about you, sent wrapped", "✍️ A letter written from your answers", "💌 Messages to copy into a card"] },
      { kind: "end", title: "Free, no sign-up", sub: "Make yours now:", cta: "oopscupid.com/xmas" },
    ],
  }),
];
