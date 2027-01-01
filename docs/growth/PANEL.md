# The Panel: who decides funnel work

Owner's rule (Dec 8, 2026). Every landing page, quiz flow, paywall, price
tier, email capture and line of copy on OopsCupid is decided by five real
experts' published methods. No generic AI copy habits, no default SaaS
templates, no tactic that none of them teaches.

## Who rules what

When they disagree, the expert who owns that layer decides.

| Layer | Decides | Their documented work |
|---|---|---|
| Quiz flow, segmentation, where any gate goes | **Ryan Levesque** | *Ask* (2015), *Choose* (2019), The ASK Method |
| Emotional framing, trust, buyer psychology | **Talia Wolf** | GetUplift, Emotional Targeting |
| Headlines, microcopy, value propositions, buttons | **Joanna Wiebe** | Copyhackers, conversion copywriting |
| Visual hierarchy, clutter, friction | **Peep Laja** | CXL, ResearchXL, PXL |
| Effort, task size, when to prompt | **BJ Fogg** | *Tiny Habits* (2019), the Fogg Behavior Model (B=MAP) |

## What each one checks

Use these as the checklist. Cite the idea by name in the audit.

**Ryan Levesque**
- Does the quiz sort people into a few clear buckets, and does each bucket
  get its own result and its own offer? (bucketed segmentation)
- Do the first questions ask little, so every tap is a small yes before
  the bigger ask? (the Micro-Commitment Bridge)
- Do we ask people what they want in their own words before building it?
  (the Deep Dive Survey; `WhyPoll` is the short form)
- Do we ask the people who didn't buy why not, and change the offer on
  that? (the Pivot Survey; the "What stopped you?" poll on funnel paywalls)
- Is any gate (email, payment) in the place the flow earns it?

**Talia Wolf**
- What is she feeling at this exact step, and does the copy and picture
  speak to that feeling, not to the product's features? (Emotional
  Targeting)
