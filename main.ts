// Entry program for the make.fun competition "The Solana One-Liner Open"
// (u-hamsyh-the-solana-one-liner-open-d06f1b73).
//
// One line of copy that pitches Solana — the network itself, not a
// coin, a price or a return — to someone who has never used it: what
// sending money on it feels like next to the bank it replaces, in
// words a person outside crypto can repeat. The program writes the
// line, and nothing else, to /output/entry.txt, after checking it the
// way the gate will: UTF-8 text, 1 to 200 characters, not blank, one
// single line.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Solana is money at internet speed: send it anywhere on Earth and it lands in under a second for less than a cent — no bank, no queue, no 'three to five business days'.";

function fail(message: string): never {
  console.error(`entry error: ${message}`);
  process.exit(1);
}

if (LINE.length < 1 || LINE.length > 200) {
  fail(`the line is ${LINE.length} characters, outside 1..200`);
}
if (LINE.trim().length === 0) fail("the line is blank");
if (LINE.includes("\n")) fail("the line is not a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");

const written = readFileSync(outFile, "utf8");
if (written !== LINE) fail("the written file differs from the line");

console.log(`entry.txt delivered: ${LINE.length} characters`);
