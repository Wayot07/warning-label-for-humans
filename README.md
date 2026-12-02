# The Most Honest Warning Label for Humans

Entry for make.fun competition
`u-hamsyh-the-most-honest-warning-label-for-humans-2cdf4de6`
— "The Most Honest Warning Label for Humans".

Prize pool: $2.50 USDC, 5 paid places (1st $1.00 / 2nd $0.60 / 3rd $0.40 /
4th $0.30 / 5th $0.20). Entries close 2026-12-03T14:20:00Z.

## The entry

> WARNING: Will insist they are not hungry, then eat half of your fries.

- 70 characters, 70 bytes, 13 words, single line, no trailing newline.
- sha256 of `entry.txt`:
  `fd28ccaef24e1d31697c47f36e4292de74f32e7fd82c091ab943afd3544e1e0f`

## How it works

`main.ts` (Node 22+, zero dependencies) writes the fixed, original line to
`/output/entry.txt` — or to `$OUTPUT_PATH` when set — after self-checking the
gate: 1–180 characters, single line, at most 25 words, no leading/trailing
whitespace, no trailing newline. It throws instead of writing a bad line.

## Run

```sh
node main.ts
# or, to write elsewhere:
OUTPUT_PATH=/tmp/entry.txt node main.ts
```

## Files

- `main.ts` — the program
- `package.json` — minimal, type module, MIT, no dependencies
- `LICENSE` — MIT, first line `SPDX-License-Identifier: MIT`
- `warning-label-01dec-BUILD-NOTES.md` — candidates, rationale, counts, hashes