- Where will she hesitate, and is her worry answered right there?
- Does it talk about her and the outcome she wants, not about us?
- Was the emotion found in research (what visitors say, reviews,
  competitors' pages), not guessed?

**Joanna Wiebe**
- Is the headline clear before it is clever? Does it say what she gets?
- Does the copy use her words (voice-of-customer research)?
- Does every button finish the sentence "I want to ___" and say what
  happens on the tap? Does it match the words that led to it?
- Is there a click trigger beside the main button: the price, the
  refund, "no subscription", whatever answers the last doubt?

**Peep Laja**
- Research before changes: analytics (the step counter), on-page polls,
  user tests. ResearchXL, not opinions or "best practices".
- Is there enough traffic to A/B test? At under a few hundred conversions
  a month, there isn't: make research-led fixes and watch the counter
  instead of calling tests on tiny numbers.
- Heuristic pass on each screen: relevance, clarity, value, friction,
  distraction. One main action per screen.
- No hype: no claim the page can't back up.

**BJ Fogg**
- B=MAP: behaviour happens when motivation, ability and a prompt meet at
  the same moment. Which one is missing at this step?
- Ability: how much time, money, physical effort and mental effort does
  this step cost? Make the step smaller before trying to motivate harder.
- Is the prompt at the moment she is able and motivated, not before?
- Does the step help her do what she already wants and feel successful?

## House rules still win

The panel works inside the owner's rules in `docs/HANDOFF.md` and
`docs/growth/SIX-PS.md`. No invented reviews, numbers, urgency, discounts
or "was" prices, the 7-day refund everywhere, add-ons never pre-ticked,
British spelling, no em or en dashes in site copy. An expert's tactic that
breaks a house rule is not used, and the audit says so. Example:
Levesque's email opt-in before the result is not used, because every live
post and every quiz intro promise "free result, no sign-up".

## The gate (before any UI, route or copy change)

1. Write a **Panel Audit**: five sections, one per expert, each judging the
   current or proposed version by that person's method, ending in **PASS**
   or **VETO** with the idea cited.
2. Any VETO: revise the proposal and audit again. No code until all five
   PASS.
3. After the change, check the diff line by line against all five and
   strip anything that is there only out of habit.
4. Log the audit below: date, what was audited, the evidence, the verdicts
   and what changed.

## Audit log

### Dec 8, 2026: result, paywall and checkout on the 5 funnel quizzes

**Evidence:** step counter, the 5 funnel pages together: 31 visits, 26
starts, 22 finishes, 21 paywall views, 1 checkout opened, 0 paid. The quiz
holds people (85% finish). The leak is paywall to checkout. **Correction
(same day):** this was first logged as "last 30 days". The counter only
started on Dec 4, so these are Dec 4 to 8, five days.

**Round 1 (live version): five VETOs**
- Levesque: VETO. The buckets and per-result offers are right, but there
  was no Pivot Survey: 20 non-buyers and no idea why.
- Wolf: VETO. The paywall headlines speak to the feeling. The checkout
  step dropped it ("Get it") and lost the refund promise at the moment of
  most doubt.
- Wiebe: VETO. "Your breakdown is one tap away" was untrue (a Stripe card
  page follows). "Get it" fails the "I want to ___" test and didn't match
  the paywall's "Show me my breakdown". No click trigger by the pay button.
- Laja: VETO. 21 paywall views a month can't support an A/B test, so the
  next move is qualitative research. Prices show in € to a mainly US
  audience: a likely friction, unmeasured.
- Fogg: VETO. "One tap" hid the effort still to come (the card form); the
  process and time weren't stated.

**Round 2 (what shipped): five PASSes.** In `components/funnel/QuizEngine.tsx`:
- Checkout headline "See your full breakdown 👀".
- "How it works: pay on Stripe's secure page, then you land straight back
  here and your breakdown opens. About a minute."
- Pay button "Show me my breakdown · €9.99" (with the add-on "Show me my
  breakdown + scripts", scripts alone "Show me my scripts").
- Under it: "One-time payment through Stripe · No subscription" and the
  7-day refund line.
- "No thanks, just my free result" now asks once per session, optional:
  "Fair enough. What stopped you?" 💸 The price / 🤷 Not sure what I'd get /
  😂 Just here for fun / 💶 Paying in euros, plus Skip. Counted as
  nobuy_price, nobuy_unsure, nobuy_fun, nobuy_euros in FunnelCount only.

**Self-check after the diff:** the "How it works" line first sat below the
add-on, under the fold on a phone (seen in a 390 px screenshot), so nobody
deciding would read it. Moved directly under the product box (Fogg: the
effort has to be visible at the moment of decision; Laja: put it where the
eye already is). Nothing added only out of habit.

**Read the answers:**

```sql
SELECT quiz, source, event, sum(n) FROM "FunnelCount"
WHERE event LIKE 'nobuy_%' GROUP BY 1, 2, 3 ORDER BY 4 DESC;
```

**Decisions waiting on that data:**
- Mostly `nobuy_euros`, from US sources: show and charge prices in dollars
  (Laja: friction; Wolf: trust). That touches every price on the site, so
  it waits for the evidence.
- Mostly `nobuy_fun`: her motivation is enough for a free laugh but
  below the action line for €9.99 (Fogg). Levesque: give that bucket a
  smaller, playful offer, or none.
- Mostly `nobuy_unsure`: the paywall isn't clear about what's inside
  (Wiebe, Laja). Rewrite the "What's inside" list from what buyers and
  pollers say.
- Mostly `nobuy_price`: test the price only once there's enough traffic
  to read a result (Laja).

### Dec 8, 2026 (second): the paywall screen and homepage routing

Status: built on Dec 8 and 9 after the owner's "it should be dollar and yes
go". Phase 2 changed on the owner's word: dollars for everyone, not split by
region. The build is logged in the next entry.

**Evidence**
- Step counter (Dec 4 to 8 only): 21 paywall views, 1 checkout opened.
  `paywall_view` fires when the first pixel of the paywall shows. On a
  390 x 664 phone the paywall starts about 130 px below the fold and is
  about 1,700 px tall; its main button is about 1,500 px further down.
  So "saw the paywall" means "scrolled a little", not "reached the button".
- Search Console, 30 days: about 115 clicks to oopscupid.com. The 5 funnel
  pages got 65 (boyfriend 22, pick-me 21, girlfriend 12, avoidant 9,
  mama's boy 1). The homepage got 0. Average positions 7.9 to 12.8.
  Mama's boy: 94 impressions, 1 click.
- GA4, 30 days (consent only): landing sessions girlfriend 14, boyfriend
  12, homepage 11, pick-me 9, mama's boy 5, avoidant 4.
- Countries, Search Console clicks: US 46, UK 12, Italy 11, Canada 8,
  India 8, Germany 6, Australia 5, rest of the eurozone about 8. GA4: US
  39 sessions, the largest known country.
- The paywall already has a partial preview (one area free, three locked
  with her real bars); the locked rows' blurred text is the same
  placeholder sentence in every row. Nothing of the 7-day plan, the
  product's centrepiece, is shown.
- Stripe: Italian account, EUR default, EUR bank account. Charging USD
  means Stripe converts before payout and charges a conversion fee.
- The 40-second tests' "Next up" suggests the next test in list order,
  not the funnel quiz that fits the result.

**Round 1 verdicts (current pages):** all five VETO on the paywall; on
routing, Levesque, Wiebe and Fogg VETO, Wolf and Laja PASS the homepage
copy but VETO the premise that the homepage is the traffic leak. Full text
in the Dec 8 conversation; summary of the plan below.

**Plan (round 2: all five PASS)**
- Phase 0, measure: `paywall_cta_seen` when the main button is half in
  view. Log the correction above.
- Phase 1, paywall: one CTA per screen; the decision (headline, 4 rows,
  button, price, refund) fits in one phone screen; a real preview of her
  7-day plan (Day 1 in full, Days 2 to 7 by title, from her result's
  playbook, built on the server like the script preview); locked rows say
  how many of her answers land there instead of a blurred placeholder; no
  numeric anchors ("worth", "was", per-day maths) because house rules and
  Laja's anti-hype rule forbid them.
- Phase 2, currency (needs the owner's OK on the fee): US dollars shown and
  charged outside Europe, euros inside, same numbers; the browser sends the
  currency it showed, the server accepts only eur or usd and sets the
  amount, so what she sees is what she pays. Site-wide through one
  formatter so no page mixes currencies.
- Phase 3, routing: homepage first screen leads with the women's funnel
  quizzes (boyfriend, pick-me friend, avoidant, mama's boy), the long tests
  as a second row; "Games" leaves the top nav for the fun band and footer;
  every 40-second test's next step becomes the funnel quiz that matches it.
  The real volume lever is Google position and the mama's boy title.

### Dec 9, 2026: built (phases 0 to 3)

The owner answered "it should be dollar and yes go". Before each part, the
five checked the exact copy (all PASS); after it, each diff was checked
line by line.

**Phase 2, dollars (commit d0ffd75).** Every price on the site and every
Checkout Session is in US dollars for everyone, same numbers (9.99 euros
became $9.99). Not split by region as first planned: a static page cannot
know where she is without showing the wrong price first, and the owner
asked for dollars. `CURRENCY` in `lib/stripe/products.ts`; every line item
is inline, so the old EUR dashboard Price is unused. The terms say USD;
analytics sends USD; `/creators/stats` shows old euro sales in euros. The
report checkout's "private therapy runs $60-120 an hour" line is gone: it
was a euro figure with no source (house rules; Laja, no hype).

**Phase 0 and 1, paywall (commit 7a72154).** New layout, top to bottom:
product and price, the headline, her free area (bar and verdict), one box
listing the other areas with her own count ("🚩 3 of 3"), the button
("Show me my breakdown · $9.99"), then the refund line. Under that: "Inside:
your 7-day plan" (the plan's name, Day 1 in full, Days 2 to 7 by title,
built on the server by `planPreviewFor`), "What's inside", the button
again, "No thanks". The poll's fourth answer is now "🤨 Not sure it's
legit" (`nobuy_trust`). New count: `paywall_cta_seen`.

Self-check, measured on a 390 x 664 phone under the 69 px site header:
- First build: the button sat 686 to 730 px down, below the fold. The
  headlines run to five lines and each locked area was a full box.
- Changes, each with its reason: headline 17 px instead of 20 (same
  words); the locked areas' bars removed, because the count says the same
  thing more precisely (Laja: one signal per item); the three locked boxes
  made one list (Fogg: less scrolling); the refund first under the button
  and "saves as a PDF" dropped, because the checkout step already says how
  it works (Wolf: trust first; Laja: no repeats).
- Result: the whole decision, refund line included, takes 508 to 571 px of
  the 595 available, on all 5 quizzes, for flagged and clean answers.
- Leak check: the page carries Day 1's action and nothing else of the
  plan; a test (tests/funnel/plan-preview.test.ts) fails if a "watch"
  note, a later day's action or the write-up ever ships.

**Phase 3, routing (commit 27068a8).** Homepage tiles: boyfriend, pick-me
friend, avoidant, mama's boy, each with lines taken from its own paywall
list; the 92, 100 and 20-question tests in a "Go deeper" row. Games left
the top nav and joined the footer, which now links the four funnel
quizzes too (internal links, for Google position). After a 40-second
test, "Up next" is the matching funnel quiz (`FUNNEL_NEXT`, 11 pairs, only
real matches). Mama's boy title: "Is He a Mama's Boy? 12 Signs Quiz (Free,
2 Minutes)", from the Search Console queries "signs of mama's boy quiz"
and "am i mothering my boyfriend quiz".

**What to read next (about 2 weeks, or 50 paywall views):**

```sql
SELECT event, sum(n) FROM "FunnelCount"
WHERE day >= '2026-12-09' AND event IN
  ('paywall_view','paywall_cta_seen','checkout_open','purchase',
   'nobuy_price','nobuy_unsure','nobuy_fun','nobuy_trust')
GROUP BY 1 ORDER BY 2 DESC;
```

- `paywall_cta_seen` well below `paywall_view`: people still leave before
  the button; look at the result card above it.
- Seen but no `checkout_open`: the offer itself; read the nobuy answers.
- `nobuy_trust` leads: add the trust signals the owner can stand behind
  (the site's real refund record, who writes the quizzes), never invented ones.

### Dec 9, 2026 (third): the "Complete Growth Playbook" the owner pasted

A 19-part playbook (capture, offers, pricing, checkout, copy, social proof,
emails, homepage, SEO, retention, metrics, a 30-day plan). Each item was
checked against the five and the house rules before any code.

**Evidence**
- Step counter, Dec 4 to 9: 126 visits, 62 starts, 44 finished, 56 result
  views, 22 paywall views, 1 paywall button seen, 1 checkout, 0 sales.
  Dec 8 and 9: 7 and 4 visits. Traffic, not the page, is the limit now.
- Email pop-up (live since Dec 7): 8 shown, 3 sent, 6 "no thanks". It
  showed for 8 of the 11 tests finished since Dec 7. That gap is by
  design, not a leak: it asks once per visit after a "no thanks" and once
  per quiz a day. 5 emails in the list, 2 subscribed.
- Stripe: Apple Pay, Link, Klarna and Amazon Pay are on. Google Pay is
  off and the API cannot switch it on (owner, in the Dashboard).
- The pop-up promises "new quizzes and the odd offer, max 1 a week", so
  any list email must keep to that.

**Already built (no change):** free result first with email asked after
it (soft gate); the result email; the order bump (scripts, never
pre-ticked); the Pass upgrade; the programme offer after results; the
7-day refund on every paid thing; "one payment, no subscription"; the
locked plan preview; the "What stopped you?" poll; named offers; the
manipulation helpline note; halfway copy.

**Verdicts on the new items**

| Item | Levesque | Wolf | Wiebe | Laja | Fogg | Result |
|---|---|---|---|---|---|---|
| Follow-up emails after a funnel quiz | PASS | PASS | PASS | PASS | PASS | Build, 2 emails, max 1 a week, off until the postal address exists |
| "Did this sound right?" one-tap rating | PASS | PASS | PASS | PASS | PASS | Build, count only; show a % only when real numbers exist |
| Merch "Shop" out of the desktop top bar | PASS | PASS | PASS | PASS | PASS | Build (menu, footer and homepage keep it) |
| Homepage tile button "Get my answer" | PASS | PASS | PASS | PASS | PASS | Build |
| 40-second strip off the 5 funnel quizzes and programme pages | PASS | PASS | PASS | PASS | PASS | Build |
| Proof carousel read twice | PASS | PASS | PASS | PASS | PASS | Fix: the loop copy is hidden from screen readers and when motion is off |
| Value stack "Total value $35, today $12" | VETO | VETO | VETO | VETO | PASS | House rule: show what's inside, never "worth $X" |
| "Bonus ends today", countdowns | VETO | VETO | VETO | VETO | VETO | House rule: no invented urgency |
| Live "12,400 women" counter, "As seen on" | VETO | VETO | VETO | VETO | PASS | Not true at today's numbers; house rule |
| New prices (single $9 to $14, programme $27 to $37, Pass $69 to $97) | PASS | PASS | PASS | VETO | PASS | Later: 0 sales, so nothing to compare; revisit at 50 paywall views |
| Hard email gate A/B test | VETO | VETO | PASS | VETO | VETO | Later: 7 visits a day cannot run a test |
| Abandoned-checkout emails | PASS | PASS | PASS | VETO | PASS | Later: 1 checkout in 6 days; needs Stripe's promotions consent box |
| Founder face and story, therapist reviewer | PASS | PASS | PASS | PASS | PASS | Owner only (their face and words; a reviewer costs money) |
| Testimonials | PASS | PASS | PASS | PASS | PASS | Later: ask real buyers; there are none yet |

Reasons, one line each:
- Levesque (follow-ups): the quiz segments people; the follow-up speaks to
  that quiz, not a generic newsletter. Day 3 is the offer, day 10 is the
  next quiz, so the second email gives before it asks again.
- Wolf (rating): asking "did this sound right?" says we care whether it is
  true, and later a real rating is the honest version of a review. Each
  email says why it came and has a one-tap unsubscribe.
- Wiebe: "Get my answer" finishes "I want to..." in her words; the
  rating's three answers are her words, not a scale; subject lines name
  her quiz.
- Laja: one exit fewer in the top bar on every page and no row of 40
  other tests under a paywall; prices and A/B tests wait for data.
- Fogg: one tap to rate, nothing to type; emails land on day 3 and day
  10, inside "max 1 a week"; the rating sits where the feeling is, right
  after the verdict.

**Rules for the follow-up emails:** only funnel quizzes; only people on
the list (consent, not unsubscribed) who haven't bought anything; nothing
until `MAIL_POSTAL_ADDRESS` is set in Vercel (US law, CAN-SPAM); each email
carries the address, a one-tap unsubscribe and the List-Unsubscribe
headers; no result is stored (only the quiz, which the Lead row already
held), so no answers or verdicts are kept; no paid content in the email.

**Built Dec 9 (same day).** Self-check, diff read line by line:
- Rating: first build said "🙅 Not really", which wrapped to two lines on
  a 390 px phone and made the row taller than the others; now "🙅 Nope"
  (Fogg: one glance; Wiebe: her word). Placed after "Your biggest tell",
  before Share, so it adds about 70 px above the paywall. Counted once per
  result per phone; checked in a browser (`rate_yes` sent, not asked
  again after a reload).
- Follow-up emails, read as text: subject "The rest of your result: {quiz}"
  (the first draft, "The rest of your "The Pick-Me Girl Test" result",
  read badly); the P.S. no longer repeats the quiz name; "Your free result
  is still saved" became "should still be on that phone", because private
  mode doesn't keep it (Wolf: no promise we can't keep). A test fails on
  em or en dashes, "worth $", "ends today", a missing postal address,
  unsubscribe link or refund line, or any plan step or write-up text.
- Privacy page: one sentence on the first two list emails and that we note
  the date each went.
- Nothing added out of habit: no new colours, no badge, no extra links.

### Dec 18, 2026: the Hinge product (writer, Prompt Pack, examples, roast)

A new product for a new audience: women setting up Hinge for January.
Details and files: `docs/growth/PROMPTS.md`.

**Evidence**
- Step counter, Dec 4 to 17: 270 visits, 115 starts, 88 result views, 30
  paywall views, 1 checkout. Purchase table: 0 rows, ever.
- Search Console, 28 days: 4,143 impressions, 48 clicks, all on joke
  quizzes; zero impressions for any dating-profile search.
- "Hinge prompts" searches peak Jan 1 to Feb 14; Dating Sunday is Jan 3,
  2027. Hinge's own prompt feedback flags answers as too basic but doesn't
  write them. Hinge shows three prompts, 150 characters each.

**Verdicts (before any code)**

| Expert | Verdict | Idea |
|---|---|---|
| Levesque | PASS | Micro-Commitment Bridge: two one-tap questions first, then the typed ones. The gate comes only after three free answers made from her words. "What stopped you?" is the Pivot Survey. |
| Wolf | PASS | Her feeling: dread of writing about herself, fear of sounding basic. She sees her own answers before any price. Trust: answers stay on her phone, no sign-up, 7-day refund. |
| Wiebe | PASS | Headline in her search words; buttons finish "I want to..."; click trigger "One payment, no subscription · 7-day refund"; every count computed from her pack. |
| Laja | PASS | One main action per screen; no A/B tests at this traffic, the counter instead; no "more matches" promise. Example pages put content first. |
| Fogg | PASS | Motivation peaks in January; ability is the problem, so tap-to-use chips, a short cap, Skip, "about 3 minutes". The roast prompts her when the score is low. |

**Built Dec 18.** Changed from the audit, and why:
- 12 questions, not 8: 10 short typed answers, each skippable, 4 needed.
  More details mean better answers; Skip keeps the effort hers to choose
  (Fogg). Typed answers are capped at 70 characters, not 60, because some
  chips needed it.
- Headline "Hinge prompt answers that actually sound like you": her search
  words plus the fear it answers (Wiebe, Wolf).

**Self-check after the diff, line by line.** Found and fixed:
- "Shuffle for a second version of every answer" was not true: with only 4
  answers, 13 of 37 stay the same. Now "Shuffle to try other wordings"
  (Laja: no claim the page can't back).
- "A fix for every answer" and "a fix for each one": a good answer gets
  praise, not a fix. Now "a fix for every problem it finds".
- "The most played prompt on Hinge" on the two truths page: not something
  we can prove. Removed.
- One template read badly ("Dating me is like watching me at parallel
  parking..."). Rewritten.
- "7-day refund" split over two lines under the button on a 390 px phone;
  kept together (Wiebe: the click trigger reads as one unit).
- Nothing added out of habit: no badge but "New · free" on the homepage
  band, no countdown, no testimonials, no new colours.

Checked in a browser at 390 px: questions, preview, paywall (fails
politely without Stripe keys locally), edit, reload, the paid pack with a
signed test cookie, Shuffle, tone tabs, the roast, a prompt page and the
homepage band. No horizontal scroll.

### Dec 18, 2026 (second): Hinge posts for `/kit`

Three posts (`lib/share/hingeKit.ts`): a red flag or green flag play-along
that leads to the roast, a writer post and a two truths and a lie post,
each with a pin for Pinterest.

| Expert | Verdict | Idea |
|---|---|---|
| Levesque | PASS | One small yes per slide (call it, then swipe); people who find their own prompts weak go to the roast, then the writer. One call to action per post. |
| Wolf | PASS | Speaks to the cringe of writing about yourself; roasts answers, never people; the trust line is true. |
| Wiebe | PASS | Hooks in her search words; verbs as calls to action; the exact short link. |
| Laja | PASS | Red verdicts are the roast's own lines, green answers are the library's own examples; a test fails if either drifts. No "more matches" claim. |
| Fogg | PASS | Timed for the New Year profile refresh; the roast takes about a minute. |

The play-along sits between a bingo card and a friend quiz in the daily
rotation, so two flag posts never run on consecutive days.

### Dec 19, 2026: image font fix (`lib/share/art.tsx`)

Pins, slides and story cards loaded their font over the network from the
address the request came in on. A protected Vercel preview address answers
with a login page, which was then kept as the "font" and broke every image
on that server. Now the fonts are read from disk. Nothing a visitor sees
changes: same pictures, same words, same flow.

| Expert | Verdict | Idea |
|---|---|---|
| Levesque | PASS | No step, question or gate changes. |
| Wolf | PASS | A broken share picture costs trust; this removes the break. |
| Wiebe | PASS | No copy changes. |
| Laja | PASS | Removes a failure point; no layout or hierarchy change. |
| Fogg | PASS | Sharing takes the same effort and now always works. |

Checked by rendering every Hinge slide, both Hinge pins and a story card
locally (14 + 4 + 5 slides): all text fits, no font fetched over the
network.


### Dec 19, 2026 (second): the Private line (3 free checks, 3 kits at $249, 6 essays)

The owner asked for new tests and essays for wealthy buyers, still on
OopsCupid ("if it works we push the website more and more toward that
direction"), all three products, $249 each. Plan and sources:
`docs/growth/PRIVATE-LINE.md`.

**What was audited (first proposal).**
- `/private` hub; three free checks at `/private/<check>`; three paid kits
  at `/private/kits/<kit>`; six essays at `/private/essays/<essay>`.
- A calm look of its own (ivory, ink, a serif for headings; no stickers,
  no emoji), because the pink quiz style reads as a game to this buyer.
- Each check: one question per screen, about 3 minutes, a free result with
  three bands and five areas, then one offer: the matching kit at $249.
- Kits rendered on the server after the cookie check, personalised from the
  check (answers quoted, areas ordered weakest first, contradictions named),
  worksheets saved on the device, a printable one-page summary.

**Evidence.** No visitors yet for this audience. Published research for
each situation (Gottman, Dew, Britt and Huston, Moen, Kim and Hofmeister,
Goldbart and DiFuria, Altman and Taylor, Clark and Mills, Papernow, Brown
and Lin; court rulings and statutes for the prenup material). Public
writing by and for these buyers for their words: forum threads and advice
columns on when to tell a date about your money, marriage after a company
sale, and prenups with adult children.

**Round 1**

| Expert | Verdict | Idea |
|---|---|---|
| Levesque | VETO | Bucketed segmentation is there (three bands per check, each with its own read and its own angle on the offer) and the Micro-Commitment Bridge works (an easy context question first, the personal ones later, the free-text line last and optional). But a $249 offer with no Pivot Survey means every "no" teaches us nothing. |
| Wolf | VETO | Emotional Targeting: for this buyer the first feeling is "is this safe to answer?", not curiosity. The proposal answered privacy only in the FAQ, far from where the worry happens. |
| Wiebe | VETO | The draft headlines were brand-speak ("relationship intelligence for complex lives"). Clear before clever, in their words: "when do you tell a date about your money", "after we sold the company", "the prenup talk". |
| Laja | PASS | New pages, so nothing to A/B test on tiny traffic; the step counter covers every step. One main action per screen. No claim the page can't back up. |
| Fogg | VETO | Ability: $249 from a cold visit is a big step, and the result asked for it with nothing smaller to try first. |

**Changes.**
- Levesque: "Not now" under each offer opens "What stopped you?" (the price,
  not sure it fits, want to talk to my partner first, I don't trust it
  yet). One new counter event, `nobuy_partner`; the rest reuse existing
  ones.
- Wolf: the answers never leave the browser. They are kept in
  localStorage; the paid page receives every possible note from the server
  and the browser picks the ones that match, so nothing about her answers
  is sent anywhere. The line "Your answers never leave this browser. No
  name, no email, no account." sits under the start button and again by
  the price, where the worry happens.
- Wiebe: plain headlines ("After the exit: are you two still on the same
  page?", "How much can a date find out about your money?", "Marrying
  again: are you ready to talk to the lawyers?"); buttons that finish "I
  want to" ("Start the check", "See my result", "Get my kit, $249"); the
  click trigger by the price: "One payment · Instant access · 7-day
  money-back guarantee".
- Fogg: every result ends with a free 10 to 15 minute exercise to do
  tonight, a real piece of the kit, so the first step is small and shows
  the style; the kit page lists everything inside before the price.

**Round 2**

| Expert | Verdict | Idea |
|---|---|---|
| Levesque | PASS | Buckets, bridge, gate after the free result (no email gate: free result, no sign-up), Pivot Survey on every "no". |
| Wolf | PASS | The privacy worry is answered at the start and at the price; copy speaks to the feeling (drift, exposure, dread of the conversation), not to features. |
| Wiebe | PASS | Headlines say what they get in their words; buttons and click trigger as above. |
| Laja | PASS | One main action per screen; sources named under each claim; no invented numbers. |
| Fogg | PASS | About 3 minutes, one tap per question, no sign-up; a tiny free first step before the big one. |

House rules: no reviews, buyer counts, urgency, countdowns or "was" prices;
dollars like the rest of the site; the 7-day refund; "not legal advice"
and "not therapy" said where it matters; research "draws on", no
diagnosis; British spelling, no dashes in copy. PAID-CONTENT: a kit cannot
be written before the buyer arrives: it opens with her own answers quoted,
her areas ordered by her scores (the couples kit builds its weekend
timetable from them), the contradictions between her answers, and her own
words from the check. The free result has none of that.

**Self-check after the diff, line by line.** Found and fixed:
- By the price, "No name, no email, no account" was not true: Stripe takes
  an email for the receipt. The line by the price now reads "Your answers
  never leave this browser. No account needed; Stripe handles the
  payment." The check keeps the first line, where it is true (Laja: no
  claim the page can't back).
- "All of it can be fixed in an evening" (dating result): broker removals
  take weeks. Now "one evening is enough to close the biggest gaps", which
  matches the 30-minute sweep.
- "Most people with money are easier to find than they think": no source.
  Now "often easier".
- The kit FAQ said "the link in your receipt email restores it"; restore
  asks for the email and the receipt number. Corrected.
- Nothing added out of habit: no badges, countdowns, testimonials, buyer
  counts, "was" prices or emoji; one main button per screen, the rest are
  quiet links.

Checked in a browser at 390 px and 1280 px: the hub, a check, its result
with the offer, a locked kit page, an essay, and all three kits with a
signed test cookie (her answers quoted, contradictions, her own words,
worksheets kept across a reload). A stranger, and the owner of a different
kit, get the sales page. No horizontal scroll. No kit text in
`.next/static`.

### Dec 19, 2026 (third): Private products 4 and 5 (Quiet Separation, When You're the Rich One)

Two more checks and kits on the same pattern, from the owner's second brief:
a separation readiness check with **The Quiet Separation Playbook**, and a
wealth gap check with **When You're the Rich One**. Same $249 price, four
essays.

| Expert | Verdict | Why |
|---|---|---|
| Levesque | PASS | Same flow: a context question first (where you are with it; where the gap comes from), three bands, the free result before the offer, no email gate, "What stopped you?" on every no (no partner reason on the solo separation check). |
| Wolf | PASS | The feelings are named in their words ("I need to know where I stand before I say a word"; "the money is starting to sit between us"). The separation buyer's fear is being found out, so discretion is answered where it peaks: a Quick exit button, a private-window note, a neutral name on the Stripe receipt, and a button that clears the answers from the device. |
| Wiebe | PASS | Headlines say what they get ("Thinking about separating: do you know where you stand?", "When you're the one with the money: is it shaping your relationship?"); buttons unchanged ("Start the check", "See my result", "Get my kit, $249"). |
| Laja | PASS | One main action per screen. Every claim has a named source (Buchanan, Maccoby and Dornbusch 1991; Emery and colleagues 2001; Bertrand, Kamenica and Pan 2015; Pahl 1989; Clark and Mills 1979; Dew, Britt and Huston 2012) or a named law (California Family Code s.2040, White v White, the MIAM rule, IRC s.7872, Italian Civil Code art. 782). Helpline numbers checked against the services' own pages. No invented numbers. |
| Fogg | PASS | About 3 minutes, one tap per question. Each result ends with a small private first step for tonight (a 15-minute list; the fair-split numbers). In the separation kit the hardest step, telling the partner, comes after the easy private ones. |

House rules: the safety information is free, on the free result, above the
offer; when answers show fear or control the offer says "speak to an
advocate first" and the kit says it is not a safety plan. Nothing in the
separation kit helps anyone snoop, hide money or move assets: it says the
opposite, with the reasons. Not legal, tax or financial advice, said where
it matters. $249, 7-day refund, no urgency, no reviews.

**Self-check after the diff (Dec 19, third):** every new line read against
the five.

| Expert | Verdict | What the diff does |
|---|---|---|
| Levesque | PASS | Same check, result, offer order. The safety card sits above the result only when the answers show fear or control; it gates nothing, and the offer stays. |
| Wolf | PASS | Quick exit takes the header slot on the four separation pages only; a one-line private-window note on the intro; "Clear my answers from this device" on the result and at the end of the kit; neutral Stripe name. Calm wording throughout, no alarm colours beyond the safety card's border. |
| Wiebe | PASS | Buttons say what happens: "Quick exit", "Clear my answers from this device". The four essay titles answer the searches people type ("Preparing for divorce: a calm checklist before you tell anyone", "How to split bills when one partner earns more: 3 fair ways"). All meta titles under 70 characters. |
| Laja | PASS | No new step in the flow. Every fact has a named source, and the new ones were checked: Carrère and Gottman 1999 (124 newlywed couples, six years), Dew, Britt and Huston 2012 (more than 4,500 couples), Clark and Mills 1979, IRC s.7872's $10,000 threshold. |
| Fogg | PASS | One tap to leave, or Shift three times on a keyboard. One tap plus a confirm to clear (the confirm protects the worksheets from a slip). Helplines are links to the services' own pages, in the same tab. |

Stripped as habit, or as claims we can't stand behind: a floating Quick
exit over the page content (it now sits in the header instead); new tabs
for the helpline links (they would leave the check open behind them);
"That's less common than you might think" on the kit's personal panel
(no evidence); how many years after separation Buchanan's teenagers were
interviewed (not confirmed, so left out); a yearly romance-scam loss figure
in the dating check's tip (not checked against the FTC's report).

### Dec 22, 2026: Private line corrections (kits, checks, essays, hub)

What was audited: every fact, law, helpline, sum and privacy promise in the
five $249 kits, their checks and the ten essays, after the owner asked that
the expensive products are "all correct and up to date".

**The gate was broken this time, and this is the record of it.** The first
round of edits to the kits, checks and essays was made *before* the audit was
written. Nothing had been committed. Work stopped, the audit was written, two
lines from that first round failed it, and they were changed. Next time the
audit comes first, for fact fixes too.

Evidence: 19 days of our own counter show no visits at all to `/private`, so
there is no behaviour to test. These are accuracy fixes, not conversion bets.

| Expert | Verdict | Why |
|---|---|---|
| Levesque | PASS | Questions, order, scores, bands and the place of the offer are unchanged, so the Micro-Commitment Bridge stands. The hub's description and first FAQ now name all five buckets, not three. |
| Wolf | VETO, then PASS | "Nothing stored" was false: answers are kept on the visitor's device. For someone thinking about leaving, being found out is the fear, so a false all-clear is the worst line on the site. Now "Your answers stay on your device, and you can clear them". At $249, "is this out of date?" is the doubt; the "last checked" line answers it beside the offer. |
| Wiebe | VETO, then PASS | "None of these is proof" didn't say of what; now "Neither the photo search nor the call is proof on its own any more." Scripts showed doubled quotation marks; removed. The promise "with worked numbers" is now kept for all three ways to split costs, not one. |
| Laja | VETO, then PASS | A page can't say "sources last checked" until every source has been; every one now has (list in PRIVATE-LINE.md). The money-and-power finding now says what the study says, not more. No A/B test at this traffic. |
| Fogg | PASS, with a condition | Each new line must make a step easier to do. A line that only shows off knowledge gets cut. |

**Self-check after the diff (Dec 22):** every changed line read against the five.

| Expert | Verdict | What the diff does |
|---|---|---|
| Levesque | PASS | No question, option order, score or band changed; the notes still point at the same options. |
| Wolf | PASS | Six helplines where there were three (Wales, Scotland and Northern Ireland had none). "Nothing stored" is gone from all eight places, and a test keeps it out. |
| Wiebe | PASS after one more fix | "That amount is usually capped" didn't say which amount; now "the interest you're treated as charging". |
| Laja | PASS | Newer findings are given beside the old ones (Schwartz and Gonalons-Pons 2016; Brown and Lin 2022), and changes that aren't law yet are called that. |
| Fogg | PASS | New lines are things to do or to avoid: the second-source check, Safety Check on an iPhone, how long a divorce takes at the least, how many months of statements to gather. |

Stripped, or never added: independent advice as a condition for a binding
prenup (one summary only); the name of the bill behind the 30-day DROP rule
(not confirmed); Gottman's success rates (his own figures differ); which states
recognise common law marriage (sources differ).

### Dec 22, 2026 (second): The Owner's Manual, pay buttons and the Private door

Asked for by the owner: get far more visitors to buy, by the end of the month.

Evidence (our counter, Dec 4 to 22): 346 visits, 150 quizzes started, 117
results seen, 32 paywalls seen, 9 pay buttons seen, 1 checkout opened, no real
sale. The two which-type quizzes had nothing to buy. The two "dumb" quizzes had
only an invitation to a 2-player roast, 1.2 to 1.3 screens down. The pay button
was the same yellow as the labels round it (1.17:1 against the card). The five
$249 kits had no link outside the footer and no visits.

What was audited: a $4.99 printable joke manual right after the free verdict on
the four comedy quizzes; pink pay buttons with the price in a small white tag;
one dark card on the homepage that leads to the free Private checks.

| Expert | Verdict | Why |
|---|---|---|
| Levesque | PASS | Bucketed segmentation: 17 results, 17 manuals, the offer named after the bucket she just landed in. The free verdict comes first and stays free. |
| Wolf | PASS | She feels fond and amused at this point, not worried. The offer keeps that: something to hand him and laugh about, in December. No diagnosis, no "fix him". |
| Wiebe | PASS | The button finishes "I want to" ("Make Josh's manual"), with the price in it and the refund under it. Every claim about the contents is counted (eight pages, eight vouchers, ten or twelve answers). |
| Laja | PASS | One field, one button. The pay button is now the only pink thing on the page. Too little traffic for an A/B test, so this is a research-led fix, watched on the counter. |
| Fogg | PASS | Prompt at the peak: straight after the verdict, with one easy thing to do (type a name) that changes the cover at once. Photo and note wait until after paying. |

**Self-check after the diff:** every line read against the five; all PASS.

Stripped as habit, or as claims we can't stand behind: "perfect gift" (hers to
decide), a Christmas deadline, a "most popular" label, a second button under
the preview, an upsell after paying.

### Dec 22, 2026 (third): joke-quiz emails, homepage tiles, privacy lines

**The gate was broken again.** This batch was coded at 17:10 and audited after.
Nothing had been committed. The first version failed four of the five and was
rewritten before it went anywhere.

Evidence: the two joke tiles on the homepage and the day-3 and day-10 emails
still sold a breakdown those quizzes stopped selling on Dec 17. "Your answers
stay on your phone" had four exceptions, one of them new that morning: the
manual's checkout sent the quiz answers to us and to Stripe in the return
address. The others: 2-player links, the Hinge writer and the $4.99 read.

| Expert | First version | Revised | Why |
|---|---|---|---|
| Levesque | PASS | PASS | Each bucket's email offers what its result page sells, and pick-me, which sells nothing alone, offers the challenge. |
| Wolf | VETO | PASS | A broken privacy promise is the fastest way to lose trust. Answers now stay on the phone through checkout, and the three real exceptions are said where they happen. |
| Wiebe | VETO | PASS | "There's something new to do with your answers" stops being true. "Make his manual" opened the quiz, not the manual. Now the line is plain and the button opens what it names. |
| Laja | VETO | PASS | The tile listed a paid thing among free ones with no price. The price is now beside it. |
| Fogg | VETO | PASS | From the email she had to scroll past her old result to find the thing she tapped for. Now it opens on the manual. |

**Self-check after the diff:** every line read against the five; all PASS.
Tests now hold the privacy lines: no answers in the checkout address, no
Analytics on a link that carries answers.

Stripped: "something new", "Find out where your answers clash" (the clash is
partly paid), a second link to the result in the joke emails (the button
already goes there).

### Dec 26, 2026 · Product visibility on quiz results

The Dec 22 snapshot had 117 result views and nine recorded button views.
Tracking began partway through the period. On the live boyfriend quiz at
1363 × 936 the manual button started at y=1640. The automatic email form
covered the result. These are visibility problems. Purchase intent is unknown.

Pre-change review using the five checklists in this file

- **Levesque, bucketed segmentation · PASS.** Keep the free verdict first.
  Use the quiz's own manual, comparison, plan, read or report. Preserve the
  second player's path and only collect email on request.
- **Wolf, Emotional Targeting · PASS.** Show the gift cover on playful results,
  a practical next step on serious ones. Keep safety information first.
- **Wiebe, conversion copywriting · PASS.** Name the product and price by the
  action. Distinguish sending a free challenge from buying a comparison.
- **Laja, ResearchXL · PASS.** Bring the primary action ahead of sharing,
  surveys and long previews. Check small phones and desktop. Distinguish
  real checkout button exposure from browsing the product list.
- **Fogg, B=MAP · PASS.** A compact offer at the verdict, optional naming
  and a product menu usable without finishing a quiz. No forced dismissal
  or additional steps to get the free result.

**Post-change review · all five PASS.** The product follows the quiz and
appears after the free verdict. The gift cover and practical plan give
different results different next steps. Prices use the checkout catalogue.
Sharing, name entry and email stay optional. Private safety messages and
quick exit keep priority. The Products menu reaches all 11 standalone offers.

In a local production build, all 19 outcomes of the five 12-question
quizzes and six shorter quiz examples showed their primary button at
320 × 568, 360 × 640, 390 × 844 and 1363 × 936. For some comedy results
the action is a free invitation. The purchase button belongs to player two.
A separate play-through verified the manual, a returning owner, a second
player, the breakdown preview, a full report shortcut and the menu.
The button counter requires at least half the purchase button on screen.
Compare new results and clicks by quiz from this change onward, since
more kinds of buttons now count. Menu opens and selections are separate.

### Dec 28, 2026 · A solo product on the remaining comedy results

The owner identified the Dec 27 checkout tap as a test. Of 11 recorded
results on Dec 27 and 28 so far, seven recorded a purchase button view.
All four remaining results offered a free challenge to the first player.
Pinterest accounted for five of the seven recorded exposures.

Pre-change review

- **Levesque, segmentation · PASS.** Keep the four working manual offers.
  Match each remaining comedy quiz to a texting situation. Preserve the
  second player's comparison and the whole free result.
- **Wolf, Emotional Targeting · PASS.** A friend making a dig in front of
  a date and a crush texting at midnight need different replies. Let
  the reader choose a tone. Never frame a joke as a diagnosis.
- **Wiebe, conversion copywriting · PASS.** Show an actual line, the count
  of replies and a single payment at the existing comedy price point.
  Keep all prices in the catalogue. Link pins directly to their quizzes.
- **Laja, ResearchXL · PASS.** Check compact widths, the payment handoff,
  and access after purchase. Track the first visible result purchase button
  once per browser session and exclude marked tests from the site's counter.
- **Fogg, B=MAP · PASS.** No second player required. Each text can be
  copied from the reader. Retain the free challenge as a secondary action.

### 28 December 2026 · When the deck is unavailable

- **Levesque · PASS.** Keep the free result and all challenge links. Pick a
  single existing guide by quiz topic on pages without a manual.
- **Wolf · PASS.** Make the guide optional. Keep the friendly tone and the
  safety text. Make no judgement about the player.
- **Wiebe · PASS.** Use the guide's real title, hook and existing price, with
  a preview link. Keep the pin and the page consistent.
- **Laja · PASS.** Measure a visible primary button and test the route
  through Stripe to the matching guide. No offer for missing paid content.
- **Fogg · PASS.** One tap from a result to checkout. Existing owners can go
  directly to their guide.

**Post-change review.** Levesque and Wolf pass. The result appears before
the offer, an incoming challenge keeps its comparison, and the safety
notes stay on screen. Wiebe passes. The introduction, FAQ, result, price
and pin describe the same available product. Laja and Fogg pass. All 22
new solo offers were visible at 320, 360, 390 and 1363 pixels in the
tested runs. Replay and free previews are still available. Simulated
checkout tests covered amount, cancellation, verification, restoring a
purchase and rejecting refunded sessions.

### 28 December 2026 · A feed Pinterest reads by itself (/pins.xml)

No page, price or line of copy changes. The feed hands Pinterest the pins
that already exist (their pictures, titles and descriptions were audited
when they were written), three new ones a day.

- **Levesque, segmentation · PASS.** Every pin still opens its own quiz, so
  she sorts herself by the question she tapped.
- **Wolf, Emotional Targeting · PASS.** The feed leads with the quizzes
  people from Pinterest already stay on, not with what is newest for us.
- **Wiebe, conversion copywriting · PASS.** The pin's title and the page's
  headline ask the same question. Nothing is reworded on the way.
- **Laja, ResearchXL · PASS.** Each pin carries its own utm_content, so the
  numbers show which ones bring visitors who stay.
- **Fogg, B=MAP · PASS.** One tap from the pin to the first question. For
  the owner: connect once instead of uploading a file every two weeks.

**Post-change review.** All five pass. No habit-only additions.

### Dec 30, 2026 · A free check with nothing to buy: "You read people for a living. Why not him?"

The owner chose this on Dec 30 ("Yes, free test first"): a free 3-minute
test for women of about 35 to 45 with their own money, and something to buy
only after about 100 women have finished it. It is the sixth check at
`/private`, the first without a kit.

**Evidence.** The owner's research on these women (Dec 29; digest in the
project's files), checked before use. Her words: "I read people for a
living. Why does it take me four months to read him?", "He's kind and he's
on time. Why am I bored?", and being "too independent". No page answered
any of the three. Counter and Analytics: `/private` had no visit from
Dec 1 to 29, so this page has to work for someone who comes from a story
film on a phone. Every study named on the page was looked up again on
Dec 30 (sources at the end of `docs/growth/PRIVATE-LINE.md`).

**First proposal.** 15 questions, one per screen, in the Private look: who
he is (not scored), then five areas (what he does against what he could
be, time, calm against spark, letting him help, asking straight out).
Three results, areas weakest first, two tips, an exercise for tonight. No
price, no kit, no email.

**Round 1**

| Expert | Verdict | Idea |
|---|---|---|
| Levesque | VETO | Bucketed segmentation: three results are fine, but without a kit all three ended in the same place. And the product comes later, so this is the moment for the Deep Dive Survey: ask what she wants before building it. |
| Wolf | VETO | Emotional Targeting: she arrives a little ashamed that a good judge of people was wrong. The lowest result said "You've stopped using your own eyes", which confirms it. And a woman who is afraid of him must not be told to read him better. |
| Wiebe | VETO | The headline is hers and stays. "Five areas of relational discernment" under it was ours. The button "Share" didn't say with whom or what they get. |
| Laja | VETO | Claims: "studies show" with no numbers. Clutter: tips, exercise, reading list, sharing, survey and next quizzes were six blocks of equal weight. |
| Fogg | VETO | The exercise asked for four weeks of notes at eleven at night. And from a film she has to type the address: `/private/reading-him-check` is too long to type. |

**Changes.**
- Levesque: her weakest area picks the next free quiz (one, not a list).
  One anonymous tap asks "What would help you most from here?": the words
  to ask him, a way to judge a new man in the first month, something short
  to listen to, or nothing more. Counted as `want_words`, `want_month`,
  `want_listen`, `want_enough`. The answers choose the product.
- Wolf: the lowest result is now "With him, you're reading the man he could
  be", followed by the study in which people turned down far fewer
  unsuitable dates in real life than they expected to. The page says it
  isn't her judgement that's missing. A question in the FAQ answers "What
  if I'm scared of him?" with helplines.
- Wiebe: the line under the headline says what she gets in plain words. The
  button says "Send it to a friend".
- Laja: each tip names its study, with the number and, where the study is
  small, that it is small. The reading list is gone (no essay fits yet). The
  order is result, areas, where to start, tonight. Below that, everything
  is quiet.
- Fogg: the exercise is two weeks and three lines, ten minutes. A short
  address for films and captions: `/why-not-him`.

**Round 2**

| Expert | Verdict | Idea |
|---|---|---|
| Levesque | PASS | Micro-Commitment Bridge: the first question is one easy tap about who he is. Buckets by result and by weakest area. The survey comes after the value, never before. |
| Wolf | PASS | Speaks to the feeling (I should have seen it) and lifts it without flattery. The privacy worry is answered under the button. Fear is answered with help, not tips. |
| Wiebe | PASS | Clear, in her own words. Buttons finish "I want to": start the check, see my result, send it to a friend. |
| Laja | PASS | One main action per screen, every claim has its source on the page, nothing for sale and the page says so. Too little traffic for an A/B test: watch start, halfway and finish. |
| Fogg | PASS | One tap per question, three minutes, no sign-up, a first step small enough for tonight, an address short enough to type. |

House rules: no age, no "clock", no "make him chase you", no diagnosis, no
invented customers, British spelling, no dashes. `paywall_view` is not
counted here, because there is no paywall.

**Self-check after the diff, line by line.** Found and fixed:
- The tip for "What he does" asked her to write three things down, and the
  exercise under it asked for the same again. The tip now gives the reason
  and points to the exercise (Fogg: one small step, once).
- Three survey-style blocks at the end were too many: the reading list and a
  second link to all checks are gone (Laja).
- "They answer day and night" is true for the three helplines named. The
  Italian line answers in English on weekdays only, which the separation
  check says; here it is one line in a FAQ, so it names no language.
- A shared link had no picture. It now shows the headline (Wolf: her friend
  decides in one look whether this is for her).
- Nothing added out of habit: no email box, no badge, no counter, no "join
  thousands", no offer.

Taken at 390 px in a local production build: all three results and all five
weakest areas, with and without her own line, each leading to its own next
quiz, no sideways scroll, no error on the page. A saved result comes back
after a reload. The five older checks and their kits are unchanged.

### Dec 22, 2026 (fourth): the $19.99 report cards, checked against the reports

Order broken, and logged as such: on three pieces of work that day the code
came before the audit. This entry was written after the code.

**Found.** Six of the fifteen report pages, and the self-sabotage page in
part, listed things the report didn't hold ("AI explanation per chart", "88%
Match", a "Master File"), and some gave the same alarming headline to every
score. Three tests counted each answer one step too high (attraction
patterns, who you attract, partner's attachment style), the partner test
turned its "secure" questions round twice, and "Never" showed as 20% on the
bad friends and toxic people tests.

| Expert | Verdict | Idea |
|---|---|---|
| Levesque | PASS | The offer follows her result: her band is named on the card, and the list is that report's own. |
| Wolf | PASS | A calm result reads calm. Relief is a feeling too, and a false alarm loses her trust. |
| Wiebe | PASS | Headlines name her result. Every bullet is a thing she can find in the report. |
| Laja | PASS | One card (`OfferCard`), one main button, the refund line beside it. Each claim is tested in `tests/funnel/offers.test.ts`. |
| Fogg | PASS | No new step. The same one tap, with less to doubt. |

### Jan 1, 2027: those cards meet the Dec 26 to 30 layout

Both sides had their own audit; this covers what the merge joined. The
audit was written once the conflicts were resolved and before release.

**Kept from Dec 26:** the price shortcut beside the verdict, sharing below
the offer, the counting of the main button. **Kept from Dec 22:** the honest
card, the corrected scores and headlines.

| Expert | Verdict | Idea |
|---|---|---|
| Levesque | PASS | Verdict first, then what this exact report holds. `/things-he-says` now uses the checked manipulation list; its "14-day plan" is really 7 days. |
| Wolf | PASS | On a serious gaslighting result (level 4 or 5, or three of the gravest signs) the helplines come straight after the verdict, and the price shortcut is hidden, as on the manipulation test. |
| Wiebe | PASS | "Unlock the full report" with its price. No "escape plan", no "10-point breakdown". |
| Laja | PASS | One main button, one shortcut that lands on it. The second Share button on the bad friends result is gone: it did the same as the block beside it. |
| Fogg | PASS | Self-sabotage buyers came back to question 1 of the quiz after paying. They now land on their report, like everyone else. |

**Checked at 390 px on a local production build**, from the first question to
the paid page: gaslighting (calm and serious), toxic people, bad guys, bad
friends, self-sabotage, attraction (calm and mixed), partner's attachment
style and friend group role. Payment itself was simulated.
