# OopsCupid Private: the $249 line (Dec 19, 2026)

The owner's call (Dec 19): sell higher-value products to people with money,
inside OopsCupid. "If it works we push the website more and more toward that
direction." One price for the whole line, $249, so a Meta ad can pay for
itself with one sale.

Every product has the same shape: a **free check** (about 3 minutes, a free
result, a free exercise for tonight), then a **$249 kit** built from the
buyer's own answers, plus **two essays** for search that point at the check.

## The pages

Hub: `/private` (in the sitemap; the footer links to it as "OopsCupid Private").

| Free check | Kit ($249) | SKU | Essays (`/private/essays/...`) |
|---|---|---|---|
| `/private/couples-alignment-check`, "After the exit: are you two still on the same page?" (13 questions) | The 48-Hour Couples Offsite, `/private/kits/couples-offsite` | `private-offsite` | `life-after-selling-your-company-marriage`, `when-one-partner-earns-far-more` |
| `/private/dating-privacy-check`, "How much can a date find out about your money?" (14 questions) | The Private Dating Protocol, `/private/kits/private-dating` | `private-dating` | `dating-with-money-how-much-to-share`, `dating-app-privacy-when-you-have-money` |
| `/private/second-marriage-money-check`, "Marrying again: are you ready to talk to the lawyers?" (14 questions) | The Before-the-Lawyer Dossier, `/private/kits/second-marriage` | `private-dossier` | `how-to-bring-up-a-prenup-second-marriage`, `remarrying-with-adult-children-inheritance` |

Kit pages are `noindex`: the checks and essays are what search should find.
`?preview=locked` on a kit page shows the sales view even to an owner.

## How it works (the rules that matter)

- **Answers never leave the browser.** A check saves to localStorage
  (`oc_private:<check>`), worksheets to `oc_private_ws:<kit>:<id>`. Nothing
  about the answers is sent to the server, the counter or Google.
