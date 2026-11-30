# Quiz plan, ordered by clicks

## Traffic is the main constraint
The GSC export you shared shows **19 clicks from 127 impressions** across the 10 queries. Paywall work can only multiply that small base. At a strong 5% purchase rate on result views, 19 visits is about 1 sale (that is my arithmetic, not a forecast). The order of work follows from that:
1. Fix bugs that give women the wrong verdict.
2. Build pages for clicked queries that have no page.
3. Add a share loop that brings in free visits.
4. Remove checkout friction.
5. Polish copy.

**Don't A/B test yet.** Detecting a lift from 3.0% to 4.5% needs about 2,500 result-page viewers per variant. CTRs measured on 2–7 impressions are noise, so treat "43% CTR" and "50% CTR" as hints only.

## Check these before building anything
- **Missing pages.** The quiz-engine repo has only three quizzes: boyfriend-dumb, pick-me and avoidant. Therapist-friend is linked from pick-me.ts line 239 and mama's-boy from boyfriend-dumb.ts line 234, but neither quiz is defined in the repo. Philophobia isn't there either. Open each live URL. If one returns 404, your top page is sending its related-link clicks to a dead end, and that page becomes a new build rather than a rewrite.
- **Payments.** QuizEngine.tsx shows "Payments aren't connected yet" whenever `onCheckout` isn't passed. Confirm that the live site actually takes money.
- **Landing pages.** Re-export GSC with the Page dimension so you know which URL got the girlfriend and self-test pick-me clicks.

## Bugs that give wrong verdicts (fix first)
- **Avoidant scoring is wrong.** Points are summed, so 4 avoidant answers + 8 secure answers returns "Breadcrumber", and 3 avoidant + 9 secure returns "Actually Interested". Do **not** fix this by switching to `dominant`. The results have no `key`, so every taker would get results[0]. Rebuild it as two axes (closeness response × effort) with unit tests.
- **Boyfriend ties get the harshest verdict.** Answer shuffling already works (QuizEngine lines 39 and 206). The problem is that any tie, including 4-4-4, goes to "Certified Weaponized Incompetence". Send ties to a new mixed result.
- **Avoidant Q12 is a jealousy test.** It contradicts your own script-pack rule ("No jealousy bait"). Replace it.

---

## 1. "is my boyfriend dumb quiz" (6 clicks / 42 impressions)
**What searchers want.** Three groups:
- **The affectionate roast** (largest). She wants a funny verdict to screenshot. BuzzFeed's Dec 2025 dumb-partner roundup was verified; the claim that it is a recurring series was not.
- **The vent** (the buyer). He "can't" do chores. She wants to know whether he can't or won't, and what to say.
- **A small quiet worry**: "is he too dumb for me?"

Autocomplete also shows "is my boyfriend stupid quiz", "weaponized incompetence test" and "golden retriever boyfriend quiz". Autocomplete shows how people phrase things, not how many search.

**Who ranks and what they do.** I can't confirm rankings, because no Google results page loaded during research.
- Marriage.com: "Is My Husband An Idiot" (2,658 attempts), "Boyfriend Immature" (2,134) and "Lazy Husband" (1,447). All are earnest and put a contact form at item 5. https://www.marriage.com/quizzes/is-my-husband-an-idiot-quiz
- GoToQuiz "Keeper": intelligence is a single self-rating question.
- Marriage Helper: a general marriage-tone quiz that upsells a $97 course. https://marriagehelper.com/weaponized-incompetence-in-marriage-how-to-deal-with-it/
- The Medium, Quibblo and Playbuzz pages would not load.

None of them gives a scored, funny, personal can't-vs-won't verdict.

**What sells, and at what price.**
- Fair Play Deck: $25 list. https://www.penguinrandomhouse.com/books/647409/the-fair-play-deck-by-eve-rodsky/
- Fair Play book: $20 paperback at PRH.
- Balance Together sells "Keep my brief" for a mental-load result at €10 excl. tax. https://www.balancetogether.app/playground
- Etsy honey-do lists and mental-load printables at about $2–$4 come from search snippets only (unverified; pages returned 403).

