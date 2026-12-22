import assert from "node:assert/strict";
import { existsSync } from "node:fs";

// The follow-up emails after a funnel quiz (lib/email/followUp.ts) and the
// footer's quick-test row, which hides on the pages that sell.
process.env.ACCESS_TOKEN_SECRET = "test-secret-for-follow-up-tests";
const { dueFollowUp, followUpMail, nextQuizOf, FOLLOW_NEXT, FOLLOW_DAYS, MIN_GAP_DAYS, cleanPostal } = await import("../../lib/email/followUp");
const { FUNNEL_SLUGS, isFunnelSlug } = await import("../../lib/funnel/slugs");
const { PAID } = await import("../../lib/funnel/paid");
const { hideQuickTestsOn } = await import("../../components/layout/FooterQuickTests");
const { FUNNEL_EVENTS } = await import("../../lib/funnelCount");
const { bucketOf } = await import("../../lib/monetization");
const { funnelQuiz } = await import("../../lib/funnel/registry");
const { isManualSlug } = await import("../../lib/manual/catalogue");

const DAY = 24 * 60 * 60 * 1000;
const now = new Date("2026-12-20T15:00:00Z");
const ago = (d: number) => new Date(now.getTime() - d * DAY);
const lead = (o: Partial<Parameters<typeof dueFollowUp>[0]> = {}) => ({
  quizType: "is-he-avoidant",
  quizAt: ago(4),
  followQuiz: null,
  followStep: 0,
  followAt: null,
  ...o,
});

/* ---------------------------------------------------------------- timing */

assert.equal(dueFollowUp(lead({ quizAt: ago(2) }), now), null, "nothing before day 3");
assert.equal(dueFollowUp(lead(), now), 1, "email 1 on day 3 or later");
assert.equal(dueFollowUp(lead({ quizAt: ago(20) }), now), null, "email 1 is skipped when it would arrive weeks late");
assert.equal(dueFollowUp(lead({ quizAt: null }), now), null, "no quiz date, nothing (rows from before Dec 9)");
assert.equal(dueFollowUp(lead({ quizType: "am-i-a-pick-me" }), now), null, "only funnel quizzes");
// Email 2: day 10, and never within 7 days of email 1.
const after1 = { followQuiz: "is-he-avoidant", followStep: 1 };
assert.equal(dueFollowUp(lead({ ...after1, quizAt: ago(9), followAt: ago(6) }), now), null);
assert.equal(dueFollowUp(lead({ ...after1, quizAt: ago(11), followAt: ago(6) }), now), null, "max 1 a week");
assert.equal(dueFollowUp(lead({ ...after1, quizAt: ago(11), followAt: ago(7) }), now), 2);
assert.equal(dueFollowUp(lead({ followQuiz: "is-he-avoidant", followStep: 2, quizAt: ago(12), followAt: ago(8) }), now), null, "two at most");
// A new funnel quiz starts the two over, still at most one a week.
assert.equal(dueFollowUp(lead({ quizType: "is-he-a-mamas-boy", followQuiz: "is-he-avoidant", followStep: 2, quizAt: ago(4), followAt: ago(8) }), now), 1);
assert.equal(dueFollowUp(lead({ quizType: "is-he-a-mamas-boy", followQuiz: "is-he-avoidant", followStep: 2, quizAt: ago(4), followAt: ago(2) }), now), null);
// The girlfriend quiz has no fitting next quiz: email 1 only.
assert.equal(nextQuizOf("is-my-girlfriend-dumb"), null);
assert.equal(dueFollowUp(lead({ quizType: "is-my-girlfriend-dumb", followQuiz: "is-my-girlfriend-dumb", followStep: 1, quizAt: ago(12), followAt: ago(8) }), now), null);
assert.ok(FOLLOW_DAYS[1] - FOLLOW_DAYS[0] >= MIN_GAP_DAYS, "the schedule itself keeps to max 1 a week");

/* ---------------------------------------------------------------- next quiz pages are real */

for (const [slug, n] of Object.entries(FOLLOW_NEXT)) {
  assert.ok(isFunnelSlug(slug), slug);
  const path = n!.path.slice(1);
  assert.ok(isFunnelSlug(path) || existsSync(`app/${path}/page.tsx`), `${slug} → ${n!.path} is a real page`);
  assert.notEqual(path, slug, "never the same quiz");
  assert.ok(nextQuizOf(slug as (typeof FUNNEL_SLUGS)[number]), slug);
}

/* ---------------------------------------------------------------- the emails */

