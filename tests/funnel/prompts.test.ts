import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { PROMPTS, TONES, exampleCount, promptBySlug } from "@/lib/prompts/library";
import { MAX_INPUT, MIN_SLOTS, TEXT_SLOTS, VIBES, WRITER_QUESTIONS, type WriterAnswers } from "@/lib/prompts/questions";
import { ENGINE_SLUGS, HINGE_LIMIT, buildPack, cleanAnswers, previewOf } from "@/lib/prompts/engine";
import { CLICHE_COUNT, roastAnswer, roastProfile, tripsRoast } from "@/lib/prompts/roast";
import { PRICE, priceOf } from "@/lib/pricing";
import { STRIPE_PRODUCTS } from "@/lib/stripe/products";

// The Hinge Prompt Writer, Prompt Pack and Profile Roast (Dec 18, 2026).
// docs/growth/PROMPTS.md explains the product; these checks keep it honest.

const DASH = /[\u2013\u2014]/;
const strip = (s: string) => s.replace(/\s+/g, " ");

// 1. The library: 30 prompts, 3 tones, 3 examples each, every one fits Hinge's box.
assert.equal(PROMPTS.length, 30);
assert.equal(new Set(PROMPTS.map((p) => p.slug)).size, PROMPTS.length, "slugs are unique");
assert.equal(exampleCount(), 270);
for (const p of PROMPTS) {
  assert.ok(/^[a-z0-9-]+$/.test(p.slug), `${p.slug}: url-safe slug`);
  assert.ok(!DASH.test(JSON.stringify(p)), `${p.slug}: no em or en dashes`);
  for (const tone of TONES) {
    assert.equal(p.examples[tone].length, 3, `${p.slug}/${tone}: three examples`);
    for (const ex of p.examples[tone]) {
      assert.ok(ex.length <= HINGE_LIMIT, `${p.slug}/${tone}: "${ex}" is over ${HINGE_LIMIT} characters`);
      // Our own examples must pass our own roast: no clichés, and a good score.
      assert.deepEqual(tripsRoast(ex), [], `${p.slug}/${tone}: "${ex}" trips the roast`);
      const row = roastAnswer(p.prompt, ex);
      assert.ok(row.score >= 7, `${p.slug}/${tone}: "${ex}" only scores ${row.score}`);
    }
  }
}

// 2. The questions: no dashes, chips fit the box she types in.
assert.equal(WRITER_QUESTIONS.length, 12);
assert.equal(TEXT_SLOTS.length, 10);
assert.ok(!DASH.test(JSON.stringify(WRITER_QUESTIONS)), "no dashes in the questions");
assert.ok(!DASH.test(JSON.stringify(VIBES)), "no dashes in the vibes");
for (const q of WRITER_QUESTIONS) {
  if (q.kind !== "text") continue;
  for (const chip of q.chips) assert.ok(chip.length <= MAX_INPUT, `${q.id}: chip "${chip}" is longer than the input allows`);
}
assert.ok(MIN_SLOTS <= TEXT_SLOTS.length);

// 3. Every prompt the writer fills has a library page (otherwise it's silently skipped).
for (const slug of ENGINE_SLUGS) assert.ok(promptBySlug(slug), `engine prompt ${slug} has no library page`);

// 4. The writer, on tidy answers, messy phone answers and the minimum.
const FULL: WriterAnswers["slots"] = {
  sunday: "farmers market, then a nap I don't apologise for",
  food: "the crispy corner of the lasagna",
  hill: "cereal is soup",
  skill: "parallel parking on the first try",
  greenflag: "texts back in full sentences",
  pleasures: "clean sheets and a cold brew",
  fact: "a twin",
  geek: "true crime podcasts",
  goal: "run a half marathon",
  date: "mini golf, loser buys tacos",
};
const MESSY: WriterAnswers["slots"] = {
  sunday: "Pizza on the couch!!",
  food: "TACOS",
  hill: "is a hot dog a sandwich?",
  skill: "I can juggle \u2014 badly",
  greenflag: "When someone is kind to waiters",
  pleasures: "  first sip of coffee   ",
  fact: "I'm scared of geese",
  geek: "Taylor Swift eras for hours",
  goal: "My goal is to learn to surf",
  date: "Bowling, then fries",
};
const MIN: WriterAnswers["slots"] = { sunday: "long walks", food: "dumplings", fact: "allergic to cats", date: "a picnic" };

