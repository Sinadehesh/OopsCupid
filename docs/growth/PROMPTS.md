# The Hinge product: prompt writer, Prompt Pack, examples and roast

Built Dec 18, 2026, for the January rush on the dating apps (Dating Sunday
is Jan 3, 2027; the busy season runs to Feb 14). The Panel audits are in
`docs/growth/PANEL.md` (Dec 18).

## Why this product

- The site had traffic for joke quizzes but no sales: Dec 4 to 17, 270
  visits, 30 paywall views, 1 checkout, 0 purchases (step counter and the
  Purchase table).
- Search Console (28 days to Dec 17): 4,143 impressions, 48 clicks, zero
  for dating-profile searches. "Hinge prompts" searches are a new,
  seasonal audience the site had never reached.
- It costs nothing to run: no AI, no per-use cost. The answers are built
  from hand-written sentences and her own words, on our server.

## What's live

| Page | What it does | Price |
|---|---|---|
| `/hinge-prompts` | The writer: 12 questions (2 taps, 10 short typed answers, skippable, at least 4 needed), then her profile vibe and her 3 best answers | Free |
| same page, after paying | The Prompt Pack: every prompt the writer can fill (up to 28) in funny, flirty and sincere versions, 10 openers, 3 bios, a Shuffle button | $6.99 once (`prompt-pack`) |
| `/hinge-prompts/<slug>` | 30 example pages, 9 hand-written answers each (270 in all), a formula and what to avoid | Free |
| `/hinge-profile-roast` | Paste up to 3 answers, get a score out of 10, a roast and a fix for every problem it finds | Free |

Short links for posts: `/prompts`, `/roast`, `/2truths` (temporary
redirects tagged `utm_source=slides`).

Links in: the homepage band under the Christmas band, the footer ("Your
Patterns"), the sitemap, `llms.txt`, and the roast and writer link to each
other.

## How it works

- `lib/prompts/library.ts`: the 30 prompts and 270 examples (browser-safe).
- `lib/prompts/questions.ts`: the writer's questions, chips and vibes
  (browser-safe).
- `lib/prompts/engine.ts` (server only): cleans her answers (strips
  "I'm good at", dashes, phone capitals), writes every answer from two
  templates per prompt and tone, keeps every answer at or under Hinge's 150
  characters, picks her best three (one about her, one conversation
  starter, one on what she wants, using different details of hers), and
  builds openers and bios. `previewOf()` is the free result: her three
  answers plus the names and counts of the rest. Nothing else.
- `app/api/prompts/route.ts`: the only way to get answers. Everyone gets
  the preview; only a cookie holding `prompts:pack` gets the pack. The
  preview is always built at seed 0, so Shuffle can't be used to collect
  the pack for free.
- `lib/prompts/roast.ts`: the roast, in the browser. 30 cliché checks
  (travel, foodie, partner in crime, "just ask"...), rules, adjective
  lists, emoji, shouting, exes; credit for specific details and for a hook
  to reply to. The score is ours and playful, and the page says so.
- `components/prompts/PromptWriter.tsx`, `ProfileRoast.tsx`: the screens.
  Her answers stay in her browser (`localStorage`, key `oc_prompts_v1`), so
  her result is still there after Stripe or a reload.

## Money path

- SKU `prompt-pack`, $6.99 (`PRICE.promptPack` in `lib/pricing.ts`),
  grants `promptPack: true` and nothing else.
- `/api/checkout` sells it only with a `returnTo` under `/hinge-prompts`.
- After payment, `/unlocked` sets the cookie with `prompts:pack` in `reads`
  and sends her back to `/hinge-prompts#writer`, where her pack opens.
- Restore on another phone: `/restore` (email and receipt), as for every
  product. 7-day refund, one payment, no subscription.

## Measuring it

Step counter (Neon, `FunnelCount`), quiz `hinge-prompts`:
`quiz_start` → `quiz_halfway` → `quiz_complete` → `result_view` →
`paywall_view` → `paywall_cta_seen` → `checkout_click` → `purchase`, and
`nobuy_price`, `nobuy_unsure`, `nobuy_fun`, `nobuy_trust` from the "What
stopped you?" poll. The roast counts as quiz `hinge-profile-roast`
(`quiz_start`, `quiz_complete`, `result_view` with bands low, mid, good,
great).

```sql
SELECT "event", SUM("n") FROM "FunnelCount"
WHERE "quiz" IN ('hinge-prompts', 'hinge-profile-roast') AND "day" >= '2026-12-18'
GROUP BY "event" ORDER BY 2 DESC;
```

What to change on what evidence (Laja: no A/B tests at this traffic):
- Many starts, few completes: the questions are too much work. Cut to 8.
- Many results, few paywall views: the free answers satisfy her. Show
  fewer free answers only if `nobuy_fun` leads the poll.
- `nobuy_price` leads after 50 paywall views: try $4.99.
- `nobuy_trust` leads: add a sample pack page (real output, no invented
  reviews).

## Posts

`/kit` has three ready posts built from the same text (`lib/share/hingeKit.ts`):
- "Hinge prompts: red flag or green flag?" (play-along, the roast's own
  verdicts) → `/roast`
- "Hinge prompt answers that sound like you" (slides and a pin) → `/prompts`
- "Two truths and a lie ideas for Hinge" (slides and a pin) → `/2truths`

The Hinge pages are at the top of the Google checklist in `/kit`.

## Rules

- Never claim more matches, likes or replies. Never invent a count: every
  number on the paywall is counted from her own pack.
- Not affiliated with Hinge or Match Group: said on every page.
- The 150-character limit is "as of December 2026". If Hinge changes it,
  change `HINGE_LIMIT` and `HINGE_MAX` and the copy that says 150.
- `tests/funnel/prompts.test.ts` fails on: an example over 150 characters
  or tripping the roast, a dash, a paid answer in the free preview, a
  count that doesn't match, a broken entitlement, or a kit post that shows
  anything the pages don't.
