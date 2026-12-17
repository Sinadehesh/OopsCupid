# Payment setup checklist

Last updated Dec 17, 2026 (CRO pass: buckets, Compare & Roast).

## Nothing to create in the Stripe dashboard

The site sends Stripe every price as **inline `price_data`** from the server
(`app/api/checkout/route.ts`), so there are **no Stripe Product IDs or Price
IDs** to create, copy or keep in sync. Adding or changing a price is one edit
in `lib/pricing.ts`, then a deploy.

- Currency: **USD** (`CURRENCY` in `lib/pricing.ts`).
- Keys: `STRIPE_SECRET_KEY` and `ACCESS_TOKEN_SECRET` live in Vercel's
  environment variables only. Neither is in the code, and the browser never
  sees either: it sends a SKU name, the server looks up the price.
- Entitlements are a signed `oc_access` cookie set by `/api/checkout/verify`
  after Stripe confirms payment (`lib/stripe/access.ts`).

## Every SKU and what it costs

Source of truth: `PRICE` in `lib/pricing.ts`. The catalogue is
`lib/stripe/products.ts`; `tests/funnel/buckets.test.ts` fails if a page shows
a different price from the one charged.

| SKU | What it is | Price | Sold on (bucket) | Unlocks |
|---|---|---|---|---|
| `compare` | **NEW.** Compare & Roast (2-player side-by-side, roast lines, duo type, 2-player story card) | $2.99 | pure_comedy quizzes and checklists | `<slug>:compare` for that quiz |
| `breakdown` | Tactical breakdown of a 12-question quiz (scorecard + 7-day plan) | $6.99 (was $9.99) | relatable_pain 12-question quizzes | `<slug>:breakdown` |
| `scripts` | That quiz's script pack ("what to text") | $3.99 (was $8.99) | relatable_pain, as the add-on or upsell | `<slug>:scripts` |
| `breakdown-scripts` | Both together | $10.98 | relatable_pain | both |
| `quick-read` | Personal written read of a checklist | $4.99 (was $8.99) | relatable_pain and clinical checklists, versus games | `<slug>` |
| `premium-report` | The full report (also opens every report, read and guide) | $19.99 | clinical_diagnostic | all reports |
| `report-programme` | Full report + the matched 4-week programme | $29.99 | clinical_diagnostic | report + one programme |
| `programme` | One guided programme | $19 | clinical_diagnostic | one programme |
| `report-workbook-bundle` | Pattern Pass: every programme and report | $49 | /workbook | everything |
| `pass-upgrade` | Pass upgrade for someone who already bought a report or programme | $49 minus what they paid (rounded down to whole dollars) | /workbook | the Pass |
| `first-date-kit` | First Date Field Kit | $7 | its kit page | the kit |
| `report-first-date` | Attraction report + First Date Kit | $26.99 | its report page | both |
| `guide` | One short guide | $1.99 | /guides | that guide |

## Where each SKU may be bought (enforced on the server)

`app/api/checkout/route.ts` refuses a SKU on a page that doesn't sell it,
before any money is taken:

- `breakdown` / `scripts`: only a 12-question quiz page, and **never** a
  pure_comedy one.
- `compare`: only a pure_comedy quiz or checklist (`compareKindOf` in
  `lib/monetization.ts`).
- `quick-read`: never on a pure_comedy page.
- Email buy links (`/api/email/buy`) for a comedy quiz now send her back to
  the quiz instead of the old breakdown checkout.

## Checks after a price change

1. `npm run test:funnel` (prices, FAQs and buckets must agree).
2. Deploy, then open one quiz per bucket on a phone and check the price on
   the button matches the Stripe Checkout page.
3. Past buyers are unaffected: their cookie keeps whatever it unlocked.
