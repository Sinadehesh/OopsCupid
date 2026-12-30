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
| `/private/separation-readiness-check`, "Thinking about separating: do you know where you stand?" (15 questions) | The Quiet Separation Playbook, `/private/kits/quiet-separation` | `private-separation` (Stripe name: "The Readiness File") | `preparing-for-divorce-checklist`, `how-to-tell-your-spouse-you-want-a-divorce` |
| `/private/wealth-gap-check`, "When you're the one with the money: is it shaping your relationship?" (15 questions) | When You're the Rich One, `/private/kits/rich-one` | `private-rich-one` | `how-to-split-bills-when-one-partner-earns-more`, `family-asking-for-money-how-to-say-no` |

**Free only, no kit (the owner's choice, Dec 30, 2026: "Yes, free test
first"):** `/private/reading-him-check`, "You read people for a living. Why
not him?" (15 questions). Short address for films and captions:
`/why-not-him`. A test without `kit` in `lib/private/tests.ts` shows no
offer, no price and no `paywall_view`. In its place: her own line quoted
back, one free quiz that fits her weakest area (`area.next`), the question
"What would help you most from here?" (`WantPoll.tsx`) and "Send it to a
friend". **Something to buy comes only after about 100 women have finished
it** (`quiz_complete`), made from the `want_*` answers, at a price the
owner chooses.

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
- **Discreet pages** (the separation check, its kit and its essays; the
  list is `lib/private/discreet.ts`, kept in step by the test):
  - **Quick exit** replaces the header links. One tap, or the Shift key
    tapped on its own three times (the GOV.UK "Exit this page" pattern),
    swaps the page for google.com with `location.replace`, so Back skips it.
    Shift held for capitals doesn't count.
  - **Clear my answers from this device** (on the result and at the end of
    the kit's personal panel) removes the check and that kit's worksheets,
    after a confirm. Other checks and kits stay.
  - **Safety first, free:** answering "afraid" (s1) or "account for
    everything" (s2) shows a safety card with helplines (US 1-800-799-7233
    or text START to 88788; England 0808 2000 247; Wales 0808 80 10 800;
    Scotland 0800 027 1234; Northern Ireland 0808 802 1414; Italy 1522,
    in English on weekdays 8:00 to 20:00) above the
    result and above the kit's notes, and the offer adds "speak to an
    advocate first". The kit says it isn't a safety plan.
  - **Neutral receipt:** Stripe shows "OopsCupid Private: The Readiness
    File". The card statement shows the business name only.
  - What it can't hide: the visit in the browser's history. The check's
    intro and FAQ suggest a private window on a device only they use.
- **The separation kit's line:** lawful steps only. It says not to snoop,
  record without checking the law, move or hide money, or delete messages,
  with the reasons (wasting shared assets; California's automatic orders).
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

The free-only check adds `want_words`, `want_month`, `want_listen`,
`want_enough` (what to make next), `next_quiz` (the free quiz tapped on the
result) and `share`:

    SELECT event, sum(n) FROM "FunnelCount"
    WHERE quiz = 'private/reading-him-check' GROUP BY 1 ORDER BY 2 DESC;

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

**Ad 4: the Separation Readiness Check**
- Primary text:
  "I need to know where I stand before I say a word."
  For anyone thinking about separating with a home, a business or children at stake: get organised calmly and lawfully, before anyone else knows.
  The Separation Readiness Check: oopscupid.com/private/separation-readiness-check
  15 questions, about 3 minutes, and your answers never leave your phone. Free, result on screen, no sign-up, with a Quick exit button. The Quiet Separation Playbook is $249 if you want the full plan. Not legal advice: it gets you ready for your lawyer.
- Headline: "Know where you stand, first"
- Button: Learn more
- Keep it third person ("for anyone thinking about separating"), never
  "Thinking about divorce?": Meta rejects ads that imply things about the
  person seeing them.

**Ad 5: the Wealth Gap Check**
- Primary text:
  "I pay for almost everything, and we've never actually talked about it."
  For couples where one of you earns, owns or inherited far more: see what the gap is doing to you both, and what a fair split looks like.
  The Wealth Gap Check: oopscupid.com/private/wealth-gap-check
  15 questions, about 3 minutes, and your answers stay on your phone. Free, result on screen, no sign-up. When You're the Rich One is $249 if you want the full plan.
- Headline: "When one of you has far more money"
- Button: Learn more

**A first test, when you decide to spend (your call; it costs money).**
One sales campaign optimised for Purchase, one ad set per check, the same
daily budget each, USA, broad audience, ages that fit the story (roughly 30
to 60 for the couples check, 28 to 55 for dating, 35 to 65 for marrying
again, 30 to 60 for separating, 28 to 60 for the wealth gap). Start with two
or three checks rather than all five if the budget is small. Run 7 days before judging. A sale is worth about $240
after Stripe's fee (2.9% + 30 cents on a US card), so that is the most a
purchase can cost before it loses money. With a small budget you will
mostly be measuring check starts and checkout clicks, not sales: judge
the first week on `checkout_click` per click from the ad.

## The reading-him check: claims and sources (checked Dec 30, 2026)

- **54% and 26%:** Joel, Teper and MacDonald 2014, study 2, single
  students, dealbreakers. Said yes when it was imagined: 24 of 52 (46%).
  Said yes when they believed the person was real: 35 of 47 (74%).
  Read in the paper: https://gwern.net/doc/sociology/2014-joel.pdf
- **"Sliding":** Stanley, Rhoades and Markman 2006, Family Relations 55.
  Their study is about moving in together. The page uses only their word
  for drifting, and claims nothing about dating from it.
- **47 women, most drawn to the uncertain ones:** Whitchurch, Wilson and
  Gilbert 2011, University of Virginia students:
  https://www.psychologicalscience.org/news/releases/he-loves-me-he-loves-me-not-women-are-more-attracted-to-men-whose-feelings-are-unclear.html
- **Needing someone and independence:** Feeney 2007, couples, two studies
  with a six-month follow-up: https://pubmed.ncbi.nlm.nih.gov/17279849/
- **People say yes more often than we expect:** Flynn and Lake 2008; people
  thought they'd have to ask about 50% more people than they did:
  https://www.gsb.stanford.edu/insights/francis-flynn-if-you-want-something-ask-it
- **Secret tests:** Baxter and Wilmot 1984. No share of people is given on
  the page ("many of us"), because we haven't read one.
- **108 studies, professionals no better than students:** Aamodt and Custer
  2006: https://www.ojp.gov/ncjrs/virtual-library/abstracts/who-can-best-catch-liar-meta-analysis-individual-differences
- **Helplines:** the numbers on the separation check's safety card.

## Checked claims and their sources (last full check: Dec 22, 2026)

`PRIVATE_CHECKED` in `lib/private/catalogue.ts` puts "Laws, helplines and
sources last checked in December 2026." on every kit page. **Move that date
only after checking every line below again**, and change the text in the kit,
the check and the essay together. The test prints a warning after six months.
Dates that change what the kits say: **1 Jan 2027** (California's summons
orders cover lapsing insurance; DROP goes to every 30 days; the 2027 gift tax
limits), **March 2027** (England and Wales mediation voucher ends unless
extended), **6 April 2027** (UK pensions and inheritance tax), and any new
law from the 2026 consultation on prenups and cohabiting couples.

**How it was checked, honestly:** by web search, reading what the search
returned from each page. This environment can't open outside sites, so nobody
opened the pages themselves. Two details rest on a single secondary source or
were left out: that a "qualifying" prenup would need independent legal advice
(only in STEP's summary, so the kit doesn't say it), and which California bill
brought in the 30-day DROP rule (the kit gives the date only).

**Couples (The 48-Hour Couples Offsite)**
- Money rows and divorce: [Dew, Britt and Huston 2012](https://scholarsarchive.byu.edu/facpub/4526).
- Who controls the money: [Vogler and Pahl 1994](https://scilit.com/publications/07da74ace00cb612fbb2060212caeb1a).
- Gottman: [bids, 86% and 33%](https://www.gottman.com/blog/an-introduction-to-emotional-bids-and-trust/), [perpetual problems](https://www.gottman.com/blog/managing-conflict-solvable-vs-perpetual-problems/), [six hours a week](https://www.gottman.com/blog/6-hours-a-week-to-a-better-relationship/), [the first three minutes](https://www.gottman.com/blog/the-6-things-that-predict-divorce/) (his own figures vary from 90 to 96%, so the kits give none).
- [Moen, Kim and Hofmeister 2001](https://experts.umn.edu/en/publications/couples-workretirement-transitions-gender-and-marital-quality/); [Goldbart and DiFuria](https://psychologytoday.com/gb/blog/affluence-intelligence/202109/when-cryptocurrency-leads-sudden-and-immense-wealth) (a psychologist and a psychotherapist; not a diagnosis); [Johnson](https://www.hachettebookgroup.com/titles/dr-sue-johnson-edd/hold-me-tight/9780316031998/); [Perel](https://www.themarginalian.org/2016/10/13/mating-in-captivity-esther-perel/).

**Dating (The Private Dating Protocol)**
- [FTC on romance scams](https://consumer.ftc.gov/consumer-alerts/2024/02/romance-scammers-love-take-your-money); [Google's December 2026 advisory on live fake faces and voices](https://blog.google/innovation-and-ai/technology/safety-security/fraud-scams-advisory-december-2026/); [Results about you](https://support.google.com/websearch/answer/12719076).
- California's [DROP](https://privacy.ca.gov/drop-for-data-brokers/) and its [2027 changes](https://privacy.ca.gov/wp-content/uploads/sites/357/2026/12/Whats-new-in-the-new-year_2027.pdf); [GDPR art. 17](https://gdpr-info.eu/art-17-gdpr/).
- [Report Fraud](https://www.reportfraud.police.uk/reporting-a-fraud/) (replaced Action Fraud).
- [Altman and Taylor](https://www.ebsco.com/research-starters/communication-and-mass-media/social-penetration-theory); [Clark and Mills 1979](https://clarkrelationshiplab.yale.edu/sites/default/files/files/Interpersonal%20attraction%20in%20exchance%20and%20commual%20relationships.pdf).

**Marrying again (The Before-the-Lawyer Dossier)**
- US: [the prenup states](https://www.recordinglaw.com/us-laws/prenuptial-agreements/); [California Family Code 1615](https://www.leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=201920200AB1380); [spousal consent on retirement plans](https://www.law.cornell.edu/cfr/text/26/1.401(a)-20); [IRS transcripts](https://www.irs.gov/pub/irs-pdf/f4506t.pdf).
- England and Wales: Radmacher v Granatino [2010] UKSC 42; [Standish v Standish [2025] UKSC 26](https://supremecourt.uk/cases/press-summary/uksc-2024-0089); [the 2026 consultation](https://www.gov.uk/government/consultations/a-fairer-end-to-relationships/a-fairer-end-to-relationships-consultation-document) and [STEP on it](https://www.step.org/industry-news/consultation-begins-cohabitation-and-financial-remedy-reform-england-and-wales); wills: [Lords committee](https://committees.parliament.uk/committee/519/justice-and-home-affairs-committee/news/218642/end-delays-to-wills-reform-says-lords-committee/), [Leonard Gray](https://leonardgray.co.uk/2026/03/proposed-changes-to-the-wills-act-1837-what-are-they/); [pensions and inheritance tax](https://www.gov.uk/government/publications/inheritance-tax-unused-pension-funds-and-death-benefits/inheritance-tax-unused-pension-funds-and-death-benefits).
- Italy and the EU: [Cassazione 20415/2025](https://www.lexia.it/2025/10/07/cassazione-accordi-patrimoniali/); [Law 182/2025](https://www.notariato.it/wp-content/uploads/Studio6-2026Cgi.pdf); [Civil Code art. 540](https://www.brocardi.it/codice-civile/libro-secondo/titolo-i/capo-x/sezione-i/art540.html); [EU Regulation 2016/1103](https://e-justice.europa.eu/pdf-export/5691_en).
- [Brown and Lin 2022](https://pmc.ncbi.nlm.nih.gov/articles/PMC9434459) (gray divorce, and the levelling off); [Papernow](https://www.routledge.com/Surviving-and-Thriving-in-Stepfamily-Relationships-What-Works-and-What-Doesnt/Papernow/p/book/9780415894388).

**Separating (The Quiet Separation Playbook)**
- Children: [Buchanan, Maccoby and Dornbusch 1991](https://pubmed.ncbi.nlm.nih.gov/1756655/); [Emery and colleagues 2001](https://pubmed.ncbi.nlm.nih.gov/11393609/).
- California: [Family Code 2040 as amended by AB 1297, from 1 Jan 2027](https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260AB1297) and [the Judicial Council's note](https://courts.ca.gov/system/files/itc/spr26-19.pdf); [Penal Code 632](https://law.justia.com/codes/california/code-pen/part-1/title-15/chapter-1-5/section-632/); [how long it takes](https://selfhelp.courts.ca.gov/divorce-california) and [six months and a day](https://sanmateo.courts.ca.gov/self-help/divorce-legal-separation); [financial disclosures](https://selfhelp.courts.ca.gov/divorce/joint-petition/financial-disclosures).
- Community property isn't always half each: [Texas 7.001](https://statutes.capitol.texas.gov/Docs/FA/pdf/FA.7.pdf), [Washington 26.09.080](https://app.leg.wa.gov/rcw/default.aspx?cite=26.09.080). Common law marriage in a few states: [FindLaw](https://www.findlaw.com/family/marriage/common-law-marriage-states.html) (sources differ on Utah; the kit names none).
- England and Wales: White v White [2000] UKHL 54; [Miller/McFarlane](https://www.bailii.org/uk/cases/UKHL/2006/24.html); [MIAM, s.10](https://www.legislation.gov.uk/ukpga/2014/6/section/10) and [exemptions](https://mediationguide.co.uk/miam/do-i-need-a-miam/); [the voucher](https://fullersfamilylaw.com/blog/2026/11/family-mediation-voucher-scheme/); [how long a divorce takes](https://www.gov.uk/divorce/finalise-your-divorce); [Form E, 12 months of statements](https://assets.publishing.service.gov.uk/media/63c132468fa8f516ac0d5a6d/Form_E_0123_save.pdf).
- Italy: [timing](https://leggeinchiaro.it/divorzio-breve-2026/); [separation comes first](https://brocardi.it/legge-sul-divorzio/art3.html); [three years of accounts](https://brocardi.it/codice-di-procedura-civile/libro-secondo/titolo-iv-bis/capo-ii/sezione-i/art473bis12.html); [Cassazione SU 18287/2018](https://www.cortedicassazione.it/resources/cms/documents/20180711_comunicato_stampa_assegno_divorzio.pdf).
- Safety: [Apple's Safety Check](https://support.apple.com/guide/personal-safety/how-safety-check-works-ips2aad835e1/web); helplines [US](https://www.thehotline.org), [England](https://refuge.org.uk/i-need-help-now/how-we-can-help-you/national-domestic-abuse-helpline/), [Wales](https://www.gov.wales/live-fear-free/domestic-abuse-wales), [Scotland](https://www.sdafmh.org.uk/en/contact-us/), [Northern Ireland](https://www.nidirect.gov.uk/contacts/contacts-az/24-hour-domestic-and-sexual-abuse-helpline), [Italy](https://www.pariopportunita.gov.it/media/axpl4lue/relazione-1522-dicembre-2025-gennaio-febbraio-2026.pdf).

**The one with the money (When You're the Rich One)**
- [Bertrand, Kamenica and Pan 2015](https://www.nber.org/papers/w19023), and the later finding, [Schwartz and Gonalons-Pons 2016](https://pmc.ncbi.nlm.nih.gov/articles/PMC5021537/); Vogler and Pahl, Clark and Mills, Dew and colleagues as above; [Carrere and Gottman 1999](https://pubmed.ncbi.nlm.nih.gov/10526767/).
- US tax: [IRC 7872](https://www.law.cornell.edu/uscode/text/26/7872) ($10,000 and $100,000); yearly gift limits for [2027](https://www.irs.gov/pub/irs-drop/rp-26-35.pdf) ([IRS release](https://www.irs.gov/newsroom/irs-releases-tax-inflation-adjustments-for-tax-year-2027-taxpayers-continue-to-benefit-from-the-working-families-tax-cuts)).
- UK: [the seven-year rule](https://www.bishopfleming.co.uk/insights/autumn-budget-2026-summary-key-tax-changes-and-announcements). Italy: Civil Code [782](https://www.brocardi.it/codice-civile/libro-secondo/titolo-v/capo-iii/art782.html) and [783](https://www.brocardi.it/codice-civile/libro-secondo/titolo-v/capo-iii/art783.html).
- The example sums ($300,000 and $75,000 a year, $6,000 a month shared) are recalculated by the test.

**Not used, and must not come back:** "75% of founders regret selling" (no
primary source); any yearly dollar figure for romance-scam losses; "only
scammers ask for wire transfers" (the FTC says *insist*); "being asked to
carry messages" as a finding of Buchanan's study; Jan Pahl's 1989 book as the
source for who has the power at home (the 1994 paper is); "nothing stored"
(the answers are kept on her device).

## Next

Products 4 and 5 shipped on Dec 19 (the separation check and playbook, the
wealth gap check and "When You're the Rich One"), so the line has five.
Watch the counts for a few weeks before adding more.

**Owner's decision (Dec 19): the whole line stays at $249 in US dollars**,
EU visitors and the separation playbook included. No euro pricing, and the
€399 to €499 idea for the separation playbook from the second brief is
parked.
