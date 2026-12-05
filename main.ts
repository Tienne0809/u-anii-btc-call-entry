// Rapid BTC Call Sprint — make.fun entry
// One tight line calling where Bitcoin goes next after the drop below $46,000.
// Deterministic: the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const VERDICT = "Judge: BTC reclaims $52,000 in 72 hours";
const REASON =
  "the sub-$46K flush liquidated leveraged longs; spot bids absorb the dip.";
const ENTRY = `${VERDICT} — ${REASON}`;

const OUTPUT_DIR: string = "/output";

function renderLine(): string {
  const segments: string[] = [ENTRY, ""];
  return segments.join("\n");
}

function emitCall(): void {
  const destination = `${OUTPUT_DIR}/entry.txt`;
  const createOptions = { recursive: true };
  mkdirSync(OUTPUT_DIR, createOptions);
  writeFileSync(destination, renderLine(), "utf8");
}

emitCall();
