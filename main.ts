// Sell Sunscreen to a Vampire — a one-line pitch for the make.fun Mini.
// The whole entry is a single string constant below: one line that has to
// do real selling work (a vampire, a bottle of sunscreen, a reason to buy)
// while landing as a joke. The runner just validates the length gate and
// writes the line out so the grader can read it.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The pitch itself. SPF 5000 is the gag that carries the sell: it turns the
// vampire's oldest problem (daylight) into a sunbathing upsell — the one
// activity a vampire famously can't do — and the "very embarrassed smoke"
// beat keeps it a joke rather than a lecture.
const line =
  "SPF 5000: the only sunscreen clinically proven to let a vampire sunbathe without becoming a puff of very embarrassed smoke. Tan optional; immortality intact.";

// The gate is 1–199 characters, not only whitespace. Fail loudly instead of
// shipping a line the grader would reject.
if (line.length < 1 || line.length > 199 || line.trim().length === 0) {
  console.error(
    `entry line must be 1-199 characters, got ${line.length}`,
  );
  process.exit(1);
}

const here = dirname(fileURLToPath(import.meta.url));

// The grader sets MAKEFUN_OUTPUT_DIR; local runs fall back to output/ next
// to this file. Either way the directory is created before the write.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || join(here, "output");
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(`wrote ${line.length}-character entry to ${join(outputDir, "entry.txt")}`);
