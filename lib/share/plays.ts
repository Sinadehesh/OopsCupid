import { isFunnelSlug } from "@/lib/funnel/slugs";
import { TEST_DECKS } from "./testDecks";
import { FLAG_CARDS, type FlagCard } from "@/lib/quizzes/flagGame";
import { KNOW_QUIZZES, type KnowQuiz } from "@/lib/knowme/knowme";
import { TICK_GAMES } from "@/lib/quizzes/tickGames";
import { tickTestBySlug } from "@/lib/quizzes/tickTests";
import { SITE, kitEntry, post, type Deck, type Slide } from "./kit";
import type { SixPs } from "./sixPs";
import { HINGE_PLAY } from "./hingeKit";

/**
 * PLAY-ALONG POSTS: slideshows she does something with, not just reads.
 *
 * In a search of TikTok and Instagram in November 2026, the relationship
 * posts that reached hundreds of thousands of people from small accounts
 * were tests she runs on him or with her friends: "how well do you know
 * your bf?", boyfriend tests, red or green flag calls. Their comments fill
 * up with scores, and people send them on. These are that shape, built from
 * the site's own games so the post and the page always match:
 *  - red flag or green flag: call it, swipe for the verdict and the reason;
 *  - ask him / send to your bestie: the friend quiz's questions, out loud;
 *  - bingo: one card to screenshot and mark.
 *
 * Each ends on a short address (oopscupid.com/bf) that is easy to type,
 * since a new TikTok account can't have a link in its bio.
 */

const RGF_BG = "#FFD1E8";

/** Each part opens on a card people argue about, and mixes red, green and beige. */
const RGF_PARTS = [
  ["g2", "g4", "g1", "g3", "g5"],
  ["g9", "g7", "g6", "g10", "g8"],
  ["g15", "g14", "g13", "g12", "g11", "g16"],
];

/** The verdict slide says "Beige flag" itself, so the reason drops it. */
function reason(c: FlagCard) {
  const why = c.beige ? c.why.replace(/^Beige( flag)?[:.,]\s*/, "") : c.why;
  return why.charAt(0).toUpperCase() + why.slice(1);
}

function flagDeck(ids: string[], part: number): Deck {
  const cards = ids.map((id) => FLAG_CARDS.find((c) => c.id === id)!);
  return {
    slug: `red-or-green-${part}`,
    url: `${SITE}/red-flag-or-green-flag`,
    title: `Red flag or green flag? Part ${part}`,
    emoji: "🚩",
    bg: RGF_BG,
    slides: [
      { kind: "hook", emoji: "🚩", title: `Red flag or green flag? Part ${part}`, sub: "Call each one before you swipe. Keep score 👇" },
      ...cards.flatMap((c, i): Slide[] => [
        { kind: "flag", n: `${i + 1}/${cards.length}`, text: c.text },
        { kind: "verdict", flag: c.flag, beige: c.beige, why: reason(c) },
      ]),
      { kind: "end", title: `How many did you get right?`, sub: `Comment your score 👇 All ${FLAG_CARDS.length} are in the free game:`, cta: "oopscupid.com/flags" },
    ],
    ...post(
      {
        hook: `Red flag or green flag? 🚩💚 Part ${part}`,
        people: "If you're dating again and want to check your radar",
        cta: "call each one before you swipe and comment your score 👇",
        product: `Play all ${FLAG_CARDS.length} cards in the red flag or green flag game`,
        place: "oopscupid.com/flags",
        process: `${FLAG_CARDS.length} dating moments, one swipe each, about 3 minutes`,
        price: "Free, no sign-up",
      },
      "#redflags #greenflags #beigeflag #datingadvice"
    ),
  };
}

/** The question as she'd ask it: "My comfort food?", "When we argue, I…". */
const asked = (me: string) => (/[…?]$/.test(me) ? me : `${me}?`);

function askDeck(q: KnowQuiz, d: { slug: string; bg: string; title: string; sub: string; endTitle: string; endSub: string; cta: string; ps: SixPs; tags: string }): Deck {
  return {
    slug: d.slug,
    url: `${SITE}${q.page}`,
    title: d.title,
    emoji: q.emoji,
    bg: d.bg,
    slides: [
      { kind: "hook", emoji: q.emoji, title: d.title, sub: d.sub },
      ...q.questions.map((x, i): Slide => ({ kind: "ask", n: `${i + 1}/${q.questions.length}`, q: asked(x.me), options: x.options })),
      { kind: "end", title: d.endTitle, sub: d.endSub, cta: d.cta },
    ],
    ...post(d.ps, d.tags),
  };
}

const ASK_HIM = askDeck(KNOW_QUIZZES.boyfriend, {
  slug: "ask-him",
  bg: "#FFC9A8",
  title: "Ask your boyfriend these about you",
  sub: "10 questions, no hints. Keep score 👇",
  endTitle: "What did he get out of 10? 👀",
  endSub: "Comment his score 👇 Or send him the real quiz. It scores him for you:",
  cta: "oopscupid.com/bf",
  ps: {
    hook: "Ask your boyfriend these about you 🫣",
    people: "If he swears he always listens",
    cta: "ask him all 10 and comment his score 👇",
    product: "Or send him the real quiz, it scores him for you",
    place: "oopscupid.com/bf",
    process: "10 questions about you, about 2 minutes to make",
    price: "Free, no sign-up",
  },
  tags: "#howwelldoyouknowme #boyfriendtest #couplestiktok #relationshipquiz",
});

