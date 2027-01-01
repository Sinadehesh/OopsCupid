# Handoff: the Nov 30 to Dec 3, 2026 sales work

Written for the next person or AI picking up this repository. It covers
what was changed, how the money path works now, what still needs work, and
what only the owner can do. Read this first, then the docs it points to. Since Dec 8, every funnel
change also goes through the Panel gate in `docs/growth/PANEL.md`.

## The short version

The site ranked and got clicks but did not sell. Over three days:

1. **Four top-click quiz pages** got a 12-question quiz built to convert, on
   the same URLs and title keywords.
2. **Everything invented came off the sales pages:** reviews, discounts,
   anchors, fake statistics and fake urgency.
3. **Prices went up.** Coaching was removed.
4. **Three new paid products:** a First Date Field Kit (€7), single
   programmes (€19) and a Pattern Pass upgrade (€30).
5. **All seven guided programmes were upgraded** with worked examples,
   belief ratings and a Skills Card.
6. **A Meta ads playbook** was written.

Everything below is live on oopscupid.com (Vercel deploys `main`).

## Commits, oldest first

| Commit | What it did |
|---|---|
| `82358f3` | 12-question funnel quiz on `/is-my-boyfriend-stupid`, `/is-my-girlfriend-dumb`, `/is-my-friend-a-pick-me`, `/is-he-avoidant` (`lib/funnel`, `components/funnel`) |
| `ccb3353` | Paid quiz content moved to the server (`lib/funnel/paid.ts`, `/api/funnel/content`); purchases scoped to their quiz; share kit and listings updated |
| `545060f` | Removed invented social proof, fake price anchors, pre-ticked add-ons and made-up statistics from 18 files; new prices; programmes renamed |
| `450483a` | Coaching retired; First Date Field Kit; €19 single programme; attraction quiz buy button fixed (it never took payment) |
| `99c3ef9` | €30 Pattern Pass upgrade; programme offer after funnel results; purchase value sent to analytics; Meta ads playbook; new programme block types |
| `3f8430e`, `3180619` | All seven programmes upgraded: worked examples, before/after belief ratings, Skills Card |
| `4353e46` | Programme pages compute the session length instead of saying "12 minutes" |

## Where things are documented

- `docs/QUIZ-FUNNEL.md`: the funnel quiz pages, scoring and money.
- `docs/STRIPE.md`: every SKU, how checkout and access work, account notes.
- `docs/PAID-CONTENT.md`: the rule for what may be charged for. Follow it.
- `docs/PROGRAMS.md`: programme structure and the rules for programme content.
- `docs/growth/meta-ads.md`: Meta funnels, Pixel setup, ad copy, test plan.
- `docs/growth/quiz-market-research.md`: click-ordered research behind the
  quiz copy, including plans for the quizzes not built yet.
- `docs/growth/PROMPTS.md`: the Hinge product (prompt writer, $6.99 Prompt
  Pack, 30 example pages, profile roast), Dec 18.
- `docs/growth/PRIVATE-LINE.md`: OopsCupid Private, the $249 line (free
  checks, kits, essays, counting, Meta ad copy, sources), Dec 19.
- `docs/growth/SHARE-KIT.md`: the free-traffic side: the `/kit` posting
  page, play-along slideshows, story cards, the friend quiz, the creator
  programme (`?via=`, which checkout must keep passing to Stripe) and
  Tag Manager consent.

## How the money path works now

All prices live in `lib/pricing.ts` (the catalogue in `lib/stripe/products.ts`
reads them). Most are inline amounts sent to Stripe at checkout, so no Stripe
dashboard change is needed when a price changes. The browser only ever sends
a SKU.

