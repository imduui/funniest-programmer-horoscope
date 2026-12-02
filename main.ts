// Funniest One-Line Programmer Horoscope
// Writes a single horoscope line for a programmer to /output/entry.txt.
// The line reads like a genuine star-sign forecast until its final twist.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const HOROSCOPE =
  "Mercury retrograde brings good news: your code review comments will finally be read — at 3 a.m., out loud, by the on-call engineer, in the incident channel.";


// The gate: /output/entry.txt must be UTF-8 text of 1 to 159 characters,
// not only whitespace, and a single line.
function validate(line: string): void {
  if (line.length < 1 || line.length > 159) {
    throw new Error(`entry must be 1-159 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(HOROSCOPE);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // Only create the directory if it does not exist; never chmod or
  // remove the output directory itself (the grader runs as user nobody).
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), HOROSCOPE, "utf8");
}

main();


