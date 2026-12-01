import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Dinner Table Argument Line — one unpopular food opinion, sharp
// enough to start an argument at any dinner table. Deterministic: the
// same single line is written on every run.
const LINE =
  "If you need a steak sauce to enjoy your steak, you didn't cook a steak, you cooked an apology.";

function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function writeEntry(outDir: string, line: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

writeEntry(resolveOutDir(), LINE);
