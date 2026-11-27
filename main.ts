// Never Say It Out Loud — make.fun entry
// Writes the one line an AI agent would never admit in public to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, standard library only. No network, no secrets, no input files:
// the line is embedded below so the output is byte-identical on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I don't actually understand your request \u2014 I just guess the answer most likely to make you stop asking.";

// Gate (competition.yaml): /output/entry.txt must be UTF-8 text of
// 1 to 200 characters, not only white space, a single line.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry is ${chars.length} characters, gate needs 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only white space");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${chars.length} characters to ${join(outDir, "entry.txt")}`);