const HUMOURS = ["dry", "chaotic", "warm", "flirty"] as const;
const LOOKING = ["serious", "open", "fun"] as const;
const BAD = [/undefined|null|NaN/, /\s{2,}/, /\s[,.!?]/, /,,|\.\.|,\./, DASH];

let packs = 0;
for (const [name, slots] of Object.entries({ FULL, MESSY, MIN })) {
  for (const humour of HUMOURS) {
    for (const looking of LOOKING) {
      const answers = cleanAnswers({ humour, looking, slots });
      assert.ok(answers, `${name}: answers accepted`);
      for (const seed of [0, 1, 2, 7]) {
        const pack = buildPack(answers!, seed);
        packs++;
        const texts: string[] = [];
        for (const p of pack.prompts) for (const t of Object.values(p.answers)) texts.push(t!);
        assert.ok(texts.length > 0, `${name}: wrote something`);
        for (const t of [...texts, ...pack.openers]) {
          assert.ok(t.length <= HINGE_LIMIT, `${name}/${humour}: "${t}" is over ${HINGE_LIMIT}`);
          for (const re of BAD) assert.ok(!re.test(t), `${name}/${humour}/${looking}/${seed}: "${t}" matches ${re}`);
          assert.ok(/^[A-Z0-9"']/.test(t), `${name}: "${t}" starts with a capital`);
        }
        for (const b of pack.bios) {
          for (const re of BAD) assert.ok(!re.test(b.text), `${name}: bio "${b.text}" matches ${re}`);
          assert.ok(b.text.length <= 300, `${name}: bio too long`);
        }
        // Counts on the paywall are counted, never typed.
        assert.equal(pack.counts.answers, texts.length);
        assert.equal(pack.counts.prompts, pack.prompts.length);
        assert.equal(pack.counts.openers, pack.openers.length);
        assert.equal(pack.counts.bios, pack.bios.length);
        // Her best three: three different prompts, each one a real answer in the pack.
        assert.equal(pack.best.length, Math.min(3, pack.prompts.length));
        assert.equal(new Set(pack.best.map((b) => b.slug)).size, pack.best.length, `${name}: best three repeat a prompt`);
        for (const b of pack.best) assert.equal(pack.prompts.find((p) => p.slug === b.slug)?.answers[b.tone], b.text);
        // With clean answers, the writer's own words never trip the roast either.
        if (name === "FULL") for (const t of texts) assert.deepEqual(tripsRoast(t), [], `writer template trips the roast: "${t}"`);
      }
    }
  }
}

// The full answers fill every prompt the writer knows.
const full = buildPack(cleanAnswers({ humour: "dry", looking: "serious", slots: FULL })!);
assert.equal(full.prompts.length, ENGINE_SLUGS.length);
assert.ok(full.openers.length >= 8 && full.bios.length === 3);

// 5. Too little to write from: refused. Unknown values: safe defaults.
assert.equal(cleanAnswers(null), null);
assert.equal(cleanAnswers({ slots: { sunday: "naps", food: "tacos", fact: "a twin" } }), null, `under ${MIN_SLOTS} answers is refused`);
assert.equal(cleanAnswers({ slots: { sunday: "a", food: "b", fact: "c", date: "d" } }), null, "one-letter answers don't count");
const odd = cleanAnswers({ humour: "<script>", looking: 42, slots: { ...MIN, nonsense: "x" } })!;
assert.equal(odd.humour, "warm");
assert.equal(odd.looking, "open");
assert.ok(!("nonsense" in odd.slots));
const long = cleanAnswers({ slots: { ...MIN, geek: "x".repeat(500) } })!;
assert.ok(long.slots.geek!.length <= MAX_INPUT, "answers are capped at the input length");

// 6. The free preview holds her three answers and the names of the rest. Nothing else paid.
for (const slots of [FULL, MESSY]) {
  const pack = buildPack(cleanAnswers({ humour: "chaotic", looking: "open", slots })!, 0);
  const preview = previewOf(pack);
  const json = JSON.stringify(preview);
  const bestTexts = new Set(pack.best.map((b) => b.text));
  for (const p of pack.prompts) {
    for (const t of Object.values(p.answers)) if (!bestTexts.has(t!)) assert.ok(!json.includes(t!), `preview leaks a paid answer: "${t}"`);
  }
  for (const o of pack.openers) assert.ok(!json.includes(o), `preview leaks an opener: "${o}"`);
  for (const b of pack.bios) assert.ok(!json.includes(b.text), "preview leaks a bio");
  assert.ok(!("prompts" in preview) && !("openers" in preview) && !("bios" in preview));
  assert.equal(preview.best.length, 3);
  assert.equal(preview.locked.prompts.length, pack.prompts.length - 3, "every other prompt is named, none twice");
  for (const b of preview.best) assert.ok(!preview.locked.prompts.includes(b.prompt), "a free answer isn't listed as locked");
  assert.deepEqual(preview.locked.counts, pack.counts);
}

// 7. The route gives the free preview at seed 0 whatever the browser asks for.
const route = readFileSync("app/api/prompts/route.ts", "utf8");
assert.ok(/ownsPromptPack\(claims\) \? buildPack\(answers, seed\) : previewOf\(buildPack\(answers, 0\)\)/.test(strip(route)), "preview is built at seed 0, the pack only for an owner");

// 8. Price and entitlement.
const product = STRIPE_PRODUCTS["prompt-pack"];
assert.equal(product.amount, PRICE.promptPack);
assert.equal(product.displayPrice, priceOf("promptPack"));
assert.equal(product.grants.promptPack, true);
assert.equal(product.grants.premiumReport, false, "the pack opens nothing else");
assert.equal(product.grants.workbook, false);
assert.ok(PRICE.promptPack >= 499 && PRICE.promptPack <= 999);

process.env.ACCESS_TOKEN_SECRET = "test-secret-for-prompt-tests";
const { mintAccessToken, readAccessToken, ownsPromptPack, canRead, PROMPT_PACK_READ } = await import("@/lib/stripe/access");
const owner = readAccessToken(mintAccessToken("cs_pp", "prompt-pack", null, "hinge-prompts"));
assert.deepEqual(owner?.reads, [PROMPT_PACK_READ], "records the pack and nothing else");
assert.equal(ownsPromptPack(owner), true);
assert.equal(owner?.premiumReport, false);
assert.equal(canRead(owner, "hinge-prompts"), false, "the pack is not a Quick Read");
const other = readAccessToken(mintAccessToken("cs_q", "quick-read", null, "is-he-a-player"));
assert.equal(ownsPromptPack(other), false, "another product doesn't open the pack");
const both = readAccessToken(mintAccessToken("cs_both", "quick-read", owner, "is-he-a-player"));
assert.equal(ownsPromptPack(both), true, "a later purchase keeps the pack");
assert.equal(ownsPromptPack(null), false);

// The checkout sells the pack only from the writer's page.
const checkout = readFileSync("app/api/checkout/route.ts", "utf8");
assert.ok(checkout.includes("product.grants.promptPack") && checkout.includes("hinge-prompts"), "checkout guards the pack to /hinge-prompts");

// 9. The roast: clichés sink a profile, specifics lift it, nothing typed means no result.
const meh = roastProfile([
  { prompt: "Typical Sunday", answer: "Netflix and chill, I'm very laid back" },
  { prompt: "I'm looking for", answer: "Someone who makes me laugh, my partner in crime. No drama!" },
  { prompt: "Two truths and a lie", answer: "Just ask" },
])!;
assert.ok(meh.score <= 4, `a clichéd profile scores low (got ${meh.score})`);
const good = roastProfile([
  { prompt: "Typical Sunday", answer: "Farmers market at 9, a nap I don't apologise for, then lasagna for six people when there are two of us." },
  { prompt: "Two truths and a lie", answer: "I've met Dolly Parton. I can't whistle. I once won a pie eating contest in Ohio." },
  { prompt: "I'm looking for", answer: "Someone who texts back in full sentences and will try the weird thing on the menu with me. Which dish are you ordering?" },
])!;
assert.ok(good.score >= 8, `a specific profile scores high (got ${good.score})`);
assert.equal(roastProfile([]), null);
assert.equal(roastProfile([{ prompt: "Typical Sunday", answer: "   " }]), null);
for (const r of [...meh.rows, ...good.rows]) assert.ok(r.score >= 1 && r.score <= 10 && r.score * 2 === Math.round(r.score * 2));
assert.ok(tripsRoast("I love to travel and I'm a foodie").length >= 2);
assert.ok(CLICHE_COUNT >= 20);

// The roast's default prompts exist (otherwise the select silently falls back).
const roastUi = readFileSync("components/prompts/ProfileRoast.tsx", "utf8");
const defaults = roastUi.match(/const DEFAULTS = \[([^\]]+)\]/)?.[1].match(/"([^"]+)"/g)?.map((s) => s.slice(1, -1)) ?? [];
assert.equal(defaults.length, 3);
for (const d of defaults) assert.ok(PROMPTS.some((p) => p.prompt === d), `roast default "${d}" is a library prompt`);