**What we'll do.**
- Fix the tie bug and add a mixed fourth result, "Sweet But Selective".
- Rewrite 3 weak questions using the exact lines women quote ("If you don't like how I do it, do it yourself").
- Show an honest "X of 12 answers were 'won't'" score, not a fake 0–100 index.
- Add one "receipt" line from her answers to the free result.
- Position the $1.99 unlock as "His Can't-or-Won't Scorecard" plus a 7-day "hand back 3 jobs and watch" week.
- Rebuild the $2.99 bump around his exact lines.
- Add FAQ sections for "weaponized incompetence test", "golden retriever boyfriend" and "mental load".
- Add a story share image.
- Link to the new girlfriend edition.
- Keep the "Functioning Adult/Keeper" result as a happy, shareable result. Don't invent a problem to sell to her.
- Keep the University of Bath statistic out of sales copy. It covers 3,000 US parents, not boyfriends. If used at all, cite it inside paid content with "parents" and a link.

## 2. "is my girlfriend dumb quiz" (3 / 7, no page)
**What searchers want.** Teasing ("is my girlfriend a silly goose") from boyfriends teasing back, women testing it on themselves, and same-sex couples.

**Who ranks.** No dedicated quiz was found. Only "crazy girlfriend" quizzes showed up, such as Marriage.com's with 1,874 attempts, updated Nov 2026. Ranking is unverified.

**What we'll do.** Clone the boyfriend engine with mirrored behaviours, not stereotypes. "Strategic Damsel" is rejected. Use the same paywall and bump, and link both editions to each other. The compare feature waits.

## 3. Pick me (3 clicks / 22 impressions across 3 queries)
**What searchers want.**
- **Friend grievance** (the buyer). "Is it in my head, and what do I do?"
- **Self-test fun.** Mostly sharing, with low buying intent.

**Who ranks and what they do.**
- Marriage.com's self-test (16,426 attempts) asks in-character catchphrase questions ("Girls can't take jokes lol"). https://www.marriage.com/quizzes/am-i-a-pick-me-girl-quiz
- ProProfs: 4,461 attempts.
- Freudly: 1,191 completions. Its 4.9/717 rating exists only in structured data.
- GoToQuiz is the only friend version, and it gives a binary "Yes!/Nope". https://www.gotoquiz.com/are_you_friends_with_a_pick_me_girl_boy

Nobody sells a paid answer, and nobody has an image share card.

**What sells.**
- Behind Frenemy Lines: $20.46 paperback / $0.99 Kindle, 31 ratings.
- Letting Go Of Friends: $11.97, 135 ratings.
- Gumroad "250 Ways to Decenter Men": $5 with 0 ratings.
- The pick-me journal figures are unverifiable.

Friend-conflict scripts are the better product than "pick-me recovery".

**What we'll do.**
- Add "Pick Me Girl Test" to the title tag as a cheap test.
- Replace the burger-order and "girly stuff" questions with put-down questions.
- Make one dimension verdict free.
- Reword the paywall so it never claims to know the friend's intent.
- Make the share card about the sharer only.
- Write the new scripts before the bump copy promises them.
- Build the self-test as a light variant after the girlfriend page.
- Skip the purity test and the boy version.

## 4. "am i the therapist friend quiz" (2 / 16)
**What searchers want.** A self-test with an identity label to screenshot, plus permission to be tired of it. The buyer wants to know "how do I stop being drained without losing friends?"

**Who ranks.** Ranking is unverified.
- BuzzFeed's 8-type best-friend quiz treats therapist friend as 1 type of 8.
- LifeShouts never delivers a result.
- Simply Oloni gives one paragraph and asks for an IG story screenshot.
- Friendship Explained is paywalled.

**What sells.**
- Dan Munro's 25 Boundary Scripts: $27, one SAFE and one BOLD reply per situation, which is our two-tier format. https://theinspirationallifestyle.com/the-25-boundary-scripts-for-people-pleasers/
- Gumroad Say No With Grace: $47. No sales data is visible for this or the Munro pack.
- Set Boundaries Deck: $25.
- Set Boundaries, Find Peace: $14.24 with 4.8 stars from 11,800 reviews (via a third-party price tracker).
- Etsy "unpaid therapist" mug review counts are unverified.

**What we'll do.**
- Confirm the live page exists, then build therapist-friend.ts with 12 scenarios and 3 results.
- Sell a 4-score report plus a 7-day "noticing who shows up" week. It must not claim to identify friends.
- Bump: "The Not Tonight Texts".
- Add crisis lines for the US (988), UK/IE (Samaritans 116 123) and findahelpline.com.
- Retitle one element at a time and watch CTR.

## 5. "is he avoidant or not interested quiz" (2 / 14) and "situationship quiz" (1 / 3, no page)
**What searchers want.** A real decision: wait or walk. Every explainer uses the same test of timing: does he pull back *after* closeness and come back, or did he never lean in? There is also a backlash against overusing the word "avoidant".

