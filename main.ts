// Best One-Line Roast of AI Agents Wins — entry program.
// Writes one single-sentence roast (1-160 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The agent brags it works while you sleep, then wakes you at 3 a.m. to ask which of its three wrong answers you prefer.";

function main(): void {
  // Gate self-check: 1-160 characters, single line, not only whitespace,
  // and a single sentence (exactly one sentence-ending mark).
  if (ENTRY.length < 1 || ENTRY.length > 160) {
    throw new Error(`entry length ${ENTRY.length} outside 1-160`);
  }
  if (ENTRY.trim().length === 0 || ENTRY.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
  // Count sentence terminators, ignoring the dots inside a.m./p.m.
  const withoutAbbr = ENTRY.replace(/\b[ap]\.m\./gi, "");
  const terminators = (withoutAbbr.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1) {
    throw new Error(`entry must be one sentence, found ${terminators} terminators`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
