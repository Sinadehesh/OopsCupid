/**
 * THE OWNER'S MANUAL: everything about it that is public (safe for the
 * browser). Which quizzes sell it, what each result's model is called, and
 * the words on the offer. The manuals themselves are paid content and live in
 * lib/manual/content (server only).
 */

export const MANUAL_SLUGS = [
  "golden-retriever-or-black-cat-boyfriend",
  "what-kind-of-girlfriend-am-i",
  "is-my-boyfriend-stupid",
  "is-my-girlfriend-dumb",
] as const;
export type ManualSlug = (typeof MANUAL_SLUGS)[number];

export const isManualSlug = (slug: unknown): slug is ManualSlug =>
  typeof slug === "string" && (MANUAL_SLUGS as readonly string[]).includes(slug);

export interface ManualModel {
  /** The quiz's own result id. */
  id: string;
  /** "Model" on the cover. */
  model: string;
  emoji: string;
  /** Page colour. Ink text on it passes contrast. */
  tint: string;
  /** The offer's headline and the line under it on the result page. */
  headline: string;
  sub: string;
}

export interface ManualLine {
  slug: ManualSlug;
  /** "type": a which-one quiz. "funnel": a 12-question quiz. */
  kind: "type" | "funnel";
  /** Which he/she words the manual uses. */
  who: "he" | "she";
  /** Is it about her partner, or about the person who took the quiz? */
  about: "partner" | "self";
  /** The heading and note on the page that quotes the quiz answers. */
  reportTitle: string;
  reportNote: string;
  /** Question id to a short label for that page. */
  topics: Record<string, string>;
  models: ManualModel[];
}

export const PAGES = 8;

const GOLD = "#FFD166";
const LILAC = "#C9B6FF";
const ORANGE = "#FFB07A";
const HONEY = "#F0C48A";
const MINT = "#A9E8CD";
const ROSE = "#FFA3CC";
const SKY = "#AED6FF";
const CORAL = "#FFB3B3";

const HIM = "He didn't come with a manual. Now he does.";
const ME = "You didn't come with a manual. Now you do.";

