// Runs tests/funnel/*.test.ts (scoring rules and content checks for the 12-question quizzes).
// Usage: npm run test:funnel   (uses esbuild via npx to bundle each test for node)
import { readdirSync, mkdtempSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = new URL("../tests/funnel/", import.meta.url);
const out = mkdtempSync(join(tmpdir(), "funnel-tests-"));
const files = readdirSync(dir).filter((f) => f.endsWith(".test.ts"));
let failed = 0;
for (const f of files) {
  const bundle = join(out, f.replace(/\.ts$/, ".mjs"));
  execFileSync("npx", ["--yes", "esbuild@0.25.10", join("tests/funnel", f), "--bundle", "--platform=node", "--format=esm", `--outfile=${bundle}`, "--log-level=error", "--alias:@=.", "--alias:server-only=./tests/stubs/server-only.ts"], { stdio: "inherit" });
  try {
    execFileSync("node", [bundle], { stdio: "inherit" });
  } catch {
    failed++;
  }
}
console.log(failed ? `\n${failed} test file(s) failed` : `\nAll ${files.length} funnel test file(s) passed`);
process.exit(failed ? 1 : 0);
