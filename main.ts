// Defend Your Weirdest Food Combo in One Line — entry program.
//
// Writes one line to /output/entry.txt: a defense of salt-and-vinegar
// crisps crumbled over vanilla ice cream. The line names both foods,
// gives a concrete reason the pairing works (cold cream tames the
// vinegar bite; the crunch keeps the texture honest) and lands a joke,
// all inside the 1-199 character gate.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Salt-and-vinegar crisps crumbled over vanilla ice cream: the cream " +
  "tames the vinegar bite, the crunch keeps it honest, and your sundae " +
  "finally has opinions.";

const OUTPUT_DIR = "/output";
const OUTPUT = join(OUTPUT_DIR, "entry.txt");

function main(): void {
  const length = [...LINE].length;
  if (length < 1 || length > 199) {
    throw new Error(`entry line is ${length} characters, outside the 1-199 gate`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry line is only white space");
  }
  if (LINE.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT, LINE, "utf8");
  // Round-trip check: what the grader reads must be exactly this line.
  const roundTrip = readFileSync(OUTPUT, "utf8");
  if (roundTrip !== LINE) {
    throw new Error("output differs from the entry line after write");
  }
  console.log(`wrote ${OUTPUT}: ${length} characters`);
  console.log(LINE);
}

main();
