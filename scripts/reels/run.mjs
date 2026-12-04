// Usage: npm run reels -- --today   (see scripts/reels/make-reels.ts)
// Bundles the TypeScript with esbuild (as the funnel tests do), then runs it.
import { execFileSync } from "node:child_process";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const bundle = join(mkdtempSync(join(tmpdir(), "reels-")), "reels.mjs");
execFileSync("npx", ["--yes", "esbuild@0.25.10", "scripts/reels/make-reels.ts", "--bundle", "--platform=node", "--format=esm", `--outfile=${bundle}`, "--log-level=error", "--alias:@=."], { stdio: "inherit" });
execFileSync("node", [bundle, ...process.argv.slice(2)], { stdio: "inherit" });
