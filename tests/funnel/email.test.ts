import assert from "node:assert/strict";

process.env.ACCESS_TOKEN_SECRET = "test-secret-for-email-tests";
const { signEmailToken, readEmailToken } = await import("../../lib/email/token");
const { resultEmail } = await import("../../lib/email/resultEmail");
const { buildResultMail, cleanTitle, longTest } = await import("../../lib/email/content");
const { FUNNEL_QUIZZES } = await import("../../lib/funnel/registry");
const { TICK_TESTS } = await import("../../lib/quizzes/tickTests");
const { TYPE_QUIZZES } = await import("../../lib/quizzes/typeQuizzes");
const { quizRegistry } = await import("../../lib/quizzes/registry");
const { FUNNEL_EVENTS } = await import("../../lib/funnelCount");

/* ---------------------------------------------------------------- signed links */

const t = signEmailToken("confirm", "someone@example.com");
assert.equal(readEmailToken("confirm", t), "someone@example.com", "a confirm link round-trips");
assert.equal(readEmailToken("unsubscribe", t), null, "a confirm link can't be used to unsubscribe");
const u = signEmailToken("unsubscribe", "someone@example.com");
assert.equal(readEmailToken("unsubscribe", u), "someone@example.com");
const b = signEmailToken("buy", "someone@example.com");
assert.equal(readEmailToken("buy", b), "someone@example.com", "a buy link carries her address");
assert.equal(readEmailToken("unsubscribe", b), null, "a buy link can't unsubscribe anyone");
const forged = `${Buffer.from("victim@example.com").toString("base64url")}.${t.split(".")[1]}`;
assert.equal(readEmailToken("confirm", forged), null, "a signature can't be moved onto another address");
for (const bad of ["", "abc", "abc.def", `${t}x`, null, undefined]) assert.equal(readEmailToken("confirm", bad), null, `rejects ${String(bad)}`);

/* ---------------------------------------------------------------- every email on the site */

let built = 0;
const all: { html: string; text: string; where: string }[] = [];
function render(input: Parameters<typeof buildResultMail>[0], where: string) {
  const mail = buildResultMail(input);
  assert.ok(mail, `${where}: builds`);
  const plain = resultEmail(mail);
  const listed = resultEmail(mail, { unsubscribeUrl: "https://www.oopscupid.com/api/email/unsubscribe?t=abc", buyToken: "TOKEN" });
  all.push({ ...plain, where }, { ...listed, where });
  built++;
  assert.ok(plain.html.includes(`${mail.path}?utm_source=email`), `${where}: links back to the result, tagged as email`);
  assert.match(plain.html, /See your full result/);
  assert.match(plain.html, /just reply/, `${where}: invites a reply (a Primary-tab signal)`);
  assert.doesNotMatch(plain.html, /utm_medium=(logo|footer)/, `${where}: no extra tracked links`);
  assert.match(plain.html, /asked for your result/, `${where}: says why she's getting it`);
  assert.doesNotMatch(plain.html + plain.text, /Unsubscribe|on the list/i, `${where}: not on the list, no list wording`);
  assert.match(listed.html, /new quiz like this about once a week/, `${where}: tells her she's on the list`);
  assert.ok(listed.html.includes("api/email/unsubscribe?t=abc") && listed.text.includes("api/email/unsubscribe?t=abc"), `${where}: one-tap unsubscribe`);
  if (mail.offer) {
    assert.ok(mail.offer.bullets.length >= 1 && mail.offer.bullets.length <= 4, `${where}: 1 to 4 bullets`);
    assert.ok(mail.offer.button.includes(mail.offer.price), `${where}: the button shows the price`);
    assert.ok(plain.html.includes(`/api/email/buy?`), `${where}: the button goes to one-tap checkout`);
    assert.ok(listed.html.includes("&amp;t=TOKEN") && listed.text.includes("&t=TOKEN"), `${where}: the buy link carries her token`);
    assert.match(mail.offer.fine, /refund/, `${where}: the refund is stated`);
  }
  return mail;
}

/** A joke quiz's email offers its Owner's Manual for the exact result she got, or nothing. */
const { isManualSlug, manualModel } = await import("../../lib/manual/catalogue");
function jokeOffer(m: NonNullable<ReturnType<typeof buildResultMail>>, slug: string, result: string) {
  if (!isManualSlug(slug)) return assert.equal(m.offer, undefined, `${slug}: a comedy quiz with no manual sells nothing by email`);
  assert.equal(m.offer?.buyPath, `/api/email/buy?k=manual&q=${slug}&r=${result}`, `${slug}/${result}: the manual for this result`);
  assert.equal(m.offer?.pitch, manualModel(slug, result)!.sub);
  assert.equal(m.offer?.price, "$4.99");
}

// 12-question quizzes: the tactical breakdown, straight to its checkout; a joke quiz never pitches the breakdown.
const { PRICE, money } = await import("../../lib/pricing");
for (const [slug, quiz] of Object.entries(FUNNEL_QUIZZES)) {
  for (const result of quiz.results) {
    const m = render({ quiz: slug, result: result.id }, `${slug}/${result.id}`);
    assert.equal(m.title, result.title);
    if (quiz.bucket === "pure_comedy") {
      jokeOffer(m, slug, result.id);
      continue;
    }
    assert.equal(m.offer?.buyPath, `/api/email/buy?k=funnel&q=${slug}`);
    assert.equal(m.offer?.price, money(PRICE.tactical).replace(/^\$(\d+)$/, "$$$1.00"));
    assert.ok(m.offer?.button.startsWith("Get "), m.offer?.button);
  }
  assert.equal(buildResultMail({ quiz: slug, result: "nope" }), null, `${slug}: unknown result refused`);
}

