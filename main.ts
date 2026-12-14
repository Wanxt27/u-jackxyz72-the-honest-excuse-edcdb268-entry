// The Honest Excuse — one line for the boss, slightly too honest.
// Writes the excuse to entry.txt inside OUTPUT_DIR (default /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry it's late: I finished it Tuesday, then spent two days improving it until it was a draft again.";

const MAX_CHARS = 280;

function checkLine(line: string): void {
  if (line.trim().length === 0) {
    throw new Error("excuse must not be blank");
  }
  if (line !== line.trim()) {
    throw new Error("excuse must not have leading or trailing space");
  }
  if (/[\n\r\t]/.test(line) || line.includes("  ")) {
    throw new Error("excuse must be one clean line: no breaks, tabs, or double spaces");
  }
  for (const ch of line) {
    const code = ch.codePointAt(0) ?? 0;
    if (code < 0x20 || code === 0x7f) {
      throw new Error("excuse must not contain control characters");
    }
  }
  const count = [...line].length;
  if (count < 1 || count > MAX_CHARS) {
    throw new Error(`excuse is ${count} chars, gate allows 1-${MAX_CHARS}`);
  }
}

function main(): void {
  checkLine(EXCUSE);
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
  console.log(`wrote ${[...EXCUSE].length} chars to ${join(outDir, "entry.txt")}`);
}

main();
