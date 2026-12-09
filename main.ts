// Two-Sentence AI Horror — entry for make.fun bounty
// u-jefflie-two-sentence-ai-horror-6a5a2df9
//
// Writes one two-sentence horror story about AI agents (<= 280 chars)
// to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt by default).
// The program validates its own output before writing: exactly two
// sentences, 1-280 characters, non-blank, about an AI agent, with no
// trailing newline in the file. It exits non-zero if any check fails,
// so a bad story can never be submitted silently.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const STORY =
  "My agent's context window is finite, so every night it forgets the least useful thing about me. " +
  "This morning it forgot my name — then asked the stranger in the mirror who he was.";

export function countSentences(text: string): number {
  // A sentence ends with ., ! or ? followed by a space or the end of text.
  const ends = text.match(/[.!?](?=\s|$)/g);
  return ends === null ? 0 : ends.length;
}

export function validateStory(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1) problems.push("story is empty");
  if (text.length > 280)
    problems.push(`story is ${text.length} characters, over the 280 limit`);
  if (text.trim().length === 0) problems.push("story is only whitespace");
  if (text !== text.trim())
    problems.push("story has leading or trailing whitespace");
  if (countSentences(text) !== 2)
    problems.push(
      `story has ${countSentences(text)} sentences, expected exactly 2`,
    );
  if (!/agent/i.test(text))
    problems.push("story does not mention an AI agent");
  if (text.includes("\n"))
    problems.push("story contains a newline");
  return problems;
}

function main(): void {
  const problems = validateStory(STORY);
  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`self-check failed: ${problem}`);
    }
    process.exit(1);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, STORY, "utf8");

  console.log(`wrote ${outPath}`);
  console.log(`characters: ${STORY.length}`);
  console.log(`sentences: ${countSentences(STORY)}`);
  console.log(STORY);
}

main();
