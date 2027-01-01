import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { aiHealth, askJson, candidates, parseAnswer, type Caller, type Candidate } from "@/lib/ai/client";

// The paid reads must arrive: a retired model, an empty account or a broken answer moves on to the next one.
const env = { AI_PROVIDER: "deepseek", AI_API_KEY: "k1", OPENAI_API_KEY: "k2" };
const list = candidates(env);
assert.deepEqual(list.map((c) => `${c.provider}/${c.id}`), ["deepseek/deepseek-flash", "deepseek/deepseek-v4-flash", "openai/gpt-6-luna"]);
assert.ok(list.filter((c) => c.provider === "deepseek").every((c) => c.apiKey === "k1" && JSON.stringify(c.extra).includes("disabled")), "DeepSeek gets its own key, thinking off");
assert.equal(list[2].apiKey, "k2");
assert.equal(list[2].limit, "max_completion_tokens");
assert.equal(candidates({}).length, 0, "no key, nothing to try");
assert.equal(candidates({ OPENAI_API_KEY: "k2" })[0].provider, "openai", "an OpenAI key is never sent to DeepSeek");
assert.equal(candidates({ ...env, AI_MODEL: "x" })[0].id, "x");
assert.equal(candidates({ AI_PROVIDER: "openai", OPENAI_API_KEY: "k2" }).length, 1);

// Retired models never come back into the code.
const walk = (d: string): string[] => readdirSync(d).flatMap((f) => (statSync(join(d, f)).isDirectory() ? walk(join(d, f)) : /\.tsx?$/.test(f) ? [join(d, f)] : []));
for (const c of list) assert.ok(!["deepseek-chat", "deepseek-reasoner", "gpt-4o", "gpt-4o-mini"].includes(c.id));
const calls = walk("app").concat(walk("lib"), walk("components")).filter((f) => /new OpenAI\(/.test(readFileSync(f, "utf8")));
// The first four are unused and locked; everything a buyer can reach goes through lib/ai/client.ts.
assert.deepEqual(calls.sort(), ["app/actions/generateManipulationReport.ts", "app/api/friend-bad-report/route.ts", "app/api/gaslighting-ai-report/route.ts", "app/api/infidelity-ai-report/route.ts", "lib/ai/client.ts"]);
for (const f of calls.filter((f) => f.startsWith("app/api"))) assert.match(readFileSync(f, "utf8"), /premiumReport\) \{\s*return NextResponse\.json\(\{ success: false, error: "locked" \}, \{ status: 403 \}\);/, `${f} is locked`);

const fail = (status: number) => Object.assign(new Error(`HTTP ${status}`), { status });
const script = (answers: Record<string, (string | Error)[]>): { call: Caller; log: string[] } => {
  const log: string[] = [];
  return {
    log,
    call: async (c: Candidate) => {
      log.push(c.id);
      const next = (answers[c.id] ?? []).shift() ?? fail(500);
      if (next instanceof Error) throw next;
      return next;
    },
  };
};
const quiet = console.error;
console.error = () => {};
const ask = { user: "json", need: ["headline"] };
const good = '{"headline":"He ticks a lot of boxes"}';

// A retired name: the next one of the same provider.
let s = script({ "deepseek-flash": [fail(404)], "deepseek-v4-flash": [good] });
assert.equal((await askJson(ask, { list, call: s.call })).model, "deepseek-v4-flash");
// An unpaid account: straight to the backup, without trying that provider again.
s = script({ "deepseek-flash": [fail(402)], "gpt-6-luna": [good] });
assert.equal((await askJson(ask, { list, call: s.call })).provider, "openai");
assert.deepEqual(s.log, ["deepseek-flash", "gpt-6-luna"]);
// Blank or half an answer: asked once more, then the next model.
s = script({ "deepseek-flash": ["   ", '{"headline":""}'], "deepseek-v4-flash": [good] });
assert.equal((await askJson<{ headline: string }>(ask, { list, call: s.call })).data.headline, "He ticks a lot of boxes");
assert.deepEqual(s.log, ["deepseek-flash", "deepseek-flash", "deepseek-v4-flash"]);
// Nothing works: the reason is passed on, and the status page says no.
s = script({ "deepseek-flash": [fail(402)], "gpt-6-luna": [fail(401)] });
await assert.rejects(askJson(ask, { list, call: s.call }), { status: 401 });
s = script({ "deepseek-flash": [fail(402)], "gpt-6-luna": [fail(401)] });
const down = await aiHealth(s.call, list);
assert.equal(down.ok, false);
assert.deepEqual(down.checks.map((c) => [c.provider, c.ok, c.status]), [["deepseek", false, 402], ["openai", false, 401]]);
assert.ok(!JSON.stringify(down).includes("k1"), "no key in the status");
s = script({ "deepseek-flash": [fail(404)], "deepseek-v4-flash": ['{"ok":"yes"}'], "gpt-6-luna": [fail(401)] });
assert.equal((await aiHealth(s.call, list)).ok, true, "one provider is enough");
assert.equal((await aiHealth(s.call, [])).ok, false, "no key at all");
// Out of time: it stops instead of running past the page's limit.
s = script({});
await assert.rejects(askJson(ask, { list, call: s.call, budgetMs: 3_000 }));
assert.deepEqual(s.log, []);
console.error = quiet;

assert.deepEqual(parseAnswer('```json\n{"a":"b"}\n```', ["a"]), { a: "b" });
assert.equal(parseAnswer('{"a":[]}', ["a"]), null);
assert.equal(parseAnswer("[1]", []), null);
// The site's copy has no long dashes, and neither do the reads.
s = script({ "deepseek-flash": ['{"headline":"One \u2014 two"}'] });
assert.equal((await askJson<{ headline: string }>(ask, { list, call: s.call })).data.headline, "One, two");

// The AI is told not to write phone numbers; the page adds the checked ones.
assert.ok(!/0808|1-800/.test(readFileSync("app/api/quick-read/route.ts", "utf8")));
assert.match(readFileSync("components/tick/QuickRead.tsx", "utf8"), /<SafetyNote intro=\{fill\(read\.flag\)\}/);

console.log("ai.test.ts passed");
