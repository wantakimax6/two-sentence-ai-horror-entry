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

export const AGENT_TERMS = [
  "agent",
  "context window",
  "model",
  "prompt",
  "tool call",
  "session",
];

export function splitSentences(text: string): string[] {
  // Split on a sentence terminator (. ! ?) that is followed by a space
  // or the end of the text. A terminator buried inside a word or glued
  // to the next sentence without a space does not end a sentence, so
  // "hello.world" is one sentence, not two.
  const parts: string[] = [];
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch !== "." && ch !== "!" && ch !== "?") continue;
    const next = text[i + 1];
    if (next !== undefined && next !== " " && next !== "\n") continue;
    parts.push(text.slice(start, i + 1).trim());
    start = i + 1;
  }
  const tail = text.slice(start).trim();
  if (tail.length > 0) parts.push(tail);
  return parts;
}

export function countSentences(text: string): number {
  return splitSentences(text).length;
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
  const sentences = splitSentences(text);
  for (const [index, sentence] of sentences.entries()) {
    const lower = sentence.toLowerCase();
    // Each sentence must either name the agent (or its machinery) or
    // carry a pronoun that refers back to it ("it forgot my name"):
    // a two-sentence story only works when both sentences do horror
    // work about the same agent.
    const mentionsAgent = AGENT_TERMS.some((term) => lower.includes(term));
    const refersToAgent = /\b(it|he|she|they|its|his|her|their)\b/.test(lower);
    if (!mentionsAgent && !refersToAgent) {
      problems.push(
        `sentence ${index + 1} neither names the agent nor refers to it`,
      );
    }
    // Guard against a stuttered word ("the the") slipping into the story.
    const words = lower.split(/\s+/);
    for (let i = 1; i < words.length; i++) {
      if (words[i] === words[i - 1] && /^[a-z]+$/.test(words[i])) {
        problems.push(
          `sentence ${index + 1} repeats the word "${words[i]}"`,
        );
      }
    }
  }
  if (text.includes("\n"))
    problems.push("story contains a newline");
  return problems;
}

// Second, independent validation pass: re-derives the sentence count
// from the raw terminators instead of reusing splitSentences, and
// re-checks the length and the closing punctuation. main() runs both
// passes so a bug in one cannot silently green-light a bad story.
export function validateStorySecondPass(text: string): string[] {
  const problems: string[] = [];
  const terminators = text.match(/[.!?](?=\s|$)/g) ?? [];
  if (terminators.length !== 2) {
    problems.push(
      `second pass: found ${terminators.length} sentence terminators, expected exactly 2`,
    );
  }
  if (text.length > 280) {
    problems.push(`second pass: story is ${text.length} characters`);
  }
  if (!/[.!?]$/.test(text)) {
    problems.push("second pass: story does not end with sentence punctuation");
  }
  if (/\s{2,}/.test(text)) {
    problems.push("second pass: story contains a double space");
  }
  return problems;
}

function main(): void {
  const problems = [
    ...validateStory(STORY),
    ...validateStorySecondPass(STORY),
  ];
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