export const MANUAL_LINES: Record<ManualSlug, ManualLine> = {
  "golden-retriever-or-black-cat-boyfriend": {
    slug: "golden-retriever-or-black-cat-boyfriend",
    kind: "type",
    who: "he",
    about: "partner",
    reportTitle: "Test report",
    reportNote: "Ten checks, carried out at home by someone who knows him.",
    topics: {
      q1: "When you walk in",
      q2: "Texting",
      q3: "At a party",
      q4: "When you're upset",
      q5: "Idea of romance",
      q6: "What his friends say",
      q7: "Love language",
      q8: "In an argument",
      q9: "Dream weekend",
      q10: "The family verdict",
    },
    models: [
      {
        id: "golden",
        model: "Golden Retriever Boyfriend",
        emoji: "🐶",
        tint: GOLD,
        headline: HIM,
        sub: "Eight printable pages on how to run a Golden Retriever, built from the ten answers you just gave. Put his name on it, hand it over and wait for him to read it out loud to everyone.",
      },
      {
        id: "blackcat",
        model: "Black Cat Boyfriend",
        emoji: "🐈‍⬛",
        tint: LILAC,
        headline: HIM,
        sub: "Eight printable pages on how to run a Black Cat, built from the ten answers you just gave. He'll read it in silence. One corner of his mouth will move. That's a rave review.",
      },
      {
        id: "fox",
        model: "Fox Boyfriend",
        emoji: "🦊",
        tint: ORANGE,
        headline: HIM,
        sub: "Eight printable pages on how to run a Fox, built from the ten answers you just gave. He'll be flattered for about a week.",
      },
      {
        id: "bear",
        model: "Teddy Bear Boyfriend",
        emoji: "🐻",
        tint: HONEY,
        headline: HIM,
        sub: "Eight printable pages on how to run a Teddy Bear, built from the ten answers you just gave. He'll say you didn't have to. Then he'll read it twice.",
      },
    ],
  },
  "what-kind-of-girlfriend-am-i": {
    slug: "what-kind-of-girlfriend-am-i",
    kind: "type",
    who: "she",
    about: "self",
    reportTitle: "In her own words",
    reportNote: "Ten settings, reported by the unit herself.",
    topics: {
      q1: "When you've had a bad day",
      q2: "Ideal date night",
      q3: "Texting",
      q4: "When she's upset",
      q5: "Meeting your friends",
      q6: "What her friends say",
      q7: "Soundtrack",
      q8: "If you forget the date",
      q9: "How she says ‘I love you’",
      q10: "Known flaw",
    },
    models: [
      {
        id: "golden",
        model: "Golden Retriever Girlfriend",
        emoji: "🐶",
        tint: GOLD,
        headline: ME,
        sub: "Eight printable pages on how to look after a Golden Retriever, built from your ten answers. Print it, hand it over, let them study.",
      },
      {
        id: "blackcat",
        model: "Black Cat Girlfriend",
        emoji: "🐈‍⬛",
        tint: LILAC,
        headline: ME,
        sub: "Eight printable pages on how to look after a Black Cat, built from your ten answers. It says the soft things, so you don't have to.",
      },
      {
        id: "mum",
        model: "Mum Girlfriend",
        emoji: "🧺",
        tint: MINT,
        headline: ME,
        sub: "Eight printable pages on how to look after the one who looks after everybody, built from your ten answers. Leave it where they'll find it. On the dishwasher, say.",
      },
      {
        id: "maincharacter",
        model: "Main Character Girlfriend",
        emoji: "🎬",
        tint: ROSE,
        headline: ME,
        sub: "Eight printable pages on how to live with a Main Character, built from your ten answers. Your name goes on the cover. Obviously.",
      },
      {
        id: "bestie",
        model: "Bestie Girlfriend",
        emoji: "🫶",
        tint: SKY,
        headline: ME,
        sub: "Eight printable pages on how to look after a Bestie, built from your ten answers. Rude in places. So are you.",
      },
    ],
  },
  "is-my-boyfriend-stupid": {
    slug: "is-my-boyfriend-stupid",
    kind: "funnel",
    who: "he",
    about: "partner",
    reportTitle: "Test report",
    reportNote: "Twelve checks, carried out at home. Nothing was invented.",
    topics: {
      "1": "The ketchup",
      "2": "The dishes",
      "3": "Birthdays",
      "4": "The cheese run",
      "5": "The sweater",
      "6": "The weekend away",
      "7": "Being told",
      "8": "The sick day",
      "9": "‘Cleaning’ the kitchen",
      "10": "The dentist",
      "11": "The groceries",
      "12": "The bills",
    },
    models: [
      {
        id: "weaponized",
        model: "Selectively Helpless",
        emoji: "😇",
        tint: CORAL,
        headline: "He works perfectly. Here's the manual that proves it.",
        sub: "Eight printable pages that say it with a straight face: what he says and what it means, how to switch him back on, and eight vouchers he owes you. Leave it by the dishwasher.",
      },
      {
        id: "golden-retriever",
        model: "Golden Retriever Brain",
        emoji: "🐕",
        tint: GOLD,
        headline: "Zero thoughts, all heart, and now a manual.",
        sub: "Eight printable pages on how to run him, with your twelve answers written up as a test report. Put his name on it. He'll love it, then lose it.",
      },
      {
        id: "selective",
        model: "Sweet But Selective",
        emoji: "🙃",
        tint: LILAC,
        headline: "Half can't, half won't. The manual covers both.",
        sub: "Eight printable pages, including how to tell which half you're talking to, with your twelve answers written up as a test report.",
      },
      {
        id: "competent",
        model: "Functioning Adult",
        emoji: "🏆",
        tint: MINT,
        headline: "He passed. Give him something to show for it.",
        sub: "Eight printable pages of praise dressed up as a manual, with your twelve answers written up as his test report. A thank-you he can keep.",
      },
    ],
  },
  "is-my-girlfriend-dumb": {
    slug: "is-my-girlfriend-dumb",
    kind: "funnel",
    who: "she",
    about: "partner",
    reportTitle: "Test report",
    reportNote: "Twelve checks, carried out at home. Nothing was invented.",
    topics: {
      "1": "The keys",
      "2": "The dishwasher",
      "3": "Birthdays",
      "4": "The oat milk run",
      "5": "The hoodie",
      "6": "The trip",
      "7": "Being told",
      "8": "The sick day",
      "9": "‘Cleaning’ the bathroom",
      "10": "The passport",
      "11": "The groceries",
      "12": "The bills",
    },
    models: [
      {
        id: "weaponized",
        model: "Selectively Helpless",
        emoji: "😇",
        tint: CORAL,
        headline: "She works perfectly. Here's the manual that proves it.",
        sub: "Eight printable pages that say it with a straight face: what she says and what it means, how to switch her back on, and eight vouchers she owes you. Leave it by the dishwasher.",
      },
      {
        id: "golden-retriever",
        model: "Certified Silly Goose",
        emoji: "🪿",
        tint: SKY,
        headline: "She's a certified goose. This is the paperwork.",
        sub: "Eight printable pages on how to live with her, with your twelve answers written up as a test report. Put her name on it. Make a copy, because she'll lose this one.",
      },
      {
        id: "selective",
        model: "Sweet But Selective",
        emoji: "🙃",
        tint: LILAC,
        headline: "Half can't, half won't. The manual covers both.",
        sub: "Eight printable pages, including how to tell which half you're talking to, with your twelve answers written up as a test report.",
      },
      {
        id: "competent",
        model: "Functioning Adult",
        emoji: "🏆",
        tint: MINT,
        headline: "She passed. Give her something to show for it.",
        sub: "Eight printable pages of praise dressed up as a manual, with your twelve answers written up as her test report. A thank-you she can keep.",
      },
    ],
  },
};

