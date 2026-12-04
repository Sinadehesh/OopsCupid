# The 12-question funnel quizzes

Four top-click pages used to be 30-second tap tests. They ranked and got
clicks but did not sell. They now run a 12-question quiz built to convert,
on the **same URLs**, with the **same title keywords** and more indexable
text than before.

| URL | Quiz data | Results |
|---|---|---|
| `/is-my-boyfriend-stupid` | `lib/funnel/quizzes/boyfriend-dumb.ts` | Weaponized Incompetence · Sweet But Selective · Golden Retriever Brain · Functioning Adult |
| `/is-my-girlfriend-dumb` | `lib/funnel/quizzes/girlfriend-dumb.ts` | Selectively Helpless · Sweet But Selective · Certified Silly Goose · Functioning Adult |
| `/is-my-friend-a-pick-me` | `lib/funnel/quizzes/pick-me.ts` | Certified Pick-Me · Part-Time Pick-Me · Certified Girl's Girl |
| `/is-he-avoidant` | `lib/funnel/quizzes/avoidant.ts` | The Intimacy Allergy · Hot-and-Cold Minimalist · Not That Into You · Actually Interested |

The old tap-test data is still in `lib/quizzes/tickTests*` because other
pages list those slugs and the cluster links read from it. To go back to a
tap test on one page, point its `app/<slug>/page.tsx` at `TickPage` again.

## How a page works

- `lib/funnel/registry.ts` maps a URL slug to its quiz.
- `lib/funnel/page.tsx` renders metadata (title from `quiz.seo.titleTag`,
  canonical, OG card), Quiz JSON-LD, the quiz, then server-rendered text:
  what the quiz looks at (every question, by dimension), the FAQ with
  FAQPage JSON-LD, and the cluster links. This text is what ranks.
- `components/funnel/FunnelQuiz.tsx` wires the quiz to the money path.
- `components/funnel/QuizEngine.tsx` renders any quiz: intro → 12 questions
  (options shuffled per visitor) → a short "reading your answers" beat →
  free result (honest score, one receipt quoting her own answer, share
  image + group-chat text) → paywall (one dimension free, the rest locked
  by name, numbered contents, 7-day refund line) → checkout modal with an
  unticked add-on → unlocked breakdown with her answers quoted back,
  decoders, the 7-day plan and the script pack.
- `lib/funnel/scoring.ts` holds the scoring. Each quiz's result picker is a
  pure function with unit tests in `tests/funnel/` (`npm run test:funnel`).

## Money

| SKU | Price | Unlocks |
|---|---|---|
| `breakdown` | €9.99 (€4.99 until Dec 4, 2026) | The breakdown for the quiz page it was bought on |
| `breakdown-scripts` | €18.98 | Breakdown + that quiz's script pack (the add-on ticked at checkout) |
| `scripts` | €8.99 | That quiz's script pack (the upsell after buying the breakdown) |

Amounts are set server-side in `lib/stripe/products.ts` (inline
`price_data`, like `quick-read` and `guide`), so no Stripe dashboard work is
needed. `/api/checkout` refuses these SKUs on any page that isn't a funnel
quiz (`lib/funnel/slugs.ts`). After payment `/unlocked` verifies the session
and the cookie records `<slug>:breakdown` and/or `<slug>:scripts` in
`reads`, for that funnel page only, so a breakdown can never open a Quick
Read, a guide or another quiz (`tests/funnel/entitlements.test.ts`). The
€19.99 `premium-report` still unlocks everything, these included, and a
Quick Read bought on one of these pages before the switch opens its
breakdown.

## The paid content never ships to the browser

The quiz definitions the browser loads hold only the free parts. The
playbooks (7-day plan, decoders) and script packs live in
`lib/funnel/paid.ts`, which only the server imports. `/api/funnel/content`
returns them after checking the signed cookie; the page passes the client
only a public preview (scenario names and the sample first line shown at
checkout). Never import `lib/funnel/paid.ts` from a client component. To
check after a build: none of the long strings in the `*-products.ts` files
should appear under `.next/static`.

## Rules this copy follows (see also PAID-CONTENT.md)

No timers, invented counts, testimonials or strikethrough prices; the
add-on is never pre-ticked; UK/EU buyers tick an instant-access consent
box; results describe the pattern in her answers and never diagnose
anyone or claim to know another person's intent. Statistics appear only in
the FAQ with their population named.

The research behind the copy, ordered by Search Console clicks, is in
`docs/growth/quiz-market-research.md`.
