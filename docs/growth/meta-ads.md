# Meta ads: funnels, tracking, copy and a first test

Written Dec 2026, after the funnel quizzes, the First Date Field Kit and the
$19 single programmes went live. Prices are the ones in
`lib/stripe/products.ts`; check there before quoting any.

## 1. What to advertise, and what each buyer can be worth

Meta only pays off if the average buyer is worth more than a purchase costs.
A single small sale will not cover it; the ladder behind it has to. (The
breakdown has been $6.99 since Dec 17, 2026.) These funnels have a ladder, in this order of priority:

| # | Landing page | First purchase | Add-on / second option | Next offer on the result | Step up |
|---|---|---|---|---|---|
| 1 | `/is-he-avoidant` | Breakdown $6.99 | Script pack $3.99 ($10.98 together) | "Hold Steady, Don't Chase" $19 | Pattern Pass $49 |
| 2 | `/is-he-cheating` | Full report $19.99 | Report + "Off Duty" programme $29.99 | the programme alone $19 | Pass upgrade $19 to $30 |
| 3 | `/attachment-style-quiz` | Full report $19.99 | Report + the programme for her style $29.99 | the programme alone $19 | Pass upgrade $19 to $30 |
| 4 | `/is-he-manipulative` | Full report $19.99 | Report + "Back to Your Own Mind" $29.99 | the programme alone $19 | Pass upgrade $19 to $30 |
| 5 | `/attraction-patterns` | Full report $19.99 | First Date Field Kit $7 ($26.99 together) | "Not My Type Anymore" $19 | Pass upgrade $19 to $30 |
| – | `/is-my-friend-a-pick-me`, `/is-my-boyfriend-stupid` | Joke quizzes: the 2-player Compare & Roast $2.99 | The Owner's Manual $4.99 (boyfriend), the Reply Deck $2.99 (when switched on) | – | – |

The Pass upgrade is priced by what the buyer already owns
(`passUpgradeAmount`): $30 after a programme, $29 after a report, $19 after
both, so no route to the Pass costs more than the $49 Pass.

Start with 1 (cheapest test, strongest hook) and 2 (highest order value).

The boyfriend quiz is the most shareable but has no
programme behind it yet, so it is better as cheap reach and for building a
retargeting audience than as a first sales test.

**Break-even.** Break-even cost per purchase ≈ average order value minus
Stripe fees and VAT. You do not know the average order value yet; the first
test is how you find out. Don't scale anything until a funnel has at least
20 purchases and its cost per purchase is below its average order value.

## 2. Tracking (one-time setup, about 30 minutes)

The site already pushes these events into Google Tag Manager's data layer
(`lib/track.ts`): `quiz_start`, `quiz_halfway`, `quiz_complete`,
`result_view`, `paywall_view`, `checkout_click` and `purchase` (with
`value` and `currency`, fired once on `/unlocked` after Stripe confirms the
payment).

1. **Meta Events Manager** → Connect data sources → Web → create a Pixel.
   Copy the Pixel ID.
2. **Business settings → Brand safety → Domains**: add and verify
   `oopscupid.com` (the DNS TXT record is the simplest).
3. **Google Tag Manager** (container GTM-56PTMMXV): add the community
   template "Facebook Pixel" (by facebookarchive), with your Pixel ID.
   - Tag: PageView on All Pages.
   - Tag: `ViewContent` on Custom Event `quiz_start`.
   - Tag: `Lead` on Custom Event `quiz_complete`.
   - Tag: `InitiateCheckout` on Custom Event `checkout_click`.
   - Tag: `Purchase` on Custom Event `purchase`, with Data Layer Variables
     `value` and `currency` mapped to the tag's value and currency.
4. Publish the container. Then test with Meta's Test Events tool: take a
   quiz and open checkout.

The site only loads GTM after a visitor accepts analytics cookies in the EU
(consent banner in `app/layout.tsx`), so the Pixel follows the same consent.
Keep it that way: firing a Pixel before consent in the EU is not allowed.

## 3. Rules the ads must follow

- **Meta's personal-attributes policy**: an ad may not say or imply that
  it knows the viewer's mental health, relationship psychology or other
  personal traits. Don't write "Are you anxiously attached?" or "Your
  avoidant partner…". Write about the situation or about him: "He goes quiet
  after the best nights. Here's what that pattern usually means."
- **No health or therapy claims**: no "heal", "cure", "therapy", "diagnose".
  The quizzes are for fun and self-reflection; the programmes "draw on" CBT
  and attachment research.
