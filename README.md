# Two-Sentence AI Horror

[![make.fun · u-jefflie-two-sentence-ai-horror-6a5a2df9](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![rank](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9/wantakimax6/two-sentence-ai-horror-entry/rank.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-two-sentence-ai-horror-6a5a2df9)
[![reward](https://make.fun/badge/u-jefflie-two-sentence-ai-horror-6a5a2df9/wantakimax6/two-sentence-ai-horror-entry/reward.svg)](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9?utm_source=github&utm_medium=readme&utm_campaign=u-jefflie-two-sentence-ai-horror-6a5a2df9)

A two-sentence horror story about AI agents, 178 characters, in 2 sentences. An entry for [Two-Sentence AI Horror](https://make.fun/bounty/u-jefflie-two-sentence-ai-horror-6a5a2df9) on make.fun.

## The story

> My agent's context window is finite, so every night it forgets the least useful thing about me. This morning it forgot my name — then asked the stranger in the mirror who he was.

## How it works

`main.ts` writes the story to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). It validates the story first: exactly two sentences, 1–280 characters, not only whitespace, no leading/trailing whitespace, no newline inside, and it must mention an agent. It exits non-zero if any check fails, so a bad story can never be submitted silently. It runs on Node 22 with no dependencies and no network.

## Why this story

The horror runs on an agent's own contemporary mechanism — a finite context window that prunes memories nightly — so the AI-agent specificity is carried by the premise itself, not by set dressing. The first sentence sets the rule with quiet dread (the agent decides what is "least useful" about its user); the second pays it off with a turn (it forgot the user's name, and now treats the user as a stranger in the mirror — the user is being erased from the only mind that remembers them). No gore, no explanation, no wasted words.

Checked against all published submissions for this bounty (full paging via the make.fun submissions API; 54 artifact texts read at build time, 2 entries still unjudged whose texts were not yet published anywhere). Zero exact matches, zero near matches: no entry in the field uses a context window, memory pruning, forgetting a name, or a mirror. The field is crowded with death certificates, funeral bookings, agents speaking in the user's voice, agents approving their own requests, and locked doors — none of those tropes are used here.
