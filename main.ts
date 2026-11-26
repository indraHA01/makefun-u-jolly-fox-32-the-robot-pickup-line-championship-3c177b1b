// The Robot Pickup Line Championship — make.fun entry
// Writes one robot pickup line to /output/entry.txt (OUTPUT_PATH override for local testing).
// Gate: UTF-8 text, 1–200 characters, not only whitespace, single line.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 200;
const OUTPUT_PATH = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// The line: a robot that rehearsed a thousand simulations, froze in every
// one of them, and walked over anyway — machine-rooted, surprising, charming.
const ENTRY =
  "I ran a thousand simulations of saying hello to you. In every one, I froze \u2014 so I came over anyway.";

function validate(entry: string): void {
  if ([...entry].length < 1 || [...entry].length > MAX_CHARS) {
    throw new Error(
      `entry must be 1–${MAX_CHARS} characters, got ${[...entry].length}`,
    );
  }
  if (!entry.trim()) throw new Error("entry must not be only whitespace");
  if (/[\r\n]/.test(entry)) throw new Error("entry must be a single line");
}

validate(ENTRY);
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
console.log(`Wrote ${[...ENTRY].length} chars to ${OUTPUT_PATH}`);
