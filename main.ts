import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// make.fun entry: "Small Refactor, 214 Files, One Line"
// Writes exactly one line — a deadpan commit subject — to /output/entry.txt.
// Deterministic: the same line on every run — no randomness, no clock, no I/O beyond the output file.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const line =
  "refactor: rename one helper (214 files, all load-bearing, CI green, reviewer hasn't replied since Tuesday)";

mkdirSync(outDir, { recursive: true });
// Clear the output dir contents only; never remove the dir itself.
for (const entry of readdirSync(outDir)) {
  rmSync(join(outDir, entry), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
