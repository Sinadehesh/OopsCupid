# SEO log: what was changed, from which numbers, and when to check

Each entry records the Search Console numbers a change was based on, so the
next check compares like with like. Numbers are the 28 days to the date
given, from the owner's export or Windsor (property `sc-domain:oopscupid.com`).

## Dec 2, 2026: the attachment searches

**Baseline.** The attachment queries are most of the site's impressions and
none of its clicks:

| Query | Page Google showed | Impressions | Position |
|---|---|---|---|
| attachment style test | /partners-attachment-style | 265 | 14.0 |
| attachment style test | /attachment-style-quiz | 164 | 76.6 |
| attachment style quiz | /attachment-style-quiz | 219 | 82.3 |
| attachment style quiz | /partners-attachment-style | 146 | 11.2 |
| attachment styles test | /partners-attachment-style | 45 | 10.8 |
| attachment styles test | /quick-attachment-style-quiz | 31 | 8.0 |
| attachment styles quiz | /attachment-style-quiz | 101 | 83.6 |

Clicks from all of these: 0. The partner test ranks best for the generic
searches since its Nov 25 retitle ("Attachment Style Test for Your
Partner"), but people searching those words want their own style, so
nobody clicks it.

**Changes.**
- `/partners-attachment-style`: title and H1 now say what it is ("What's
  His Attachment Style?"), so it stops competing for the generic words.
- `/attachment-style-quiz`: a server-rendered section explaining the four
  styles (what "what attachment style am i" searchers want first), and a
  link to the 10-question version for people in a hurry.

**Check on or after Dec 23.** Which page Google shows for "attachment style
test" and "attachment style quiz", at what position, and any clicks. If the
partner page drops and nothing replaces it, consider pointing the generic
words at `/quick-attachment-style-quiz` (it already ranks 8 for
"attachment styles test" and matches "free, quick, no email").

## Dec 3, 2026: a page Google shows but nobody clicks

**Baseline (28 days to Nov 30, Windsor).** `/signs/im-always-the-one-texting-first`:
347 impressions, average position 7.5, 1 click (0.3%). At that position
2 to 3% is normal. Almost all its queries are hidden by Google (too few
each), but the page was only about friends, while most people typing
"always the one texting first" are likely thinking about someone they
date.

**Change.** Title "Always the One Texting First? What It Means (Friend or
Him)", a description covering both, and a new section "If it's someone
you're dating". The friendship content is unchanged.

**Check on or after Dec 24.** Clicks and click rate for this page. If the
rate is still under 1%, try a separate page for the dating version.

**Also noted Dec 3.** "oopscupid.com" searches show OkCupid first: Google
reads the domain as a typo of okcupid.com. Only more people searching for
and clicking OopsCupid fixes that (TikTok, the kit). Nothing to change on
the site: canonical, robots, sitemap (132 URLs) and the www redirect are
all correct.

## Other things in the Dec 2 export, not acted on yet

- **Brand searches.** "oopscupid.com" had 186 impressions and the homepage
  averaged position 17.6 for it; Google spreads that query across forty
  pages. Worth watching now that the TikTok slides print the address.
- **Pick-me.** "pick me test", "pick me quiz" and "pick me girl test" land
  on `/is-my-friend-a-pick-me` at positions 9 to 11 (the friend version),
  after the Dec 1 title test ("Pick Me Girl Test: ..."). Leave that test
  running; `/am-i-a-pick-me` is the self-test and is planned as a funnel
  quiz (docs/HANDOFF.md).
- **Small, already on page 1:** "three dating tendencies quiz" (3.6),
  "am i mothering my boyfriend quiz" (2.2), "is my fwb catching feelings
  quiz" (5.2), "post date survey" (1.3). Too few impressions to judge titles.

## Dec 4, 2026: Christmas pages

Seven pages, written for what people search in December (US spelling in
addresses and titles, British in the text), all static, each with FAQ and
breadcrumb structured data, linked from the footer, the homepage, the gift
quiz and each other:

| Page | Written for |
|---|---|
| `/christmas-messages-for-boyfriend` (58 messages) | message to boyfriend for christmas, christmas text for my boyfriend |
| `/christmas-messages-for-girlfriend` | the same, for a girlfriend |
| `/christmas-letter-to-boyfriend` (free letter builder + 5 templates) | christmas letter to my boyfriend |
| `/christmas-letter-to-girlfriend` | christmas letter to my girlfriend |
| `/free-christmas-gifts-for-boyfriend` (20 ideas) | free christmas gifts for my boyfriend |
| `/free-christmas-gifts-for-girlfriend` | the same, for a girlfriend |
| `/free-personalized-christmas-gift` | free christmas gift, free personalized christmas gift |

Pins for all seven: `/kit/pinterest.csv?only=christmas`. Short links for
videos: /xmas, /bf-xmas, /gf-xmas, /bf-letter, /gf-letter, /bf-gifts,
/gf-gifts. Content checks: `tests/funnel/christmas.test.ts`.

Check on or after Dec 14 in Search Console (Performance, filter pages
containing "christmas"): impressions show Google has them, clicks show
they rank. Update the pages next October rather than making new ones, so
they keep what they earned.


## Dec 6: chatbots

- `/llms.txt` now generated from the quiz data (see HANDOFF "Chatbots").
- IndexNow (200 OK, 11 URLs): /llms.txt, /is-he-manipulative,
  /is-he-gaslighting-me, /gift-quiz and the 7 Christmas pages.
- Counter now separates chatbot visits. Check around Dec 20 with the query in
  HANDOFF; zero is the expected starting point.
- Competitor comparison page for attachment tests: not built. Most rival
  quizzes don't state question counts, email walls or prices, and one
  couldn't be reached, so a fair comparison would rest on guesses.