const opts = { unsubscribeUrl: "https://www.oopscupid.com/api/email/unsubscribe?t=abc", buyToken: "tok", postal: "  Via Roma 1,\n 00100 Roma, Italy " };
assert.equal(cleanPostal(opts.postal), "Via Roma 1, 00100 Roma, Italy");
for (const slug of FUNNEL_SLUGS) {
  for (const step of [1, 2] as const) {
    const mail = followUpMail(step, slug, opts);
    if (step === 2 && !nextQuizOf(slug)) {
      assert.equal(mail, null, `${slug} has no email 2`);
      continue;
    }
    assert.ok(mail, `${slug} email ${step}`);
    for (const [part, body] of [["subject", mail.subject], ["text", mail.text], ["html", mail.html]] as const) {
      assert.ok(!/[–—]/.test(body), `${slug} email ${step} ${part}: no em or en dashes`);
      assert.ok(!/worth \$|was \$|only \d+ left|ends (today|tonight)|limited time/i.test(body), `${slug} email ${step} ${part}: no anchors or invented urgency`);
    }
    for (const body of [mail.text, mail.html]) {
      assert.ok(body.includes("Via Roma 1, 00100 Roma, Italy"), "postal address (CAN-SPAM)");
      assert.ok(body.includes(opts.unsubscribeUrl), "unsubscribe link");
      assert.ok(body.includes("max 1 a week"), "says why it came");
      const links = body.replace(/&amp;/g, "&");
      if (bucketOf(slug) === "pure_comedy") {
        // A joke quiz sells no breakdown: the button opens its manual's page, or her result with the challenge on it.
        const opens = isManualSlug(slug) ? `owners-manual/${slug}` : slug;
        assert.ok(!links.includes("/api/email/buy"), `${slug} email ${step}: no buy link to a breakdown it doesn't sell`);
        assert.ok(!body.includes(funnelQuiz(slug)!.unlock.name) && !/breakdown/i.test(body), `${slug} email ${step}: no breakdown pitch`);
        assert.ok(links.includes(`https://www.oopscupid.com/${opens}?utm_source=email&utm_medium=follow${step}`), `${slug} email ${step}: opens ${opens}`);
        assert.ok(!/something new/i.test(body), `${slug} email ${step}: nothing is called new that isn't`);
      } else {
        assert.ok(links.includes(`/api/email/buy?k=funnel&q=${slug}&t=tok`), "the buy link");
      }
      assert.ok(body.includes("7 days"), "the refund");
    }
    // Nothing from the paid breakdown: no plan steps, watch notes or write-up.
    for (const pb of Object.values(PAID[slug].playbooks)) {
      for (const d of pb.litmus) {
        assert.ok(!mail.text.includes(d.action) && !mail.text.includes(d.watch), `${slug} email ${step} leaks a plan step`);
      }
      assert.ok(!mail.text.includes(pb.closing), `${slug} email ${step} leaks the write-up`);
    }
  }
}
assert.equal(followUpMail(1, "is-he-avoidant", opts)!.subject, "The rest of your result: Avoidant or Not Interested?");
assert.match(followUpMail(2, "is-he-a-mamas-boy", opts)!.subject, /A new quiz for you: /);
assert.equal(followUpMail(1, "is-my-boyfriend-stupid", opts)!.subject, "He didn't come with a manual");
assert.equal(followUpMail(1, "is-my-girlfriend-dumb", opts)!.subject, "She didn't come with a manual");
assert.match(followUpMail(1, "is-my-boyfriend-stupid", opts)!.text, /Make his manual · \$4\.99/);
assert.match(followUpMail(1, "is-my-friend-a-pick-me", opts)!.text, /Send the challenge/);

/* ---------------------------------------------------------------- footer row and rating events */

for (const slug of FUNNEL_SLUGS) {
  assert.ok(hideQuickTestsOn(`/${slug}`), slug);
  assert.ok(hideQuickTestsOn(`/${slug}/`), `${slug}/`);
}
assert.ok(hideQuickTestsOn("/workbook"));
assert.ok(hideQuickTestsOn("/workbook/the-pattern-reset"));
for (const path of ["/", "/quizzes", "/am-i-a-pick-me", "/is-he-cheating", "/workbooks", null]) assert.ok(!hideQuickTestsOn(path), String(path));

for (const e of ["rate_yes", "rate_partly", "rate_no"]) assert.ok((FUNNEL_EVENTS as readonly string[]).includes(e), e);

console.log("follow-up: ok");
