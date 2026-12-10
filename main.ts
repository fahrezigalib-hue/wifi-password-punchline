// Wi-Fi Password Punchline Sprint — one-line entry for make.fun.
// Writes the joke to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Entry: 78 characters, within the 140-character cap in RULES.txt.
// Verified locally: entry.txt content matches the approved draft exactly.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE =
  "Our Wi-Fi password is 'password123' — the router judges us silently every day.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
