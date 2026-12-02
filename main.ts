// The Most Honest Warning Label for Humans
// u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6
//
// Writes ONE warning label to /output/entry.txt (or $OUTPUT_PATH when set):
// a single line of plain text, at most 25 words, 1-180 UTF-8 characters,
// no trailing newline. The line is a fixed, original composition drafted
// for this competition; the program is deterministic by design.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "WARNING: Will insist they are not hungry, then eat half of your fries.";

const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

function selfCheck(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`gate: ${chars} characters, must be 1-180`);
  }
  if (line.trim().length === 0) {
    throw new Error("gate: line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("gate: line must be a single line");
  }
  const words = line.split(/\s+/).filter(Boolean).length;
  if (words > 25) {
    throw new Error(`gate: ${words} words, must be at most 25`);
  }
  if (line !== line.trim()) {
    throw new Error("gate: line has leading or trailing whitespace");
  }
}

selfCheck(LINE);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
