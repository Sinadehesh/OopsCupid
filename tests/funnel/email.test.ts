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
    assert.doesNotMatch(plain.html, /Yes, sign me up/, "no confirm button unless she ticked the box");
    assert.match(plain.html, /asked for your result/, "says why she's getting it");
    assert.match(plain.html, /7-day refund/);
    const withList = resultEmail({ quiz, result, slug, confirmUrl: "https://www.oopscupid.com/api/email/confirm?t=abc" });
    assert.match(withList.html, /Yes, sign me up/);
    assert.match(withList.text, /ignore this and you won't hear from us again/);
  }
}
// The email's own words: no en or em dashes (the house rule).
const sample = resultEmail({
  quiz: Object.values(FUNNEL_QUIZZES)[0],
  result: { id: "x", title: "T", label: "L", blurb: "B", summary: "S", teaser: "" },
  slug: "is-he-avoidant",
  confirmUrl: "https://example.com",
});
assert.doesNotMatch(sample.html + sample.text, /[–—]/);
// Our own data is escaped in the HTML.
const tricky = resultEmail({
  quiz: Object.values(FUNNEL_QUIZZES)[0],
  result: { id: "x", title: "<b>bold</b>", label: "L", blurb: "B", summary: "S", teaser: "" },
  slug: "is-he-avoidant",
});
assert.ok(!tricky.html.includes("<b>bold</b>") && tricky.html.includes("&lt;b&gt;bold&lt;/b&gt;"));

console.log("email.test: ok");
