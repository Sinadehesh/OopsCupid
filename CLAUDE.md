# Working on OopsCupid

Read `docs/HANDOFF.md` first, then the docs it points to (including
`docs/growth/SHARE-KIT.md`). Run the checks listed there before every push.

## How to report back to the owner (required, every reply)

The owner must never miss something only they can do. So:

- Put **every** action the owner has to take in **one** section at the
  **end** of the reply, never scattered through the explanation.
- Make it impossible to skim past: a heading like
  **🚨👉 YOUR TO-DO (only you can do these) 👈🚨**, and a ⚠️ or ✅ where it helps.
- Inside it: numbered steps, one action per step, in the order to do them.
  Say exactly where to tap or click and give any text to paste. Add how
  long it takes and, in one short line, why it matters.
- Keep the general explanation above that section, separate from it.
- If there is nothing for the owner to do, the section still appears and
  says **✅ Nothing for you to do right now.**

## The Panel gate (owner's rule, Dec 8, 2026): before ANY funnel change

Landing pages, quiz flows, paywalls, prices, email capture and all site
copy are decided by five experts' published methods: Ryan Levesque (quiz
flow, segmentation, gates), Talia Wolf (emotion, trust), Joanna Wiebe
(headlines, microcopy, buttons), Peep Laja (hierarchy, friction, research)
and BJ Fogg (effort, timing). Before writing or changing any UI component,
route or copy block, output a **Panel Audit**: one section per expert,
PASS or VETO, citing their framework. No code until all five PASS. After
the diff, check it line by line against all five and strip habit-only
additions. Log each audit in `docs/growth/PANEL.md`, which holds the
checklists, who rules each layer, and how house rules still win.

## The owner's standing preferences

- Goal: money, more visitors, more sales. Main market: the USA.
- Lead the way: act rather than ask. Pushing to `main` is pre-approved by
  the owner (Vercel deploys `main`).
- **Content follows the 6 Ps** (owner's rule, Dec 4, 2026): every post, caption, pin and ad states People, Product, Price, Place (exact page), Promotion (hook + one call to action) and Process (how it works, how long). Decks build captions from a `ps` object (`lib/share/sixPs.ts`); `tests/funnel/six-ps.test.ts` checks them. Guide: `docs/growth/SIX-PS.md`.
- **Standing authorisation (Dec 4, 2026):** "you have full authorization to
  run tests and changes and usage of databases, stop asking." Make the
  call (including prices and offers), do it, test it, and report what you
  did. Still never paste secrets, never spend money, and never post
  publicly on the owner's social accounts without their OK.
- Plain, simple language. British spelling. No em or en dashes in site copy.
- Honesty: no invented reviews, statistics, urgency, discounts or claims
  (the full list is in `docs/HANDOFF.md`).
- Content: fun, spicy, curiosity-hook quizzes for women in their 20s and 30s.
- Prefers free tools; ask before anything that costs money.
- Never ask for passwords, and never paste API keys or secrets into chat.
  Keys go straight into Vercel's environment variables, entered by the owner.