const ASK_BESTIE = askDeck(KNOW_QUIZZES.bestie, {
  slug: "ask-bestie",
  bg: "#BDE3FF",
  title: "Send this to your bestie",
  sub: "How many can she get right about you? Keep score 👇",
  endTitle: "What did she get out of 10? 👀",
  endSub: "Comment her score 👇 Or make your own quiz for the group chat:",
  cta: "oopscupid.com/bestie",
  ps: {
    hook: "Send this to your bestie 👯",
    people: "If you think your bestie knows everything about you",
    cta: "ask her all 10 and comment her score 👇",
    product: "Make your own quiz for the group chat",
    place: "oopscupid.com/bestie",
    process: "10 taps about you, about a minute to make",
    price: "Free, no sign-up",
  },
  tags: "#howwelldoyouknowme #bestie #bestfriendquiz #friendshiptok",
});

/** The Christmas gift quiz (Dec 4): she asks these out loud, then makes the real one. */
const ASK_GIFT = askDeck(KNOW_QUIZZES.gift, {
  slug: "ask-gift",
  bg: "#FFE68A",
  title: "Make your people a quiz for Christmas",
  sub: "Ask them these about you. Keep score 👇",
  endTitle: "What did they get out of 10? 🎁",
  endSub: "Make it a real gift: your quiz, your note at the end:",
  cta: "oopscupid.com/gift",
  ps: {
    hook: "The most personal Christmas present costs nothing 🎁",
    people: "If you want something personal for your bestie, your partner or your family",
    cta: "ask them these and comment their score 👇",
    product: "Make it a real quiz gift with your own note at the end",
    place: "oopscupid.com/gift",
    process: "10 festive questions about you, about 2 minutes to make",
    price: "Free, no sign-up",
  },
  tags: "#christmasgift #giftideas #howwelldoyouknowme #bestie",
});

function bingoDeck(slug: string): Deck | null {
  const t = tickTestBySlug(slug);
  const game = TICK_GAMES[slug];
  if (!t || game?.mode !== "bingo") return null;
  // "Stamp everything he's done. Full line = BINGO." keeps only what follows the stamping.
  const rules = game.how.split(/(?<=\.)\s+/).slice(1).join(" ");
  const friends = /friend/.test(slug);
  // Pages that now run the 12-question quiz instead of the stamp game.
  const funnel = isFunnelSlug(slug);
  const tags = friends ? "#bingo #friendshiptok #besties #quiz" : "#bingo #relationshiptok #datingadvice #quiz";
  return {
    slug: `bingo-${slug}`,
    url: `${SITE}/${slug}`,
    title: game.name,
    emoji: t.emoji,
    bg: t.bg,
    slides: [
      { kind: "hook", emoji: t.emoji, title: game.name, sub: `Screenshot the next slide and mark yours. ${rules}`.trim() },
      { kind: "bingo", name: game.name, items: t.items.map((i) => i.text) },
      { kind: "end", title: "Got a BINGO? 👀", sub: funnel ? "Comment how many you marked 👇 Then take the free 2-minute quiz:" : "Comment how many you marked 👇 Play it free, with real stamps:" },
    ],
    ...post(
      {
        hook: `${game.name} ${t.emoji}`,
        people: friends ? "If you've got a friend who leaves you feeling worse" : "If you're dating someone and keep second-guessing it",
        cta: "screenshot the card, mark yours and comment how many 👇",
        product: funnel ? `Take the "${t.short || t.question}" quiz` : `Play "${game.name}" with real stamps`,
        place: `oopscupid.com/${slug}`,
        process: funnel ? "12 questions, about 2 minutes" : `${t.items.length} squares, about 30 seconds`,
        price: "Free, no sign-up",
      },
      tags
    ),
  };
}

const [RGF1, RGF2, RGF3] = RGF_PARTS.map((ids, i) => flagDeck(ids, i + 1));
const bingo = (slug: string) => bingoDeck(slug);

/** In posting order, mixed so two days in a row never look the same. */
export const PLAYS: Deck[] = [
  RGF1,
  ASK_GIFT,
  ASK_HIM,
  bingo("is-he-a-pick-me-boy"),
  RGF2,
  bingo("is-it-a-situationship"),
  // Dec 18: the Hinge play-along for the January rush on the apps, between two other formats.
  HINGE_PLAY,
  ASK_BESTIE,
  RGF3,
  bingo("is-he-a-player"),
  bingo("first-month-red-flags"),
  bingo("is-my-boyfriend-toxic"),
  bingo("is-my-fwb-catching-feelings"),
  bingo("is-my-friend-a-pick-me"),
  bingo("anxious-avoidant-trap"),
  bingo("things-my-friend-says"),
  bingo("is-my-friend-jealous-of-me"),
  bingo("is-my-friend-manipulative"),
  bingo("are-you-the-therapist-friend"),
].filter((d): d is Deck => d !== null);

/** Any slideshow by its slug: a play-along post or a quiz's own. */
export function deckFor(slug: string): Deck | undefined {
  return PLAYS.find((d) => d.slug === slug) ?? TEST_DECKS.find((d) => d.slug === slug) ?? kitEntry(slug);
}
