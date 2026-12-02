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

const MAX_CHARS = 180;
const MAX_WORDS = 25;

// Each gate rule is its own named check, so a failing gate names the rule
// that failed instead of a generic "gate" error, and all failures are
// reported together rather than stopping at the first one.
function checkLength(line: string): string | null {
  const chars = [...line].length;
  return chars < 1 || chars > MAX_CHARS
    ? `length: ${chars} characters, must be 1-${MAX_CHARS}`
    : null;
}

function checkSingleLine(line: string): string | null {
  if (line.includes("\n") || line.includes("\r")) {
    return "single-line: line must not contain a newline";
  }
  return null;
}

function checkWordCount(line: string): string | null {
  const words = line.split(/\s+/).filter(Boolean).length;
  return words > MAX_WORDS
    ? `word-count: ${words} words, must be at most ${MAX_WORDS}`
    : null;
}

function checkTrim(line: string): string | null {
  if (line.trim().length === 0) {
    return "content: line is only whitespace";
  }
  if (line !== line.trim()) {
    return "trim: line has leading or trailing whitespace";
  }
  return null;
}

const GATE_CHECKS = [checkLength, checkSingleLine, checkWordCount, checkTrim];

function selfCheck(line: string): void {
  const failures = GATE_CHECKS.map((check) => check(line)).filter(
    (failure): failure is string => failure !== null,
  );
  if (failures.length > 0) {
    throw new Error(`gate failed: ${failures.join("; ")}`);
  }
}

selfCheck(LINE);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, LINE, "utf8");
