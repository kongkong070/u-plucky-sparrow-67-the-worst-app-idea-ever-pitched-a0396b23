// The Worst App Idea Ever Pitched — u-plucky-sparrow-67-the-worst-app-idea-ever-pitched-a0396b23
// Writes one sentence (<= 240 chars) pitching the worst, most useless app
// imaginable to /output/entry.txt. Node 22 stdlib only. Deterministic: the
// same single sentence is written on every run, byte for byte.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, 236 characters. A $12/month AI app that photographs your own
// front door when the doorbell rings and texts you the picture — sparing you
// the "backbreaking labor" of looking through the peephole you already own.
// Specific product, deadpan founder confidence, a problem nobody has, and a
// vivid picture: the perfect mismatch between expensive tech and a peephole.
export const ENTRY =
  "DoorScope is a $12-a-month AI app that photographs your own front door whenever the doorbell rings and texts you the picture, so busy homeowners never again suffer the backbreaking labor of peeking through the peephole they already own.";

// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 240
// characters, not only white space. The task adds: one sentence.
export function validate(text: string): void {
  if (typeof text !== "string") throw new Error("entry must be a string");
  const chars = [...text];
  if (chars.length < 1 || chars.length > 240) {
    throw new Error(`entry must be 1-240 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not have leading or trailing white space");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must be a single line");
  }
  // Exactly one sentence: one terminal period, at the very end, no other
  // sentence-ending punctuation inside.
  const terminators = text.match(/[.!?]/g) ?? [];
  if (terminators.length !== 1 || !text.endsWith(".")) {
    throw new Error("entry must be exactly one sentence ending with a period");
  }
  // Round-trip through UTF-8 to prove the text is valid UTF-8.
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("entry must be valid UTF-8 text");
  }
}

// Resolve the output directory the way the grader does: MAKEFUN_OUTPUT_DIR
// first, then /output. Never remove the output directory itself — the grader
// bind-mounts it, so only create it (recursive) and write the file inside.
export function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

export function main(): void {
  validate(ENTRY);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  // No trailing newline: the file must contain exactly the sentence, so the
  // character count the gate sees is the sentence's own 236 characters.
  writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
}

main();
