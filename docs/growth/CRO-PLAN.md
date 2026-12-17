# CRO plan: meme quizzes that sell (Dec 17, 2026)

The owner's brief: most traffic is meme and entertainment quizzes, but every
result ends in a serious self-help pitch, prices drift between pages, and the
free result has no viral loop. This file is the Phase 0 audit and the plan.

## Defaults used (the brief's blanks)

- **Currency:** USD, everywhere. The site switched from EUR on Dec 8, 2026
  (main market: USA). No euro amount is left in the UI or data.
- **Payment:** Stripe Checkout with inline `price_data` (no dashboard Price
  IDs). The amount is decided on the server from one table.
- **Priority meme quizzes:** /is-my-girlfriend-dumb, /is-my-boyfriend-stupid,
  /is-my-friend-a-pick-me (the three busiest quiz pages in our own counter and
  Search Console). The share card and Compare & Roast also work on every
  comedy 40-second checklist (/is-my-friend-mad-at-me, FWB bingo...).
- **Analytics:** GA4 through GTM (window.gtag, consent-gated), Vercel Web
  Analytics, and the site's own counter (FunnelCount in Neon).

## Phase 0 audit

| What | Where |
| --- | --- |
| 12-question quizzes (data, scoring, FAQ) | `lib/funnel/quizzes/*.ts`, `lib/funnel/scoring.ts`, registry `lib/funnel/registry.ts`, paid content server-only in `lib/funnel/paid.ts` |
| 40-second checklists | `lib/quizzes/tickTests*.ts`, scoring `scoreTick`, page + FAQ `lib/quizzes/tickPage.tsx` |
| Which-type quizzes | `lib/quizzes/typeQuizzes.ts`, page + FAQ `lib/quizzes/tickPage.tsx` |
| Long tests | `lib/quizzes/registry.ts` + one engine per test under `app/<slug>/_components` and `components/features/QuizWidget.tsx` |
| Games | `lib/quizzes/choiceGames.ts`, `versus.ts`, `flagGame.ts`, `lib/games/*` |
| Prices | `lib/stripe/products.ts` (server truth, cents) but also typed by hand: funnel `unlock.price`/`orderBump.price`, FAQ answers in the funnel quiz files and `tickPage.tsx`, homepage (`StorySections`, `app/page.tsx`), footer, `llms.txt` |
| Checkout | `app/api/checkout` (SKU + returnTo, server price), `/unlocked` → `api/checkout/verify` mints the signed `oc_access` cookie (`lib/stripe/access.ts`); per-page unlocks are recorded as `<slug>:breakdown`, `<slug>:scripts` |
| Navigation | One `components/layout/Header.tsx` in the root layout for every page. The other `<nav>` tags are breadcrumbs and jump links. Nothing duplicated. |
| Result screens | Funnel: `Result` in `components/funnel/QuizEngine.tsx`. Checklists: `components/tick/TickPicker.tsx`. Type: `components/tick/TypeQuiz.tsx`. Long tests: each engine's FreeResult. |
| Persistence | localStorage per quiz; Neon Postgres via Prisma; HMAC-signed tokens (`ACCESS_TOKEN_SECRET`); answers already travel inside links for the gift quiz and surveys (`lib/knowme`, `lib/survey`), so 2-player challenges need no new backend. |

The real mismatch: the comedy quizzes end in a $9.99 "7-day plan" scorecard,
a programme offer and guides; the checklists offer a $8.99 read and the
$19.99 report whatever the tone.

## Plan

1. **One pricing source** `lib/pricing.ts`: currency, every price in cents,
   offer names and CTA copy per bucket. `STRIPE_PRODUCTS`, quiz unlock prices,
   FAQs, homepage and footer all read it.
2. **`bucket` on every quiz definition** (`pure_comedy`, `relatable_pain`,
   `clinical_diagnostic`), required by the types and checked by a test.
   Offers follow the bucket: comedy gets only the $2.99 Compare & Roast;
   relatable gets the tactical unlock ($6.99 scorecard, $4.99 read);
   clinical keeps the $19.99 report, programmes and the Pass.
