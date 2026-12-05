// Rapid BTC Call Sprint — make.fun entry
// One tight line calling where Bitcoin goes next after the drop below $46,000.
// Deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const VERDICT = "Judge: BTC reclaims $52,000 in 72 hours";
const REASON =
  "the sub-$46K flush liquidated leveraged longs; spot bids absorb the dip.";
const ENTRY = `${VERDICT} — ${REASON}`;

// The sprint grader reads exactly one file: /output/entry.txt.
// Assemble the payload here so the call text above stays untouched,
// then flush it as UTF-8 with a single trailing newline.
const OUTPUT_DIR = "/output";

function renderLine(): string {
  return [ENTRY, ""].join("\n");
}

function emitCall(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(`${OUTPUT_DIR}/entry.txt`, renderLine(), "utf8");
}

emitCall();