**Who ranks.**
- Mindspa has the exact-match title but runs 22 pages / 7 minutes. https://test.mindspa.me/r/avoidant-test
- Marriage.com "shy or not interested": 5,221 attempts.
- ProProfs "losing interest": 37,339.
- AllTheTests: 35,627.
- Situationship quizzes: ProProfs (29,955), Psychology.com (16 Likert items), Lovon, Love Pull and Ellomind. They are dry, they don't share, and they upsell therapy or apps.

**What sells.**
- personality-quizzes.com: $14 report.
- Personal Development School: $67/month subscription, which we should not copy.
- TikTok Shop oracle deck: $30.34 with 30 sold.
- Etsy script guides ($7.49–$18) and the Gumroad $27 guide are unverified.

**What we'll do.**
- Two-axis scoring with 4 results, including "The Hot-and-Cold Minimalist".
- Replace Q12 and retitle the page to the clicked wording.
- Soften promised outcomes to "see how he responds".
- Build the situationship page *after* the higher-click items. Until it exists, the avoidant related link points to pages that do exist.

## 6. "signs of mama's boy quiz" (1 / 15)
**What searchers want.** A semi-serious question: "does he love his mom, or won't he back me?" No TikTok quiz trend exists; the "Mama's Boy" TikTok trend is a 2023 song edit.

**Who ranks.**
- Marriage.com (2,758 attempts) is top in a current search. https://www.marriage.com/quizzes/are-you-dating-mamas-boy-quiz
- ProProfs (1,919) asks frequency questions.
- Quiz-maker's version returns 410.

Experts say daily contact alone is not a red flag: Rachel Sussman LCSW via SELF/Yahoo, and Adam Wick LPCC.

**What sells.**
- When He's Married to Mom: $18.99 paperback / $7.99 eBook at B&N.
- Boundaries in Marriage: $11.98 at ChristianBook.
- The Toxic In-Laws ebook is on sale at about $3.99 from the publisher.
- Etsy in-law script prices are unverified.

**What we'll do.**
- Confirm the URL returns 200.
- 12 incident-based questions and 4 results, with the "red" label worded neutrally.
- $1.99 "Team Us Breakdown" built on open conversations, not covert tests.
- $2.99 "Him, Not Her" scripts, with the holiday set listed first through January and no deadline language.
- An FAQ to pick up enmeshment searches.
- Drop the "one answer counted more" line. It is false under equal-weight scoring.

## 7. "philophobia test" (1 / 8)
**What searchers want.** A self-test. She heard the word and wants a label ("I'm not too picky, it's a pattern"). In plain language the worry is "I lose interest when someone likes me back".

**Who ranks.** The index I could check shows health publishers (WebMD, Healthline, Cleveland Clinic). That is stronger competition than "the slot is open".
- Drdeenz: 36 Likert items with no interpretation.
- Psyev returns 404.
- Change That's Right Now dates from 2010 and is medicalized.
- AllTheTests has 93,228 takers but filler questions.
- Queendom and Psychtests sell the full report on a fear-of-commitment test for $6.95 and $8.95. https://www.queendom.com/tests/access_page/index.htm?idRegTest=681

**What we'll do.**
- Keep the build cheap.
- 12 adult dating scenarios with 3 bands.
- Paid "Love-Fear Map". The locked preview uses neutral labels so it doesn't give away the reveal, and copy stays band-specific.
- "Ick or red flag?" check with a hard rule: control, threats and disrespect are always dealbreakers.
- A 7-day plan framed as reflection, never as therapy.
- 18+ at checkout.

---

## Funnel and pricing in one paragraph
- Keep the free result fully free.
- Make the paywall a numbered list of what's inside.
- Keep **$1.99 one-time** and the **$2.99 unticked bump**. The evidence for repricing the bump is upsell data, not bump data.
- Remove the intermediate modal and use hosted Stripe Checkout with Apple Pay/Google Pay.
- Add the UK/EU instant-access consent checkbox and show VAT-inclusive prices.
- Email the unlock link, and offer email marketing only behind a separate unticked box.
- Add per-result share URLs and a story image.
- Revisit price only after about 2,500 result views per variant.

## What we are not doing
- No countdown timers.
- No made-up counters, rarity figures or testimonials.
- No pre-ticked bump.
- No strikethrough "values".
- No subscription.
- No email gate.
- No clinical claims.
- No new pages for zero-impression ideas (purity test, boy pick-me, enmeshment test, does-he-like-me).
- No sending a verdict about a named friend or partner.