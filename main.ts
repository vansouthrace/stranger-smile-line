import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = `Congratulations, you've survived 100% of your worst days so far, which makes today, statistically speaking, a very good bet.`;

// One sentence, no links, no wallet addresses. Gate: 1-280 UTF-8 characters.
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`Entry must be 1-280 characters, got ${entry.length}`);
}

const outFile =
  process.env.OUTPUT_FILE ??
  `${process.env.OUTPUT_DIR ?? "/output"}/entry.txt`;
mkdirSync(dirname(outFile), { recursive: true });
writeFileSync(outFile, entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${outFile}`);
