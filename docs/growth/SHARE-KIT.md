# Distribution: the share kit, creators, story cards and tracking

The free-traffic side of the site, built Nov 2026. The sales side is in
`docs/HANDOFF.md`; read that first. Everything here is live on oopscupid.com.

## The share kit: `/kit`

The owner's posting page (noindex, not linked from the site). Open it on a
phone; every step is spelled out there.

- **Today's two posts** (`components/share/TodayPost.tsx`): post 1 is a
  play-along slideshow, post 2 a quiz slideshow, each list in its own daily
  rotation. Save the slides, upload to TikTok as Photo, add a sound, paste
  the caption. Same slides for Instagram in the 4:5 feed size.
- **Play-along posts** (`lib/share/plays.ts`): the format small accounts got
  300K to 6M views with in Nov 2026 (a vidIQ outlier search): she tests her
  boyfriend or a friend, then comments the score. Red flag or green flag
  (3 parts, from `lib/quizzes/flagGame.ts`), "Ask your boyfriend these" and
  "Send this to your bestie" (from the friend quiz questions), and a bingo
  card per bingo game. Funnel pages get "take the free 2-minute quiz" on
  their bingo end slide.
- **Quiz slideshows and Pinterest pins** (`lib/share/kit.ts`): one per type
  quiz and tap test, generated from the quiz data. `/kit/pinterest.csv` is
  Pinterest's bulk-upload file.
- **Images** are drawn on request by `lib/share/art.tsx` (next/og):
  `/slides/<slug>/<n>.png` (add `?size=feed` for 4:5), `/pins/<slug>.png`.
  The Nunito fonts are read from disk (`outputFileTracingIncludes` in
  `next.config.mjs` ships them). Don't fetch them over the network: a
  protected preview address answers with a login page, which then got
  cached as the font and broke every image on that server (fixed Dec 19).
- **Short addresses** for the last slide, easy to type from a phone:
  `/flags`, `/bf`, `/bestie`, and for the Hinge posts `/prompts`, `/roast`,
  `/2truths` (temporary redirects in `next.config.mjs`, tagged
  `utm_source=slides`).
- **Hinge posts** (`lib/share/hingeKit.ts`, Dec 18): a red flag or green
  flag play-along (the roast's own verdicts), a writer post and a two
  truths and a lie post, both with pins. Post them through January; the
  product is in `docs/growth/PROMPTS.md`.
- **Google checklist:** pages with no impressions, 10 inspection requests a
  day, ticked off on the device (`components/share/IndexChecklist.tsx`).
  `node scripts/indexnow.mjs <paths>` pings Bing and others after a deploy.
- **Ready-made video ad** in `public/kit/ads/`: the Instagram one ("how well
  does he know you?") is current. The TikTok "his receipt" ad shows the old
  tap game for `/is-my-boyfriend-stupid`; it is off the kit and must not be
  run until re-cut. The scripts that rendered both are not in the repo.

## Story cards

Every result has "Post to my story": a 1080x1920 card of her result
(`/api/story`, `lib/share/story.ts`, `components/share/ResultShare.tsx`),
shared as a file so it goes straight into Instagram or TikTok.

## The friend quiz

`/how-well-do-you-know-me` and `/how-well-does-your-boyfriend-know-you`
(`lib/knowme/knowme.ts`): she answers ten questions about herself, sends the
link, and each friend who takes it is offered their own. Nothing is stored;
the answers travel inside the link.

## Creators: 30% of sales

- A creator's link is any page with `?via=name`. `components/layout/ViaCapture.tsx`
  remembers it for 30 days (only where analytics consent allows), and
  `/api/checkout` copies it into the Stripe session metadata as `via`.
  Keep that field when changing checkout.
- `/creators` is the public offer. Its earnings table reads prices from
  `lib/stripe/products.ts`, so it follows any price change.
- `/creators/stats?key=<CREATOR_STATS_KEY>` is the owner's view: sales and
  commission per creator per month, read from Stripe net of refunds, plus
  applications (leads with `quizType: "creator"`) and a link maker. Each
  creator gets a private signed link that shows only their rows.
  `CREATOR_STATS_KEY` must be set in Vercel for any of it to open.

## Tracking and consent

- Google Tag Manager `GTM-56PTMMXV` (GA4 inside it) loads from
  `app/layout.tsx`. Consent Mode defaults to denied.
- The banner (`components/layout/CookieBanner.tsx`) shows only where the
  device time zone is in Europe. Elsewhere GTM loads unless Global Privacy
  Control is on or she opted out in the footer. GTM never loads on `/survey`.
- `lib/track.ts` pushes every event into the data layer, which is what the
  Meta Pixel plan in `docs/growth/meta-ads.md` hooks into.

## Owner's routine

1. Two posts a day from `/kit`, replying to comments in the first hour.
2. Ten creator messages a week (copy in `/kit`).
3. Ten Google inspection requests a day (checklist in `/kit`).

## Reels: the slideshows as videos (Dec 4)

`npm run reels -- --today` turns the day's two /kit posts into 9:16 MP4s
in `out/reels/<date>/` (git-ignored), each with a caption file. Any deck
works too: `npm run reels -- red-or-green-1 ask-him`.

- **What's in them:** a punch-in on the first slide, swipe transitions, a
  progress bar, a 3-2-1 countdown on "ask" and "red or green" slides, a
  shake on a red-flag verdict, "PAUSE + SCREENSHOT" on bingo cards, and
  sound effects (whoosh, pop, ticks, ding, buzzer, chime, shutter,
  sparkle) synthesised by ffmpeg, so nothing needs a licence.
- **No music on purpose:** the owner adds a trending sound in the app
  when posting. That is what gets reach, and no API can pick one.
- **Slides come from a local copy of the site** (`npm run build`, then
  `PORT=3123 npm run start`). Don't render from www.oopscupid.com from a
  cloud machine: repeated requests trip Vercel's bot checkpoint (seen
  Dec 4).
- **Delivery:** both videos go to the owner's phone each morning (the
  "Daily OopsCupid reels" scheduled task sends the MP4s and captions into
  the Claude app). The owner saves them, adds a sound in TikTok or
  Instagram and posts. TikTok drafts were tried on Dec 4 through vidIQ:
  TikTok refuses a video unless it is a real post with a privacy level,
  comment setting and music confirmation chosen by the owner, so drafts
  are not possible that way. Instagram has no way for apps to save drafts.