- **Paid text is server only.** `lib/private/kits/*.ts` start with
  `import "server-only"`. The kit page checks the cookie on the server and
  passes every possible note to the page; the browser picks the ones that
  match her answers. Never import a kit file into a client component.
  Checked Dec 19: no kit text in `.next/static` (only the public "What's
  inside" list from `lib/private/catalogue.ts`).
- **Entitlement:** `private/<kit>` in the cookie's `reads`, checked with
  `ownsPrivateKit`. Never use `canRead` for a kit: it returns true for the
  $19.99 all-reports buyer, who must not get a $249 kit.
- **Checkout** sells a private SKU only from its own kit page
  (`privateReturnOk` in `app/api/checkout/route.ts`). Restore works as for
  every other product (email + receipt number on `/restore`).
- **Personal, not generic:** the kit opens with her own answers quoted and
  what each means, the places her answers pull in different directions,
  her own words from the check, and the sections ordered weakest first
  (the couples kit builds its weekend timetable from her scores).
- **Tests:** `tests/funnel/private.test.ts` (scoring, bands, ordering,
  notes for every low answer, server-only imports, SKUs, checkout guard,
  cookie grant, copy rules). Run `npm run test:funnel`.

## Counting

Quiz keys are `private/<check>` (the check and its result) and
`private/kits/<kit>` (the kit's sales page). Events: `quiz_start`,
`quiz_halfway`, `quiz_complete`, `result_view`, `paywall_view`,
`checkout_click`, and the "What stopped you?" answers `nobuy_price`,
`nobuy_unsure`, `nobuy_partner`, `nobuy_trust`.

    SELECT quiz, event, sum(n) FROM "FunnelCount"
    WHERE quiz LIKE 'private/%' GROUP BY 1, 2 ORDER BY 1, 2;

    SELECT sku, count(*), sum("amountTotal") / 100.0 AS dollars
    FROM "Purchase" WHERE sku LIKE 'private-%' GROUP BY 1;

What to watch, in order: check starts per visit, completions per start,
`checkout_click` per `result_view`, purchases per `checkout_click`, and
which `nobuy_*` answer is most common. One reason dominating tells you what
to fix: price (the offer), unsure (the "what's inside" list), partner (the
couples kits), trust (proof and the refund line).

## Meta ads (6 Ps; not posted, for the owner to approve)

Each ad points at a **free check**, never straight at a $249 kit. The kit
is offered after the free result, as on the other funnels. The Pixel and
Tag Manager setup in `meta-ads.md` already covers these pages (`purchase`
fires on `/unlocked` with value and currency).

Two Meta rules shape the copy:
- Hooks are written as quotes, not "Are you...?" questions. Meta rejects
  ads that imply things about the person seeing them (its "personal
  attributes" rule), and quotes stay clear of that.
- Ads that promote online dating services need Meta's written permission.
  The Private Dating Protocol is a privacy guide, not a dating service:
  keep its picture and words about privacy and checks, never about meeting
  someone.

**Ad 1: the Couples Alignment Check**
- Primary text:
  "We sold the company. Then the quiet started."
  For couples after an exit, a big promotion or sudden money: take the free check before the next "we should talk".
  The Couples Alignment Check: oopscupid.com/private/couples-alignment-check
  13 questions, about 3 minutes, and your answers stay on your phone. Free, result on screen, no sign-up. The full weekend plan is $249 if you want it.
- Headline: "After the exit: still on the same page?"
- Button: Learn more

**Ad 2: the Dating Exposure Check**
- Primary text:
  "I don't want a date to know my net worth before they know me."
  If you date with money behind you: see what a match could find, tonight.
  The Dating Exposure Check: oopscupid.com/private/dating-privacy-check
  14 questions, about 3 minutes, and your answers never leave your phone. Free, no sign-up. The full Private Dating Protocol is $249 if you want it.
- Headline: "How much can a date find out?"
- Button: Learn more

**Ad 3: the Second Marriage Readiness Check**
- Primary text:
  "We're marrying again, and nobody wants to be the one who brings up the prenup."
  For couples marrying again with children, a home or a business in the picture: check where you stand before the first lawyer meeting.
  The Second Marriage Readiness Check: oopscupid.com/private/second-marriage-money-check
  14 questions, about 3 minutes. Free, result on screen, no sign-up. The Before-the-Lawyer Dossier is $249 if you want the full plan. Not legal advice: it gets you ready for your lawyers.
- Headline: "Ready to talk to the lawyers?"
- Button: Learn more

**A first test, when you decide to spend (your call; it costs money).**
One sales campaign optimised for Purchase, three ad sets (one per check),
the same daily budget each, USA, broad audience, ages that fit the story
(roughly 30 to 60 for the couples check, 28 to 55 for dating, 35 to 65 for
marrying again). Run 7 days before judging. A sale is worth about $240
after Stripe's fee (2.9% + 30 cents on a US card), so that is the most a
purchase can cost before it loses money. With a small budget you will
mostly be measuring check starts and checkout clicks, not sales: judge
the first week on `checkout_click` per click from the ad.

## Sources used (and not used)

- Couples: Gottman (bids for connection, State of the Union meeting,
  gentle start-up); Dew, Britt and Huston 2012 (Family Relations 61(4));
  Moen, Kim and Hofmeister 2001 (Social Psychology Quarterly 64(1));
  Goldbart and DiFuria on sudden wealth (not a diagnosis); Bertrand,
  Kamenica and Pan 2015 (QJE 130(2)); Pahl 1989.
- Dating: FTC romance-scam guidance (never send money to someone you
  haven't met in person; gift cards, wires or crypto mean a scam;
  ReportFraud.ftc.gov, ic3.gov); California's DROP (open to consumers from
  1 Jan 2026, brokers process requests from 1 Aug 2026, every 45 days);
  GDPR Art. 17; Altman and Taylor 1973; Clark and Mills 1979.
- Second marriage: UPAA (adopted in more than half of US states);
  California Family Code s.1615 (7 days, counsel or a waiver); ERISA
  spousal waivers only after the wedding; Radmacher v Granatino [2010]
  UKSC 42; Wills Act 1837 s.18; Italy (no statute on prenups,
  Cassazione ord. 20415 of 21 July 2025, separazione dei beni, legittima,
  art. 540); EU Regulation 2016/1103 (18 states, from 29 Jan 2019); Brown
  and Lin 2012 (gray divorce); Papernow on stepfamilies.
- **Not used:** the "75% of founders regret selling" figure (no primary
  source found). Don't add it.

## Next

Products 4 and 5 from the owner's Dec 19 brief: a quiet-separation and
pre-lawyer readiness kit, and "When You're the Rich One" (a wealth gap
between partners, family requests and boundaries). Same shape, same price.