| SKU | Price | Unlocks |
|---|---|---|
| `breakdown` | $6.99 | The funnel quiz breakdown, for the page it was bought on (relatable quizzes only: avoidant, mama's boy) |
| `scripts` | $3.99 | That funnel quiz's script pack |
| `breakdown-scripts` | $10.98 | Both, when the add-on is ticked at checkout |
| `compare` | $2.99 | Compare & Roast, for the 2-player quiz it was bought on |
| `owners-manual` | $4.99 | The Owner's Manual (Dec 22): eight printable pages, for every result of the comedy quiz it was bought on |
| `report-programme` | $29.99 | Every report + one programme (the one matched to the quiz, or to her attachment style); the second option on the in-depth report paywalls |
| `quick-read` | $4.99 | The written read on a tap test |
| `guide` | $1.99 | One guide |
| `premium-report` | $19.99 | Every report, read and guide on the site |
| `first-date-kit` | $7 | `/kits/first-date-kit` |
| `report-first-date` | $26.99 | Premium report + the kit (attraction quiz add-on) |
| `programme` | $19 | One guided programme (the page it was bought on) |
| `report-workbook-bundle` | $49 | The Pattern Pass: every programme + every report |
| `prompt-pack` | $6.99 | The Hinge Prompt Pack on `/hinge-prompts`: every prompt in three tones, openers, bios, written from her answers |
| `pass-upgrade` | $19 to $30 | The Pattern Pass for someone who owns a report or a programme; the price comes from `passUpgradeAmount` ($30 after a programme, $29 after a report, $19 after both) |
| `private-offsite` | $249 | OopsCupid Private: The 48-Hour Couples Offsite, `/private/kits/couples-offsite` (Dec 19) |
| `private-dating` | $249 | OopsCupid Private: The Private Dating Protocol, `/private/kits/private-dating` (Dec 19) |
| `private-dossier` | $249 | OopsCupid Private: The Before-the-Lawyer Dossier, `/private/kits/second-marriage` (Dec 19) |
| `private-separation` | $249 | The Quiet Separation Playbook, `/private/kits/quiet-separation` (Dec 19). Stripe name kept neutral on purpose: "OopsCupid Private: The Readiness File" |
| `private-rich-one` | $249 | OopsCupid Private: When You're the Rich One, `/private/kits/rich-one` (Dec 19) |

After payment, `/unlocked` verifies the session with Stripe and sets a
signed httpOnly cookie (`lib/stripe/access.ts`). Single-page purchases are
recorded in the cookie's `reads` list:

| Purchase | Key in `reads` |
|---|---|
| Funnel breakdown | `<slug>:breakdown` |
| Funnel script pack | `<slug>:scripts` |
| Compare & Roast | `<slug>:compare` |
| The Owner's Manual | `<slug>:manual` (check with `ownsManual`) |
| Single programme | `programmes/<slug>` |
| First Date Field Kit | `kits/first-date-kit` |
| Hinge Prompt Pack | `prompts:pack` |
| OopsCupid Private kit | `private/<kit>`, e.g. `private/second-marriage` (check with `ownsPrivateKit`, never `canRead`) |

`/api/checkout` refuses a product on a page it doesn't belong to (a Private
kit sells only on its own kit page), and sells
`pass-upgrade` only to a report or programme owner, at the price `passUpgradeAmount` sets. `tests/funnel/entitlements.test.ts`
covers all of this.

**Rule that matters:** paid content must be rendered or returned by the
server after the cookie check, never shipped in a client bundle. The funnel
quizzes (`lib/funnel/paid.ts`, server only) and the kit
(`app/kits/[slug]/page.tsx`) do this, and so do the Private kits
(`lib/private/kits/*`, `import "server-only"`). Never import
`lib/funnel/paid.ts`, `lib/kits/first-date.ts` or `lib/private/kits/*` from
a client component.

## Checks to run before every push

- `npm run test:funnel`: 25 test files. Must pass. `offers.test.ts` holds every
  pay card against the report it sells, `scoring.test.ts` holds the scores,
  `ai.test.ts` the AI fallbacks.
- `npx tsc --noEmit -p .`: there are **5 pre-existing errors**, in
  GuideCards and WorkbookAutosave (down from 13 on Dec 3: the unused
  ManipulationQuizWidget was deleted and ManipulationQuizEngine fixed).
  Add none.
- `npx eslint <changed files>`: older files have pre-existing warnings.
  Don't add new ones.
- `npx next build` must pass. Vercel runs the same build.
- `next.config.mjs` sets `typescript.ignoreBuildErrors: true`, so the build
  will NOT catch type errors. Run tsc yourself.

## Rules the owner has set

- **No invented reviews, ratings, buyer counts, "was" prices, fake
  discounts, countdowns or "limited time" claims.** This applies to ad copy
  as well as the site.
- **Add-ons are never pre-ticked.**
- **Guarantee: a plain 7-day money-back guarantee** everywhere.
  - EU/UK buyers see the legally required instant-access consent box at
    checkout. That box is the only place the 14-day withdrawal right is
    mentioned.
  - Don't show different terms to US and EU visitors anywhere else.
- **Coaching is not a service the site provides.** Don't bring it back.
- **The page shows what's inside, not "worth €X".**
- **Programme content:**
  - no em dashes
  - "draws on", never "clinically proven"
  - every "why" names a real method or researcher
  - no diagnosis of anyone

## Buyers who lose access, and failure moments (Dec 4)