**Gift quiz (Dec 4):** `/gift-quiz` (short link `/gift`) is a Christmas
"how well do you know me": she picks who it's for, answers ten festive
questions, adds a note, and sends a wrapped link. The `ask-gift` reel takes
video 2's slot every other day (not Sundays) until Dec 24.

**Captions follow the 6 Ps** (`docs/growth/SIX-PS.md`): every deck has a
`ps` object and its caption is built from it; the funnel tests check all.

**Daily selection (Dec 4):** video 1 is a "test your man" reel for one of
the four flagship tests (`lib/share/testDecks.ts`, two hooks each, short
links /avoidant, /attachment, /cheating, /manipulative). Video 2 alternates
play-alongs and quizzes; bingo cards only on Sundays. The reels invite her
to take the test; none pretends to be a customer.

## Solo quiz campaign · 28 December 2026

At /kit#solo-pins, use /kit/pinterest.csv?only=solo for ten pins, two
per day for five days starting the day after download. The board is
Relationship Quizzes. Generating the file does not publish the pins.
The four manual quizzes keep their personalised gift. The other comedy
results show a matched solo guide before any invitation to play together.
The optional Reply Deck is disabled without the server setting
REPLY_DECK_V1. Keep the paid copy out of this public repository.
If the offer changes, regenerate the CSV so the advertised price matches.

For a test, start in a fresh tab with /?oc_test=1. Our aggregate step
counter will ignore that tab until it closes or visits /?oc_test=0.
Stripe is still live. The flag only affects the site's own counter.

Use the first 100 offer_session counts as a checkpoint. These are tab
sessions with a primary purchase button at least halfway on screen,
not unique people. Keep raw views and sessions separate. The earlier
owner test is in the old click total. Leave historic data intact.
checkout_ready records a returned checkout URL. Only a verified
purchase counts as a sale. pin_landing uses the pin ID in the quiz field.

```sql
SELECT event, source, SUM(n) AS total
FROM "FunnelCount"
WHERE event IN ('offer_session', 'checkout_ready', 'checkout_failed', 'pin_landing')
GROUP BY event, source
ORDER BY event, total DESC;
```

## Pinterest by itself: /pins.xml · 28 December 2026

`/pins.xml` (`lib/share/pinFeed.ts`) is an RSS feed that Pinterest reads
about once a day. Every new entry becomes a pin that opens its quiz. Three
entries come out a day from 28 December 2026: the solo pins first, mixed
with the quiz pins; Christmas pins are left out. New quizzes join the end.

- **Owner's part, once:** a Pinterest business account with
  oopscupid.com claimed, then Settings, Create Pins in bulk, Auto-publish,
  Connect RSS feed, `https://www.oopscupid.com/pins.xml`, board
  Relationship Quizzes.
- **Instead of the CSV files, not as well as them:** the CSV and the feed
  hold the same pins, so using both would post everything twice.
- **Never change a pin's guid or reorder the pins already out:** Pinterest
  would pin them again. `tests/funnel/pin-feed.test.ts` checks the rest.
- Links carry `utm_source=pinterest`, `utm_medium=organic_social` and the
  pin's slug as `utm_content`.
