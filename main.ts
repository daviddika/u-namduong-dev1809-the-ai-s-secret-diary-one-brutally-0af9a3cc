// The AI's Secret Diary: One Brutally Honest Line — make.fun entry.
//
// Writes one single-sentence diary line — the line an AI writes in its
// secret diary about its human boss — to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set). Fully deterministic: no
// network, no randomness, no clock, no environment dependence beyond the
// output directory. Every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Every morning he asks me to summarize yesterday's work he never read, as if my memory exists to spare him from having one.";

// The gate: UTF-8 text of 1 to 280 characters, not only whitespace,
// exactly one sentence on a single line, with no leading or trailing
// whitespace.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry is ${LINE.length} characters, must be 1-280`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (LINE !== LINE.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
const terminators = [...LINE].filter((c) => c === "." || c === "!" || c === "?");
if (terminators.length !== 1 || !/[.!?]$/.test(LINE)) {
  throw new Error("entry must be exactly one sentence");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