- **`/restore`**: a buyer on a new device, a new browser (Instagram/TikTok
  in-app browser to Safari) or with cleared cookies enters the email they
  paid with plus the receipt number or the card's last 4 digits.
  `/api/checkout/restore` looks the payments up in Stripe (Stripe is the
  record, so the webhook doesn't need to have seen them), skips refunded or
  disputed ones, and sets the access cookie again. Every miss gets the same
  message; attempts are limited to 5 an hour per email and 15 per IP
  (`RestoreAttempt`, hashed keys only, `prisma/sql/004_restore_attempt.sql`).
- **Receipts**: the Stripe account's "successful payment" emails were off,
  so buyers got no receipt (the Dec 3 test had none). `ensureReceipt` in
  `lib/stripe/readSlug.ts` sets `receipt_email` on the charge from both
  `/api/checkout/verify` and the webhook, which makes Stripe send one.
- **Webhook**: the Stripe endpoint pointed at `oopscupid.com`, which 308s
  to `www`; Stripe doesn't follow redirects, so it failed until Stripe
  disabled it, which is why `Purchase` was empty. On Dec 4 it was moved to
  `https://www.oopscupid.com/api/stripe/webhook` and re-enabled.
- **Cancelled checkout**: `cancel_url` adds `?checkout=cancelled`;
  `CheckoutNotice` (in the root layout) says nothing was charged.
- **Quiz progress**: `QuizWidget` (attachment, cheating and the other long
  quizzes) saves answers after every tap (`oc_progress_<quiz>`, 14 days)
  and offers "Carry on from question N" or "Start again" on return.
- **One name**: the €19.99 product is "the full report" everywhere (it was
  also Playbook, Blueprint and breakdown); the cheating result uses the
  shared `PremiumCheckout` card.

## What still needs work (in priority order)

1. **A real payment was tested end to end on Dec 3** (the €4.99
   breakdown on `/is-he-avoidant`, then refunded). That test showed a
   refunded payment's link still unlocked the content; `/api/checkout/verify`
   now refuses a refunded or disputed charge. A cookie already set in the
   buyer's browser stays valid until it expires (cookies can't be recalled).