// 40-second checklists: verdict by count, report offer once anything is ticked.
const funnelSlugs = new Set(Object.keys(FUNNEL_QUIZZES));
for (const test of TICK_TESTS.filter((x) => !funnelSlugs.has(x.slug))) {
  for (let count = 0; count <= test.items.length; count++) {
    const m = render({ kind: "tick", quiz: test.slug, count }, `${test.slug}#${count}`);
    if (count === 0 || test.bucket !== "clinical_diagnostic") assert.equal(m.offer, undefined, `${test.slug}: nothing ticked (or not a clinical test), no report sold`);
    else assert.equal(m.offer?.buyPath, `/api/email/buy?k=report&q=${test.full.href.replace(/^\//, "")}`, `${test.slug}: report of its full test`);
    assert.ok(Object.values(test.verdicts).includes(m.blurb!), `${test.slug}: the verdict is the page's own`);
  }
  assert.equal(buildResultMail({ kind: "tick", quiz: test.slug, count: test.items.length + 1 }), null);
  assert.equal(buildResultMail({ kind: "tick", quiz: test.slug, count: 1.5 }), null);
  assert.equal(buildResultMail({ kind: "tick", quiz: test.slug, count: "3" }), null);
}
for (const slug of funnelSlugs) assert.equal(buildResultMail({ kind: "tick", quiz: slug, count: 2 }), null, "a funnel page isn't a checklist any more");

// Which-type quizzes: the type's own words, report of the long test it leads to.
for (const quiz of TYPE_QUIZZES) {
  for (const key of Object.keys(quiz.types)) {
    const m = render({ kind: "type", quiz: quiz.slug, result: key }, `${quiz.slug}/${key}`);
    assert.equal(m.points?.length, 3);
    if (quiz.bucket === "pure_comedy") jokeOffer(m, quiz.slug, key);
    else if (quiz.bucket !== "clinical_diagnostic") assert.equal(m.offer, undefined, `${quiz.slug}: a relatable type quiz sells no report`);
    else assert.equal(m.offer?.buyPath, `/api/email/buy?k=report&q=${quiz.own.href.replace(/^\//, "")}`);
  }
  assert.equal(buildResultMail({ kind: "type", quiz: quiz.slug, result: "constructor" }), null, "no prototype keys");
}

// Long tests: a short plain result name, or the test's own title.
const longs = quizRegistry.filter((q) => q.isQuiz && !funnelSlugs.has(q.slug.replace(/^\//, "")));
assert.ok(longs.length >= 15, `${longs.length} long tests`);
for (const q of longs) {
  assert.ok(longTest(q.slug) && longTest(q.slug.replace(/^\//, "")), `${q.slug} is a long test`);
  const m = render({ kind: "test", quiz: q.slug, title: "The Safe-But-Bored Seeker" }, q.slug);
  assert.equal(m.title, "The Safe-But-Bored Seeker");
  assert.equal(m.offer?.buyPath, `/api/email/buy?k=report&q=${q.slug.replace(/^\//, "")}`);
  const fallback = render({ kind: "test", quiz: q.slug, title: "Win a prize at http://evil.example" }, `${q.slug} (bad title)`);
  assert.equal(fallback.title, q.title, "a title with a link is dropped");
}
for (const slug of funnelSlugs) assert.equal(buildResultMail({ kind: "test", quiz: slug, title: "x y" }), null);
assert.equal(buildResultMail({ kind: "test", quiz: "/not-a-test", title: "Hi" }), null);
assert.equal(buildResultMail({ kind: "nope", quiz: "is-he-cheating" }), null);

// What a long test's name may be.
for (const ok of ["Avoidant-Dismissive", "The False Alarm", "Level 3: Reality Check", "You're “The Fixer”"]) assert.equal(cleanTitle(ok), ok);
for (const bad of ["http://x.co", "go to www.site", "mail me@x.com", "<b>hi</b>", "see oopscupid.com", "a".repeat(61), "", 5, null, "a/b"])
  assert.equal(cleanTitle(bad), null, `refuses ${String(bad).slice(0, 20)}`);

// House rules across every email: no en or em dashes; our own data escaped in HTML.
for (const e of all) assert.doesNotMatch(e.html + e.text, /[–—]/, `${e.where}: no en or em dashes`);
const tricky = buildResultMail({ kind: "test", quiz: "is-he-cheating", title: "Tom & Jerry" })!;
assert.ok(resultEmail(tricky).html.includes("Tom &amp; Jerry"));

// The pop-up's events are counted (lib/funnelCount.ts), so the submit rate can be read.
for (const e of ["email_prompt", "email_skip", "email_submit"]) assert.ok((FUNNEL_EVENTS as readonly string[]).includes(e), e);

console.log(`email.test: ok (${built} emails)`);