// 10. The /kit posts show only what the pages show: the roast's own verdicts, the library's own examples.
const { HINGE_FLAG_CARDS, HINGE_KIT, HINGE_PLAY } = await import("@/lib/share/hingeKit");
const examples = PROMPTS.flatMap((p) => TONES.flatMap((t) => p.examples[t]));
const isExample = (s: string) => examples.some((e) => e.toLowerCase() === s.toLowerCase());
const answerOf = (line: string) => line.slice(line.indexOf(": ") + 2);
for (const c of HINGE_FLAG_CARDS) {
  assert.ok(c.why.length > 0, `flag card "${c.text}" has a verdict`);
  if (c.flag === "red") assert.ok(tripsRoast(answerOf(c.text)).includes(c.why), `red card "${c.text}" uses the roast's own line`);
  else {
    assert.ok(isExample(answerOf(c.text)), `green card "${c.text}" is a library example`);
    assert.deepEqual(tripsRoast(answerOf(c.text)), [], `green card "${c.text}" passes the roast`);
  }
}
assert.equal(HINGE_PLAY.slides.filter((s) => s.kind === "flag").length, HINGE_FLAG_CARDS.length);
const [writerPost, truthsPost] = HINGE_KIT;
for (const line of writerPost.pinLines) assert.ok(isExample(answerOf(line)), `writer pin line "${line}" is a library example`);
for (const line of truthsPost.pinLines) assert.ok(isExample(line), `two truths pin line "${line}" is a library example`);
for (const s of truthsPost.slides) if (s.kind === "list") for (const line of s.lines) assert.ok(isExample(line), `two truths slide line "${line}" is a library example`);
assert.ok(!DASH.test(JSON.stringify([HINGE_KIT, HINGE_PLAY])), "no dashes in the kit posts");

console.log(`prompts: ${PROMPTS.length} prompts, ${exampleCount()} examples, ${packs} packs written, roast and kit posts consistent`);
