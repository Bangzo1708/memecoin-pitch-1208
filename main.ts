// One-Line Memecoin Pitch entry.
//
// The coin is SnoozeButton ($SNZ): the only memecoin whose mint
// mechanism is the snooze button itself. The pitch keeps a straight
// face, states a concrete mint rate, backs it with two receipt
// numbers (alarms set versus mornings won), and closes on the
// verdict that procrastination finally pays interest.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");
const MAX_CHARS = 160;

const pitch: string =
  "SnoozeButton ($SNZ) mints 5 tokens per snooze: 9 alarms set, " +
  "0 mornings won, and procrastination finally pays compound interest.";

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("pitch must not be only whitespace");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(
      `pitch is ${text.length} characters, over the ${MAX_CHARS} limit`,
    );
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("pitch must be a single line");
  }
}

function main(): void {
  // Trim first so a stray trailing space or newline in the literal
  // can never count against the 160-character gate or reach the file.
  const entry = pitch.trim();
  validate(entry);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, entry, { encoding: "utf8" });
  chmodSync(OUTPUT_FILE, 0o644);
}

main();
