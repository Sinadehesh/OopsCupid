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

**Evidence:** step counter, last 30 days, the 5 funnel pages together: 31
visits, 26 starts, 22 finishes, 21 paywall views, 1 checkout opened, 0
paid. The quiz holds people (85% finish). The leak is paywall to checkout.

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
