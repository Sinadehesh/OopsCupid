import assert from "node:assert/strict";

process.env.ACCESS_TOKEN_SECRET = "test-secret-for-email-tests";
const { signEmailToken, readEmailToken } = await import("../../lib/email/token");
const { resultEmail } = await import("../../lib/email/resultEmail");
const { FUNNEL_QUIZZES } = await import("../../lib/funnel/registry");

/* ---------------------------------------------------------------- signed links */

const t = signEmailToken("confirm", "someone@example.com");
assert.equal(readEmailToken("confirm", t), "someone@example.com", "a confirm link round-trips");
assert.equal(readEmailToken("unsubscribe", t), null, "a confirm link can't be used to unsubscribe");
const u = signEmailToken("unsubscribe", "someone@example.com");
assert.equal(readEmailToken("unsubscribe", u), "someone@example.com");
const forged = `${Buffer.from("victim@example.com").toString("base64url")}.${t.split(".")[1]}`;
assert.equal(readEmailToken("confirm", forged), null, "a signature can't be moved onto another address");
for (const bad of ["", "abc", "abc.def", `${t}x`, null, undefined]) assert.equal(readEmailToken("confirm", bad), null, `rejects ${String(bad)}`);

/* ---------------------------------------------------------------- the email */

for (const [slug, quiz] of Object.entries(FUNNEL_QUIZZES)) {
  for (const result of quiz.results) {
    const plain = resultEmail({ quiz, result, slug });
    assert.ok(plain.subject.includes(result.title), `${slug}/${result.id}: subject names the result`);
    assert.ok(plain.text.includes(result.summary), `${slug}/${result.id}: text has the summary`);
    assert.ok(plain.html.includes(`${slug}?utm_source=email`), `${slug}: links back to the quiz, tagged as email`);
    assert.doesNotMatch(plain.html, /Yes, sign me up/, "single opt-in: never a confirm step");
    assert.doesNotMatch(plain.html + plain.text, /Unsubscribe|on the list/i, "not on the list: no list wording");
    assert.match(plain.html, /asked for your result/, "says why she's getting it");
    assert.match(plain.html, /7-day refund/);
    const unsub = "https://www.oopscupid.com/api/email/unsubscribe?t=abc";
    const withList = resultEmail({ quiz, result, slug, unsubscribeUrl: unsub });
    assert.doesNotMatch(withList.html, /Yes, sign me up/, "joining needs no second tap");
    assert.match(withList.html, /on the list too/, "tells her she's on the list");
    assert.ok(withList.html.includes(`href="${unsub}"`) && withList.text.includes(unsub), "one-tap unsubscribe in both versions");
    assert.match(withList.text, /joined our list/);
  }
}
// The email's own words: no en or em dashes (the house rule).
const sample = resultEmail({
  quiz: Object.values(FUNNEL_QUIZZES)[0],
  result: { id: "x", title: "T", label: "L", blurb: "B", summary: "S", teaser: "" },
  slug: "is-he-avoidant",
  unsubscribeUrl: "https://example.com/u",
});
assert.doesNotMatch(sample.html + sample.text, /[–—]/);
// Our own data is escaped in the HTML.
const tricky = resultEmail({
  quiz: Object.values(FUNNEL_QUIZZES)[0],
  result: { id: "x", title: "<b>bold</b>", label: "L", blurb: "B", summary: "S", teaser: "" },
  slug: "is-he-avoidant",
});
assert.ok(!tricky.html.includes("<b>bold</b>") && tricky.html.includes("&lt;b&gt;bold&lt;/b&gt;"));

// The pop-up's events are counted (lib/funnelCount.ts), so the submit rate can be read.
const { FUNNEL_EVENTS } = await import("../../lib/funnelCount");
for (const e of ["email_prompt", "email_skip", "email_submit"]) assert.ok((FUNNEL_EVENTS as readonly string[]).includes(e), e);

console.log("email.test: ok");