- **No fake urgency, discounts or reviews** in the ads either: no
  countdowns, "was $49", "10,000 women", or testimonials you don't have.
- **The landing page must match the ad.** The Nov 25 "his receipt" video ad
  shows the old tap game for "Is my boyfriend dumb?"; that page is now the
  12-question quiz. Re-cut it, or don't run it to that URL.

## 4. Ad copy

Use these as starting points; test hooks first, then images. Every link
carries UTM tags so GA4 can split results by ad:
`?utm_source=meta&utm_medium=paid_social&utm_campaign=<funnel>&utm_content=<ad>`

### Funnel 1: "Is he avoidant or not interested?" (`/is-he-avoidant`)

**A · The quiet after the good night**
- Primary text: You had the best night. Then nothing for four days. Then "hey stranger 👀". This free 3-minute quiz looks at 12 real moments and tells you whether he pulls back after closeness or never really leaned in.
- Headline: Avoidant, or just not interested?
- Description: Free result. No sign-up.
- CTA: Learn more

**B · The labels speech**
- Primary text: "I don't want to ruin it with labels." Heard that one? Take the free quiz: 12 moments, from the 11 PM "wyd" to the last-minute cancel. Find out which pattern you're dealing with, and what to do this week.
- Headline: The "I don't want labels" quiz
- CTA: Learn more

**C · Stop decoding**
- Primary text: Stop screenshotting his texts to the group chat. 12 questions, 3 minutes, a straight answer: is it fear of closeness, or low effort?
- Headline: Is he avoidant? Find out in 3 minutes

**D · Curiosity**
- Primary text: There's a difference between a man who pulls away after closeness and one who never showed up. It changes what you should do next. Free quiz.
- Headline: Pulls away, or never leaned in?

### Funnel 2: "Why do I attract the wrong guys?" (`/attraction-patterns`)

**A · The same guy, different name**
- Primary text: New name, same story. If the ones who treat you well feel boring and the ones who don't feel like chemistry, this free test shows the pattern behind who you're drawn to.
- Headline: Why do I keep picking the same guy?

**B · Chemistry**
- Primary text: "But the chemistry was insane." Sometimes chemistry is just familiarity. Take the free attraction test and see your pattern in 5 minutes.
- Headline: Is it chemistry, or a pattern?

**C · First date**
- Primary text: 7 tiny things that tell you more on a first date than his whole profile. Start with the free attraction test.
- Headline: Before your next first date

### Funnel 3: "Is my friend a pick-me?" (`/is-my-friend-a-pick-me`)

**A · The group chat**
- Primary text: Your friend changes the second a guy walks in. Free 2-minute test: 12 moments you've probably already lived. Nothing is sent to her.
- Headline: Is my friend a pick-me?

**B · The good news**
- Primary text: You share good news. She one-ups it. You get approached. She brings up something embarrassing about you. Pattern or bad week? Free test.
- Headline: The Pick-Me Girl Test

## 5. Creative

- **Format:** 9:16 vertical for Reels and Stories, plus 4:5 for Feed.
- **What works for quizzes:** a phone screen recording of answering two
  funny questions and landing on the result card; the share image itself
  (tap "Share my result" on any result to get a 1080x1920 card); plain text
  on a solid colour with the hook as the only line.
- Keep the first second readable with the sound off.
- The video ads in `/kit` are built from real screens; re-cut the boyfriend
  one against the new quiz before using it.

## 6. The first test

- **Campaign:** Sales objective, Advantage+ placements, one campaign per funnel.
- **Optimise for:** `Purchase` once the Pixel has seen about 50 purchases a
  week; before that, optimise for `InitiateCheckout` so Meta has enough
  signal, and judge on purchases anyway.
- **Audience:** women 18–34, US, UK, Canada, Australia and the EU countries
  you want; broad, no interests at first (Meta finds the audience from the
  creative).
- **Budget:** €20 to €30 a day per funnel for 7 days, 3 to 4 ads each
  (different hooks, same image style). About €300 to €400 in total.
- **After 7 days:**
  - Kill any ad with a cost per landing page view above €1 and no checkouts.
  - Keep the hook with the lowest cost per purchase; make 3 new images of it.
  - Look at the GA4 funnel (quiz_start → quiz_complete → paywall_view →
    checkout_click → purchase) to see where people leave, and fix that step
    before adding budget.
- **Scale** a funnel only when its cost per purchase is under its average
  order value for 7 days running; raise the budget by about 20% every few
  days.