3. **Receipt share card** on comedy and relatable results: on-page receipt,
   1:1 and 9:16 PNG export (canvas), Save Story Card and Challenge a friend
   above the fold.
4. **Compare & Roast** ($2.99): Player 1's answers travel in the link
   (`?vs=…&n=…`), Player 2 plays free, sees how many they disagreed on and a
   blurred side-by-side card; paying unlocks the full roast receipt (roast
   lines and the combined archetype come from the server, gated by the
   `<slug>:compare` entitlement) and a 2-player story card.
5. **Analytics**: the brief's exact events with quiz_slug,
   monetization_bucket, price_shown and currency, to GA4 and Vercel, mirrored
   in our counter.

Not built in this pass: the custom inside-joke quiz builder (the brief's
secondary upsell or A/B option) and a $4.99 party pack. The gift quiz
(`/gift-quiz`) already covers "make a quiz about you and send it".

## What shipped (Dec 17, 2026)

| Phase | Done | Where |
|---|---|---|
| 1. One pricing source | Every price, the currency and each bucket's offer copy in `lib/pricing.ts`; the checkout catalogue, quiz unlocks, FAQs, homepage, footer, guides, workbook and `llms.txt` read it. Prices changed to the brief's bands: breakdown $9.99 → $6.99, scripts $8.99 → $3.99, personal read $8.99 → $4.99. | `lib/pricing.ts`, `lib/stripe/products.ts` |
| 1. Buckets | `bucket` is a required field on every quiz type; 85 pages tagged. A generated browser map (`lib/bucketMap.ts`) is kept in sync by a test. | `lib/monetization.ts`, `tests/funnel/buckets.test.ts` |
| 1. Offer by bucket | Comedy: no breakdown, scripts, read, report, guides, programme or "take the serious test" pitch (12-question quizzes, checklists, type quizzes, choice and versus games, swipe game, emails). Relatable: tactical breakdown or the $4.99 read only. Clinical: unchanged. The server refuses the wrong SKU on the wrong page. | result components, `app/api/checkout/route.ts`, `lib/email/content.ts` |
| 1. FAQs | The price question on every quiz page comes from `pricingFaq(bucket)`. | `lib/funnel/page.tsx`, `lib/quizzes/tickPage.tsx` |
| 1. Navigation | Already one header for the whole site (audit); nothing to merge. | `components/layout/Header.tsx` |
| 2. Story card | 9:16 and 1:1 PNG receipt drawn on a canvas: "8/12 HALF CAN'T, HALF WON'T", three of her answers, a stamped verdict, oopscupid.com watermark and the quiz link. Save Story Card, Send to Partner and Challenge a Friend sit above the fold (tested at 375 × 667). | `lib/share/storyCard.ts`, `lib/share/receipt.ts`, `components/share/StoryCardBar.tsx` |
| 3. Compare & Roast | Challenge link carries player 1's answers (`?vs=…&m=p#n=Name`; the name stays after # so analytics never records it). Player 2 plays free, sees "You two disagreed on 7 things, including Question #3" with the real side-by-side blurred above the $2.99 button. Paid: every answer side by side, splits highlighted, a roast line per split and the duo archetype from `/api/compare` (cookie-gated, wording server-only), plus a 2-player story card. Either player can send theirs back. | `lib/compare/*`, `components/compare/ComparePanel.tsx`, `app/api/compare/route.ts` |
| 4. Analytics | `quiz_started`, `quiz_completed`, `share_card_downloaded`, `challenge_link_shared`, `challenge_opened_by_player2`, `paywall_viewed`, `checkout_clicked`, `purchase_completed`, each with `{ quiz_slug, monetization_bucket, price_shown, currency }`, to GA4 (gtag), the GTM data layer (as `oc_<name>`) and Vercel; the three viral steps also in our own counter. | `lib/analytics.ts`, `lib/track.ts` |

Still not built: the inside-joke quiz builder, the $4.99 duo/party pack, and
Compare & Roast on the type quizzes and games (they sell nothing now).
Flag Runner's level unlock still uses the "unlock everything" bundle: it is a
game mechanic, so it was left alone.
