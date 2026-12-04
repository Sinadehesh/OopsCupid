# The 6 Ps: the rule for every piece of content

Owner's rule (Dec 4, 2026). Every reel, slideshow caption, pin, ad and
landing-page intro says all six. A stranger who sees one post should know
who it's for, what it is, what it costs, where to get it, what to do now
and how long it takes. Each P left out loses the people it didn't answer.

| P | What to say | Example (Is he avoidant?) |
|---|---|---|
| **People** | Who it's for, said to her | "If he's warm one day and gone the next" |
| **Product** | What she gets, as an action | "Take the \"Is he avoidant?\" test" |
| **Price** | Always stated, honestly | "Free, result on screen, no sign-up" |
| **Place** | The exact page, never just the domain | "oopscupid.com/avoidant" |
| **Promotion** | A hook for the first line, then one call to action | "I beg you, check this before you text him again 🥶" / "comment your number 👇" |
| **Process** | How it works and how long | "12 everyday moments, about 3 minutes" |

## How it's enforced

- Every deck in `lib/share/` carries a `ps` object (`lib/share/sixPs.ts`),
  and its caption is built from it with `caption(ps, tags)`:

  ```
  Hook (Promotion)

  People: call to action (Promotion)

  Product: place

  Process. Price.

  #tags
  ```

- Pins use `blurb(ps)` after the page's own description.
- `tests/funnel/six-ps.test.ts` fails if any post misses a P, if its link
  isn't a real page or short link, if the hook isn't the first line, or if
  the copy has an en or em dash. Run `npm run test:funnel`.

## When writing by hand (ads, bios, a one-off post)

Write the six as a checklist first, then the copy. Keep the house rules:
British spelling, no en or em dashes, nothing invented (no fake reviews,
numbers, urgency or "was" prices). "Free" means the result is free; never
imply the paid report is free.

Short links that exist: /avoidant, /attachment, /cheating, /manipulative,
/bf, /bestie, /gift, /flags (see `next.config.mjs`).