2. **Paid content moved to the server (Dec 2): done.** No paid writing is
   in any browser bundle any more (checked by searching `.next/static` for
   sentences from every paid file).
   - **Programmes.** Session pages render per request
     (`app/workbook/[program]/[week]/[day]/page.tsx`); weeks 2 to 4 are
     only sent after `ownsProgramme` passes on the signed cookie. Session
     text lives in `lib/programs/registry.ts` (`server-only`); browser code
     uses the light list in `lib/programs/meta.ts`.
   - **Dossier reports** (toxic friend, friends bad, friends using you,
     gaslighting, bad guys, attraction, attractor, attracted type, partner
     attachment): built by `/api/report/dossier` after the cookie check
     (`lib/report/builders.ts`, `server-only`; `useDossier`,
     `ServerDossier`, `ReportTeaser` on the client).
   - **Free summaries (owner's choice):** the attractor, attracted type,
     partner attachment and friends-using-you results used to show the full
     report free while `/premium` sold it. They now show a summary and a
     numbered list of what the full report adds, with real counts
     (`teaser` mode of the same route).
   - **The six hand-built reports** (cheating, manipulative, sabotage,
     toxic attraction, friend group role, attachment): rendered by the
     server action `app/actions/paidReport.tsx` after the cookie check,
     from `lib/report/paidBodies.tsx` (`server-only`). The pages are
     `PaidReportShell` plus `components/report/paid/clientParts.ts`, which
     registers the browser components those reports use: a server action
     can only return browser components that the page has imported. Add
     any new one there.
   - **AI calls now need a paid report:** `/api/sabotage-ai-report` used
     to run for anyone, at the owner's cost per call.
   - **The attachment report has no AI any more (Dec 3).** It is written
     in advance (`lib/report/attachment/`) and chosen from her scores:
     each of the five areas by the style she has there, plus a summary
     across all five, a 7-day plan, a decoder and scripts for her romantic
     style, and her self-esteem, emotion regulation and love style. The
     old AI pass (`generatePremiumReport`) and its fallback were removed;
     the fallback had read every result as secure.
   - **The cheating report was rebuilt the same way (Dec 3)**
     (`lib/report/infidelity/`, `InfidelityBreakdown`). The quiz now saves
     her answers and all five area scores when the result appears (it used
     to save four scores and no answers, so nothing could be quoted). The
     report never says whether he is cheating: each area gives her
     strongest answers, other reasons to rule out and what would make it
     clearer. The free result no longer sells an "AI verdict" or "what he
     is doing on his phone", which never existed.
   - **The manipulation report was rebuilt the same way (Dec 3)**
     (`lib/psychometrics/manipulation/areas.ts` scores it for both the
     free result and the paid report; `lib/report/manipulation/`,
     `ManipulationBreakdown`). The free result used to show every visitor
     "Control Probability: Elevated" and "his actions are a close match
     for coercive control", whatever they answered, and a "hot and cold"
     score no question measured. It now shows her real scores. Whenever an
     answer touches her safety, `components/report/SafetyNote.tsx` shows
     the US and UK helplines, free, and the paid plan switches to
     safety-first steps (no confronting him).
   - **Paywall lists per report:** `PAID_REPORT_INSIDE` in
     `lib/report/paidKinds.ts`. The general list in `PremiumGate` promises
     a 14-day plan and FAQ; give a report its own list if that isn't true
     for it.
3. **The GitHub Pages deploy has failed on every push since at least
   Nov 24.** It is the static export plus the Android app; Vercel is
   unaffected. The causes are:
   - `scripts/prepare-pages-build.mjs` doesn't stub `saveWorkbookPage`
   - `/pins/[file]` uses `force-dynamic`
   - `/kit/pinterest.csv` uses `force-dynamic`
   - since Dec 2, programme session pages are `force-dynamic` and
     `lib/programs/registry.ts` is `server-only`

   There may be more.
4. **More quizzes to convert, in click order.** The research file has the
   plan for each:
   - `/are-you-the-therapist-friend`
   - `/is-he-a-mamas-boy`
   - `/am-i-scared-of-love` (philophobia)
   - `/is-it-a-situationship`
   - `/am-i-a-pick-me` (the self-test version)
5. **No programme for the boyfriend/girlfriend quizzes**, the top two
   click-getters. A mental-load programme would give them the €19 step that
   the avoidant and pick-me quizzes have.
6. **"Email me my result"** is built into the funnel engine
   (`onEmailCapture`) but isn't wired on the live pages. It needs a server
   route that stores the email and result id, with an unticked newsletter
   box.
7. **Small leftovers:**
   - The friend-role report still has three tier cards that all buy the same
     €19.99 report. It is honest now, but odd.
   - A few older files have unused imports.

## What only the owner can do

1. **Test a real purchase:** done Dec 3.
2. **Stripe dashboard:**
   - **Statement descriptor:** done (OOPSCUPID).
   - **Payouts:** still manual. Set them to automatic.
   - **Public business name:** still empty. Set it to OopsCupid.
   - **Support email:** done.
   - **Old products:** archive the €9.99 report price and the three coaching
     products. They are no longer used.
3. **Meta:**
   - Create a Pixel.
   - Verify oopscupid.com.
   - Add the Pixel tags in GTM (container GTM-56PTMMXV) and publish.

   Steps are in `docs/growth/meta-ads.md`.
4. **Ads:** don't run the Nov 25 "his receipt" video ad to
   `/is-my-boyfriend-stupid`. It shows the old tap game.
5. **Search Console:** watch the four funnel pages for 2–4 weeks. If clicks
   fall, reverting `82358f3` brings the tap games back (the old data is
   still in `lib/quizzes/tickTests*`).
6. **Postal address for list emails:** add MAIL_POSTAL_ADDRESS in Vercel
   (one line, e.g. a PO box or registered mailbox). Until then the
   follow-up emails stay off (US law, CAN-SPAM).
7. **Google Pay:** Stripe Dashboard, Settings, Payment methods, Google Pay,
   turn on (the API can't; Apple Pay is already on).
8. **Trademarks:** check the new product names before printing them on
   anything:
   - programme names: Back to Your Own Mind, Steady Not Starving, Not My
     Type Anymore, Let Them In, Mutual, Off Duty, Hold Steady Don't Chase
   - The Pattern Pass
   - The First Date Field Kit

## Where the numbers live (Dec 6)

Four sources, read them in this order:

1. **Step counter** (`FunnelCount` table in Neon). Counts every visitor, with or
   without cookie consent, including `/survey`. Use it for totals and the funnel.
2. **Google Search Console** for oopscupid.com, read through the Windsor.ai
   connector (`searchconsole`, account `sc-domain:oopscupid.com`). Queries,
   pages, positions.
3. **Google Analytics 4**, property `565533530` ("OopsCupid", tag G-H19G7Z2YTZ via
   GTM-56PTMMXV), read through Windsor.ai (`googleanalytics4`). Connected Dec 6.
   It only sees visitors who accept cookies and never loads on `/survey`, so it
   undercounts (Dec 5: GA4 6 visits, counter about 26). Use it for country,
   source and time on page, not totals. Data starts Nov 23.
4. **Vercel Web Analytics** (page views) through the Vercel connector.

The search "oopscupid.com" shows a low average position in Search Console. That
is an automated check every other day that lists 20 to 40 of our pages and
never clicks; the homepage itself sits at position 1.5 to 2. Not a problem.

## Chatbots (Dec 6)

- `/llms.txt` is generated by `app/llms.txt/route.ts` from the quiz registries,
  so new quizzes, question counts and prices appear there on the next deploy.
  The old hand-written `public/llms.txt` (which still sold 1:1 coaching and
  said every quiz takes 3 minutes) is gone. Keep it facts only.
- The step counter has chatbot sources: `chatgpt`, `perplexity`, `gemini`,
  `copilot`, `claude` (`chatbotSource()` in `lib/funnelCount.ts`, tested in
  `tests/funnel/sources.test.ts`). Read them with
  `SELECT source, event, sum(n) FROM "FunnelCount" WHERE source IN ('chatgpt','perplexity','gemini','copilot','claude') GROUP BY 1,2;`
- ChatGPT search and Copilot read Bing's index: after a deploy that adds or
  changes pages, run `node scripts/indexnow.mjs <paths>`.
- The gaslighting test no longer shows "Where should we send your report?":
  nothing was ever emailed, so the result now shows straight away.
- The manipulation test's free part is 20 questions (73 more are in the paid
  report); its description and the registry said 93.

## Lessons from gottman.com (Dec 6)

- Two 40-second checklists on Gottman's best-known ideas, credited by name
  (we're not affiliated): `/four-horsemen-quiz` (criticism, contempt,
  defensiveness, stonewalling, each with its antidote, free) and
  `/bids-for-connection-quiz` (turning towards, away, against). Data in
  `lib/quizzes/tickTestsNew.ts`; they flow into the sitemap, llms.txt and
  the tiles automatically.
- `components/seo/NextStep.tsx`: Gottman ends every article with one
  recommended next step. The 8 guides now end with one test, its length,
  "free, no email", and the optional report's price and refund.
- Not copied: crossed-out "was" prices (house rule), press strip and big
  user numbers (we have none), email-gated content (nothing is emailed yet).
- Gap found: only the attachment test names its research basis (ECR-RS,
  DERS-16, Rosenberg). A "how our tests are built" page, Gottman's About >
  Research, needs each test's basis written down first.

## "What brought you here today?" (Dec 6)

`components/features/WhyPoll.tsx`: one anonymous tap after the free result
on the 4 funnel quizzes and every 40-second checklist. Counts only, in
FunnelCount as why_fun / why_bugging / why_decide / why_send per quiz and
source. Read with the query in the component's header. Use it to decide what
each quiz should sell: "for fun" quizzes need a cheaper, playful paid thing
(or none); "bugging" and "decide" quizzes are where reports sell.

## Is he a mama's boy? (Dec 7)

`/is-he-a-mamas-boy` is now the 12-question funnel format (the format of all
four pages that get the site's Google clicks), replacing the 40-second tap
test at the same URL, which ranked around position 8. Two patterns scored
separately: mom comes first (A) and still looked after (B); closeness itself
never counts. Results: mom-first, looked-after, both, close. US spelling like
the other funnel quizzes. €9.99 "The Mom-or-Me Scorecard" (one 7-day plan per
result, an 8-line decoder, a 10-question Day-7 check, one tool per result) and
the €8.99 "That's Just How She Is" script pack (12 scripts + 3 lines for him).
Files: lib/funnel/quizzes/mamas-boy*.ts, tests/funnel/mamas-boy.test.ts.
Next candidates in the same format, by Search Console demand at page-1/2
positions: "Am I a pick-me?" (self version of the top page), "Am I the
therapist friend?", "Is my FWB catching feelings?".

## Email (Dec 7)

- Resend, domain oopscupid.com verified (DNS in Cloudflare, auto-configured by
  Resend). From: "OopsCupid <hello@oopscupid.com>". Key: RESEND_API_KEY in
  Vercel only (the owner adds it; never in chat or code). Mail to hello@
  (refunds, questions) is forwarded to the owner by a Cloudflare Email Routing
  rule added Jan 1, 2027; before that it reached nobody.
- The email pop-up is on EVERY test (Dec 7): the 5 funnel quizzes, the 39
  40-second checklists, the 6 which-type quizzes and the 15 long tests.
  Shared code: components/email/EmailPopup.tsx (EmailModal + ResultEmail
  drop-in). Funnel: QuizEngine opens it. Checklists: TickPicker. Type quizzes:
  TypeQuiz. Long tests: QuizWidget (8 tests) and each other engine's free
  result component (manipulation, gaslighting, attract-toxic, sabotage,
  bad-guys, toxic-friend, friends-bad). The old under-the-result form
  (EmailResultOffer, which only saved to /api/leads) is gone. Auto-opens at
  most once per quiz a day per device.
- What the email says: lib/email/content.ts builds it from our own data
  (funnel result, checklist verdict by count, type profile). Long tests send
  only a short plain result name, checked by cleanTitle() (no links, no @).
  Design: lib/email/resultEmail.ts. Since Dec 7 it reads like a personal note
  (white page, plain paragraphs, one pink buy button, "just reply" sign-off,
  4 links, Reply-To hello@) because the designed version with a coloured
  offer card and a List-Unsubscribe header landed in Gmail's Promotions tab.
  Keep it that way: no coloured cards, no extra tracked links, no
  List-Unsubscribe on this transactional email. Marketing emails to the list
  (not built yet) DO need List-Unsubscribe + List-Unsubscribe-Post and the
  postal address, and will live in Promotions; that's normal.
- The buy button in every email: /api/email/buy?k=funnel|report&q=<slug>&t=
  <signed buy token> makes a Stripe Checkout Session when tapped (breakdown
  $6.99 on the relatable funnel quizzes, the $19.99 report on clinical ones)
  with her email filled in, and 303s to Stripe. Same metadata as /api/checkout
  plus source=email. Anything wrong goes back to the quiz page. For the four
  quizzes with an Owner's Manual it is k=manual&q=<quiz>&r=<result>: no Stripe
  session, it opens that manual's page, where the name is typed first.
- Original funnel note: switched on by /api/email/status when the key exists. It opens 0.7 s after a result she
  has just finished appears, over the result, with one field and one button and
  an always-visible "No thanks, just show my result". Not again on this device
  once she gave an email (localStorage oc:email-given), not again this visit
  once she skipped (sessionStorage oc:email-skipped). A small "📩 Email me my
  result" link in the result card reopens it. Counter events: email_prompt,
  email_skip, email_submit (submit rate = email_submit / email_prompt).
  /api/email/result looks up the quiz and result itself (can't send arbitrary
  text), 3/hour per address and 10/hour per IP (RestoreAttempt hashes).
- Single opt-in (owner's call, Dec 7: no confirm step). Outside the UK/EU,
  sending the pop-up joins the list, said plainly under the button. In UK/EU
  time zones the list is its own unticked box (GDPR needs consent as a separate
  choice). marketingConsent + confirmedAt (= joined at) are set at once. Every
  email to someone on the list has a one-tap unsubscribe link plus
  List-Unsubscribe / List-Unsubscribe-Post headers; /api/email/unsubscribe
  (GET and one-click POST) clears it. /api/email/confirm is kept only for
  old links. Signed links: lib/email/token.ts (HMAC with ACCESS_TOKEN_SECRET).
- Follow-up emails (built Dec 9, OFF until the owner sets
  MAIL_POSTAL_ADDRESS in Vercel): lib/email/followUp.ts, sent by
  /api/cron/follow-up daily at 15:00 UTC (vercel.json, CRON_SECRET). Two
  emails after a funnel quiz, to people on the list who haven't bought:
  day 3 what the breakdown adds + price + refund (a joke quiz: its Owner's
  Manual, or the 2-player challenge on the pick-me quiz, never a breakdown),
  day 10 a new quiz that fits (FOLLOW_NEXT; the girlfriend quiz has none, so
  only day 3). Never
  two within 7 days (the pop-up promises max 1 a week); skipped if it
  would land weeks late. Each carries the postal address, a one-tap
  unsubscribe and List-Unsubscribe headers. Lead.quizAt (set by
  /api/email/result), followQuiz, followStep, followAt (prisma/sql/006).
  Counts follow1_sent / follow2_sent (source email). Rows from before Dec 9
  have no quizAt and get none. No result is stored, only the quiz.
- Read the list: SELECT count(*) FILTER (WHERE "marketingConsent" AND
  "unsubscribedAt" IS NULL) AS subscribed, count(*) AS all_emails FROM "Lead";
  Leave out the test row 'delivered@resend.dev' (Resend's test inbox) when
  counting real people.
- Live since Dec 7: RESEND_API_KEY (send-only key, Production, Sensitive) is
  a plain Vercel environment variable. A Vercel "connector" does NOT work: the
  code reads process.env only. /api/email/status returned enabled:true and a
  real send to delivered@resend.dev returned ok and saved the Lead row.

## The Panel and the "What stopped you?" poll (Dec 8)

- Owner's rule: all funnel work is decided by five experts' published
  methods (Levesque, Wolf, Wiebe, Laja, Fogg), with a written Panel Audit
  before any UI or copy change. Checklists, jurisdiction and the audit log:
  `docs/growth/PANEL.md`. `CLAUDE.md` carries the short version.
- First audit (funnel quizzes): 21 paywall views, 1 checkout opened, 0 paid
  between Dec 4 and 8 (the counter started Dec 4; first logged wrongly as
  30 days). The checkout step now says what happens next ("pay on
  Stripe's secure page ... About a minute"), the pay button repeats the
  paywall's words ("Show me my breakdown · $9.99") and the 7-day refund
  line sits under it.
- "No thanks, just my free result" asks once per session: "What stopped
  you?" (price / not sure what I'd get / just for fun / not sure it's
  legit). Counts only, FunnelCount events nobuy_price, nobuy_unsure,
  nobuy_fun, nobuy_trust (nobuy_euros until Dec 9); never sent to GA4. The
  query and the decision each answer leads to are in PANEL.md.
- Second audit (Dec 8) and its build (Dec 9), all logged in PANEL.md:
  - **Dollars everywhere.** Every price and every Stripe charge is in US
    dollars, same numbers (`CURRENCY` in `lib/stripe/products.ts`). The
    payout is still in euros, so Stripe converts each sale (a small fee).
  - **Paywall rebuilt.** The whole decision fits one phone screen; her
    per-area flag counts replace the blurred text; Day 1 of her 7-day plan
    is shown in full. New count `paywall_cta_seen` (button half on screen).
    The poll's euros answer became "Not sure it's legit" (`nobuy_trust`).
  - **Routing.** Homepage tiles lead with the four funnel quizzes; the long
    tests are a second row; Games moved from the top nav to the footer;
    40-second tests point "Up next" at the matching funnel quiz; the mama's
    boy title uses the words people search.
- Third audit (Dec 9): the "Complete Growth Playbook" the owner pasted. The
  verdict table, vetoes and reasons are in PANEL.md. Built: the follow-up
  emails above; "Did we get it right?" under every funnel verdict (counts
  rate_yes / rate_partly / rate_no; quote an accuracy figure only once a
  quiz has 30+ ratings, as "N of M who rated it"); "Shop" out of the
  desktop top bar; homepage tile button "Get my answer"; no 40-second row
  under the funnel quizzes or the programme pages (FooterQuickTests);
  the proof carousel's loop copy hidden from screen readers. Vetoed by
  house rules: "Total value $X" stacks, countdowns, invented counters, "As
  seen on". Waiting for data: new prices, a hard email gate, abandoned
  checkout emails.

## The CRO pass: buckets, story cards, Compare & Roast (Dec 17)

Full write-up: `docs/growth/CRO-PLAN.md`. Prices and SKUs:
`PAYMENT_SETUP_CHECKLIST.md`.

- **Prices live in one file**, `lib/pricing.ts`. Never type a `$` amount into a
  page again; `tests/funnel/buckets.test.ts` fails if one of the files that used
  to drift hardcodes a price.
- **Every quiz has a `bucket`** (pure_comedy, relatable_pain,
  clinical_diagnostic), required by the types. A new quiz won't compile
  without one. After adding a quiz, run `UPDATE_BUCKETS=1 npm run test:funnel`
  to regenerate `lib/bucketMap.ts` (analytics uses it in the browser).
- **What a result sells follows the bucket.** Comedy: the $4.99 Owner's Manual
  (four quizzes, Dec 22) and the $2.99 Compare & Roast. Relatable: the $6.99 breakdown (12-question) or the $4.99 read
  (checklists). Clinical: the $19.99 report, programmes and the Pass, as before.
- **Compare & Roast** works with no database: the answers travel in the link.
  Paid wording is in `lib/compare/roast.ts` (server only). The entitlement is
  `<slug>:compare` in the signed cookie.
- **Analytics**: the eight CRO events are sent with
  `{ quiz_slug, monetization_bucket, price_shown, currency }` through gtag
  (the same route the funnel quiz's older events take) and pushed to the GTM
  data layer as `oc_<event>`. If they don't appear in GA4's Realtime report,
  add one GTM trigger on custom events matching `^oc_` feeding a GA4 event
  tag. To split reports by bucket, register the four parameters as
  event-scoped custom dimensions in GA4 (Admin, Custom definitions).
  Our counter has three new steps: `share_card`, `challenge_shared`,
  `challenge_opened`.
- **Tests**: 15 funnel test files now, including `compare.test.ts` and
  `buckets.test.ts`. The runner aliases `server-only` to a stub
  (`tests/stubs/server-only.ts`).

## The Hinge product (Dec 18)

Full write-up: `docs/growth/PROMPTS.md`. Panel audits: `docs/growth/PANEL.md`.

- **What:** `/hinge-prompts` (free writer: 12 questions, her vibe and 3 best
  answers), the $6.99 Prompt Pack on the same page, 30 example pages at
  `/hinge-prompts/<slug>` (270 hand-written answers) and a free roast at
  `/hinge-profile-roast`. For the January rush on the apps.
- **No AI, no cost per use:** `lib/prompts/engine.ts` (server only) writes
  every answer from hand-written sentences and her words. The free preview
  holds three answers and the names and counts of the rest, nothing else.
- **Entitlement:** `prompts:pack` in the signed cookie. Checkout sells
  `prompt-pack` only from `/hinge-prompts`.
- **Counter:** quiz `hinge-prompts` and `hinge-profile-roast` in
  `FunnelCount`.
- **Posts:** three in `/kit` (`lib/share/hingeKit.ts`); short links `/prompts`,
  `/roast`, `/2truths`.
- **Tests:** `tests/funnel/prompts.test.ts`.

## The Owner's Manual (Dec 22)

Panel audits: `docs/growth/PANEL.md`. The counter showed why nobody bought:
the which-type quizzes had nothing to buy at all, and the "dumb" quizzes only
a 2-player roast more than a screen down.

- **What:** $4.99. A joke product manual about the person the quiz was about,
  with their name on the cover: eight printable pages (quick start, warning
  lights, troubleshooting, her answers as a test report, care schedule,
  vouchers, warranty). A PDF, for Letter or A4.
- **Where:** right after the free verdict on `golden-retriever-or-black-cat-boyfriend`,
  `what-kind-of-girlfriend-am-i`, `is-my-boyfriend-stupid` and
  `is-my-girlfriend-dumb`. 17 manuals, one per result. It opens at
  `/owners-manual/<quiz>?type=<result>` (noindex).
- **Code:** `lib/manual/` (catalogue and prices are public, `content/*` is
  server only and sent by `/api/manual` after the cookie check),
  `components/manual/`. The PDF is drawn on her device: no server cost.
- **Privacy, tested:** name, photo, note and answers never reach us or Stripe.
  They sit in localStorage `oc:manual:<quiz>`; checkout gets only the quiz and
  the result. Her own private link carries the answers after a `#`, which
  browsers don't send.
- **Counter:** `manual_named` (a name was typed, never the name),
  `manual_made` (a PDF was made). `paywall_view`, `paywall_cta_seen` and
  `checkout_click` work as on the other quizzes.
- **Adding one:** a slug in `MANUAL_LINES` and its content file;
  `tests/funnel/manual.test.ts` checks the length and tone rules.

## "Who's playing?" poll (Dec 19)

Google Analytics can't show gender, age or interests here by design: the site
never grants Google advertising consent (the banner and privacy page promise
"No ads, nothing sold"), and Google signals needs it. Instead
`components/features/WhoPoll.tsx` asks two optional, anonymous taps (gender,
then age band) under results on the 12-question quizzes, checklists and type
quizzes, once per device. Only daily counts per quiz and traffic source are
stored (FunnelCount events `who_*` and `age_*`). Read with:

    SELECT event, sum(n) FROM "FunnelCount"
    WHERE event LIKE 'who_%' OR event LIKE 'age_%' GROUP BY 1 ORDER BY 1;

Group by "quiz" or "source" for the split per quiz or per traffic source.

## OopsCupid Private (Dec 19)

- **What:** a $249 line for people with money, inside OopsCupid: hub
  `/private`, six free checks: reading the man you're seeing (free only, no
  kit, Dec 30, short address `/why-not-him`), and five with a kit (after an
  exit, dating with money, marrying again, getting ready to separate, being
  the partner with the money), five kits built from the buyer's answers, ten essays. Its own
  quiet design: the site header and footer are swapped for a private
  header and footer on `/private` pages.
- **Rules:** answers stay in the browser (localStorage); kit text is server
  only; entitlement `private/<kit>`; checkout sells a kit only on its own
  page. Details, counting queries and Meta ad copy:
  `docs/growth/PRIVATE-LINE.md`.
- **Discreet pages** (the separation check, its kit and its two essays,
  listed in `lib/private/discreet.ts`): the header shows Quick exit instead
  of links, and "Clear my answers from this device" removes the check and
  that kit's worksheets. Answers that show fear or control bring up a free
  safety card with helplines, above the result and the offer. Never put
  the safety information behind the paywall, and never add anything that
  helps someone snoop, hide money or move assets.
- **Tests:** `tests/funnel/private.test.ts`.

## Paid reports, AI and helplines (Dec 22, 2026 to Jan 1, 2027)

- **Pay cards:** `OfferCard` and `ReportOffer` in
  `components/report/premium/ReportOffer.tsx`. What they list comes from
  `lib/report/contents.ts`, which counts the report's own parts. Never type a
  promise into a page. Self-sabotage and friend role have their own lists there.
- **Where buyers land:** `<quiz>/premium`, never the quiz page (a reload there
  starts at question 1).
- **Scores:** three tests whose options start at 0 go through
  `lib/psychometrics/fromZero.ts`. Results saved before Jan 1, 2027 on those
  tests can differ from a fresh one.
- **AI:** one client, `lib/ai/client.ts`, with the model list, a second try and
  an OpenAI backup when `OPENAI_API_KEY` is set. `/api/ai/status` says what
  answers right now; the $4.99 read hides itself when nothing does. Live on
  Jan 1, 2027: DeepSeek answers, OpenAI refuses its key (401), so there is no
  backup until `OPENAI_API_KEY` is replaced in Vercel. Providers
  retire model names, so look there first when a read fails.
- **Helplines:** only from `lib/safety.ts`, the American line first.