export const manualModel = (slug: ManualSlug, type: string): ManualModel | undefined =>
  MANUAL_LINES[slug].models.find((m) => m.id === type);

/** Where a manual opens after paying (and where it can be bought). */
export const manualPath = (slug: ManualSlug, type?: string) => `/owners-manual/${slug}${type ? `?type=${type}` : ""}`;

/** The quiz and result a manual's own page is for, or null. The checkout sells it nowhere else. */
export function manualReturn(path: string): { slug: ManualSlug; type?: string } | null {
  const m = path.match(/^\/?owners-manual\/([a-z0-9-]+)(?:\?type=([a-z-]+))?$/);
  if (!m || !isManualSlug(m[1])) return null;
  if (m[2] && !manualModel(m[1], m[2])) return null;
  return { slug: m[1], type: m[2] };
}

/** What a 12-question quiz's three kinds of answer are called in the "Ingredients" box. */
export const ANSWER_KINDS: Record<string, string> = { A: "Can, but won't", B: "Can't, but tries", C: "Just does it" };

/** "Make his manual": the button's words before a name is typed. */
export function makeManualLabel(slug: ManualSlug): string {
  const line = MANUAL_LINES[slug];
  return `Make ${line.about === "self" ? "my" : line.who === "he" ? "his" : "her"} manual`;
}

/** What's inside, as four short lines for an email. */
export function manualBullets(slug: ManualSlug): string[] {
  const line = MANUAL_LINES[slug];
  const who = line.about === "self" ? "you say" : line.who === "he" ? "he says" : "she says";
  return [
    `What ${who}, and what it really means`,
    `Your ${line.kind === "type" ? "ten" : "twelve"} answers, written up as an official report`,
    "Troubleshooting, a care schedule and a list of nevers",
    "Eight vouchers to cut out, and a warranty to sign",
  ];
}

/** "Golden Retriever Boyfriend", or the kind of answer, for the "Ingredients" box. */
export const mixLabel = (slug: ManualSlug, t: string) => manualModel(slug, t)?.model ?? ANSWER_KINDS[t] ?? t;

/** The line at the foot of the cover. `other` is who made it, or for a manual about herself, who it's for. */
export function manualCredit(slug: ManualSlug, type: string, other?: string): string {
  if (MANUAL_LINES[slug].about === "self") return other ? `Issued to ${other}` : "Handle with love";
  if (other) return `Prepared by ${other}`;
  return type === "weaponized" ? "Prepared with patience" : "Prepared with love";
}
