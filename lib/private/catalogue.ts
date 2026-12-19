import type { Sku } from "@/lib/stripe/products";
import type { PrivateKitSlug, PrivateTestSlug } from "./types";

/**
 * The public face of the three Private kits: what the sales page and the
 * offer card may show before anyone pays. The kits themselves are in
 * lib/private/kits/* (server only).
 */

export interface PrivateKitMeta {
  slug: PrivateKitSlug;
  sku: Sku;
  test: PrivateTestSlug;
  title: string;
  subtitle: string;
  forWho: string;
  inside: string[];
  personal: string[];
  /** Plain statement of what it is not. */
  isNot: string;
  faq: { q: string; a: string }[];
}

const SHARED_FAQ = [
  {
    q: "How does it reach me?",
    a: "You pay on Stripe's secure page, which takes about a minute, and the kit opens on this site straight away. Your worksheets save on your device as you go. Bought it on another device? Open Restore a purchase and enter the email you paid with and the receipt number from Stripe's email.",
  },
  {
    q: "What if it isn't for us?",
    a: "Email us within 7 days of purchase and we'll refund you in full. No questions asked.",
  },
];

export const PRIVATE_KITS: PrivateKitMeta[] = [
  {
    slug: "couples-offsite",
    sku: "private-offsite",
    test: "couples-alignment-check",
    title: "The 48-Hour Couples Offsite",
    subtitle:
      "A private weekend plan for two people after an exit, a promotion or sudden money: six guided sessions, timetabled around your weakest areas, ending in a one-page charter you both sign.",
    forWho: "Couples after a company sale, an IPO, a big promotion, retirement or an inheritance, who want to come out of the change closer rather than politely apart.",
    inside: [
      "Your weekend timetable, built from your check: the areas you're furthest apart in get Saturday morning",
      "Six guided sessions: who you each are now, money and say, the calendar, closeness, the next chapter, the charter",
      "A decision-rights map for money: who decides what, above which amount, and how family requests are handled",
      "Scripts for the moments that usually stall",
      "Worksheets that save on your device as you go",
      "A one-page charter to print and sign, and a weekly rhythm for afterwards",
    ],
    personal: [
      "Opens with your own answers, and what each one means",
      "Names the places your answers pull in different directions",
      "Orders the weekend by your scores, weakest area first",
    ],
    isNot: "Not therapy, and not financial advice. It draws on published couples research (John Gottman, Sue Johnson, Esther Perel, Jan Pahl) and gives you a structure to use it.",
    faq: [
      {
        q: "Do we have to go away?",
        a: "Two nights somewhere quiet is ideal. Two days at home with the phones in a drawer works too. The sessions are written for either.",
      },
      {
        q: "One of us is more keen than the other. Will it still work?",
        a: "Yes, if both of you agree to the house rules on Friday evening. The first session is deliberately light, so the less keen partner can see what it's like before anything heavy.",
      },
      ...SHARED_FAQ,
    ],
  },
  {
    slug: "private-dating",
    sku: "private-dating",
    test: "dating-privacy-check",
    title: "The Private Dating Protocol",
    subtitle:
      "Privacy, verification and pacing for dating when you have money: a 30-minute privacy sweep, a verification ladder, a plan for what to share and when, and your own one-page protocol.",
    forWho: "Founders, executives, heirs and anyone dating after a sale, a settlement or a public career, who want to be liked for themselves and stay safe while they find out.",
    inside: [
      "The 30-minute privacy sweep: what a match can find, and how to close it",
      "The verification ladder: four quick checks before you meet anyone",
      "The disclosure ladder: what to share about your money, and when, with sentences you can use",
      "Reading interest without testing it: what to notice, and what to ignore",
      "A first-date protocol for people who are worth targeting",
      "Your own one-page protocol card to print or keep on your phone",
    ],
    personal: [
      "Opens with your own answers, and what each one means",
      "Names the places your answers pull in different directions",
      "Orders the sections by your scores, weakest area first",
    ],
    isNot: "Not legal advice, and not a suspicion manual. It draws on US Federal Trade Commission guidance, privacy law and published relationship research, and sticks to checks you can do yourself, openly.",
    faq: [
      {
        q: "Will this make me paranoid on dates?",
        a: "The opposite. The checks happen once, early and quietly, so you can stop running them in your head while you're actually on the date.",
      },
      {
        q: "Does it work outside the US?",
        a: "Yes. Where a step depends on local law, such as removing yourself from people-search sites, the kit gives the US, California and EU or UK routes.",
      },
      ...SHARED_FAQ,
    ],
  },
  {
    slug: "second-marriage",
    sku: "private-dossier",
    test: "second-marriage-money-check",
    title: "The Before-the-Lawyer Dossier",
    subtitle:
      "Everything two people marrying again should agree, and write down, before their first lawyer meeting: the full picture, the children, the home, the paperwork and the conversation itself. Ends in a one-page brief for your lawyers.",
    forWho: "Couples marrying again, or moving in for good, with children, a home, a business, a pension or an inheritance to think about.",
    inside: [
      "How agreements are treated in the US, England and Wales, Italy and the EU, in plain words",
      "The full-picture worksheet each of you fills in, and how to swap it without a fight",
      "The children: what to decide, the tools to ask your lawyer about, and how to tell them",
      "The home: the four usual arrangements, and the trap that catches people out",
      "The paperwork checklist: wills, beneficiary forms, separate lawyers and timing",
      "Scripts for raising it, and for \"Don't you trust me?\"",
      "A one-page brief to hand to each lawyer",
    ],
    personal: [
      "Opens with your own answers, and what each one means",
      "Names the places your answers pull in different directions",
      "Orders the sections by your scores, least ready first",
    ],
    isNot: "Not legal advice. It prepares the two of you for your own lawyers, so the meetings are about drafting, not discovering. Laws differ by country and state; your lawyers decide what applies.",
    faq: [
      {
        q: "We haven't decided whether we want a prenup. Is it still useful?",
        a: "Yes. Most of the dossier is about deciding what you want: the children, the home, what each of you brings. Whether that becomes a prenup, new wills or a trust is for your lawyers once you know.",
      },
      {
        q: "Does it cover our country?",
        a: "It explains the broad position in the US, England and Wales, Italy and the EU, and flags what to ask about wherever you are. The lawyers you each instruct will apply your local law.",
      },
      ...SHARED_FAQ,
    ],
  },
];

export const PRIVATE_KIT_SLUGS = PRIVATE_KITS.map((k) => k.slug) as PrivateKitSlug[];

export function privateKitMeta(slug: string): PrivateKitMeta | undefined {
  return PRIVATE_KITS.find((k) => k.slug === slug);
}

export const kitPath = (slug: PrivateKitSlug) => `/private/kits/${slug}`;

/**
 * A Private kit is sold only on its own page: the checkout route refuses any
 * other return path, so a payment can never be taken for a kit the buyer
 * would land away from.
 */
export function privateReturnOk(kit: PrivateKitSlug, returnTo: string): boolean {
  const path = returnTo.split(/[?#]/)[0].replace(/\/+$/, "");
  return path === kitPath(kit);
}

export const CLICK_TRIGGER = "One payment · Instant access · 7-day money-back guarantee";
export const PRIVACY_LINE = "Your answers never leave this browser. No name, no email, no account.";
/** By the price: Stripe takes an email for the receipt, so "no email" would not be true there. */
export const PAY_PRIVACY_LINE = "Your answers never leave this browser. No account needed; Stripe handles the payment.";
