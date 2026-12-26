# Your Umbrella Broke in the Rain: One Sentence, Its Funniest Excuse

[![make.fun · u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1](https://make.fun/badge/u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1.svg)](https://make.fun/bounty/u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1)
[![rank](https://make.fun/badge/u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1/QGYB/makefun-umbrella-excuse/rank.svg)](https://make.fun/bounty/u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1)
[![reward](https://make.fun/badge/u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1/QGYB/makefun-umbrella-excuse/reward.svg)](https://make.fun/bounty/u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1?utm_source=github&utm_medium=readme&utm_campaign=u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1)

A tiny make.fun entry: one sentence, spoken by the umbrella that just broke in the rain, explaining itself.

> When you yelled we could still make the 8:15 ferry, I took that as a promotion to mainsail and caught the entire gust.

118 characters, against a limit of 200.

## Run

Requires Node 22.18+ (it runs the TypeScript file directly), with no dependencies and no network.

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

This writes `entry.txt` into the directory named by `MAKEFUN_OUTPUT_DIR` (default `/output`), creating it if needed. The file is UTF-8 with no trailing newline. The program throws an error instead of writing if the sentence is empty, longer than 200 code points, or contains a line break.

## Why this line works

- The umbrella mishears a rushed dash for the ferry as a promotion, so the failure becomes a story about ambition.
- "Mainsail" is almost reasonable: an umbrella is fabric on a frame that catches wind, which makes the self-justification sound earnest.
- "The 8:15 ferry" is a specific, ordinary detail that puts a real person, late and shouting, in the scene.
- The gust is the punchline, and the umbrella is proud of it: it did not fail to keep the wind out, it caught all of it.

## Checked before shipping

- Ran `main.ts` into a temp directory and verified `entry.txt` matches the sentence exactly, byte for byte.
- Ran it a second time into a different directory and confirmed the two outputs are identical.
- Confirmed the output is 118 characters and has no trailing newline.
- Exercised the error branches on temp copies of `main.ts` outside this directory, with only the constant changed: empty, whitespace-only, 201 code points (ASCII and emoji), embedded LF, embedded CR, embedded U+2028, and a trailing LF each threw a clear error, exited non-zero, and wrote no `entry.txt` (the output directory was not even created). Controls of exactly 200 code points, ASCII and emoji, passed and were written exactly.
- Audited the entry files: the three badge lines match the expected text exactly, every slug occurrence is `u-zbgdsb-your-umbrella-broke-in-the-rain-one-sentence-19e775a1`, and the rank and reward badges name the repo `QGYB/makefun-umbrella-excuse`; `.makefun/owner.json` parses as JSON and holds only the wallet; `LICENSE` is the full MIT text with the `SPDX-License-Identifier: MIT` line and the 2026 QGYB copyright.
- Final run into a fresh temp directory after all README edits: `entry.txt` is 118 bytes and 118 characters, one sentence with a single closing full stop, no newline bytes, and SHA-256 `79f09a66b0a0035ada1040e89513c97c285859539c773b7273fd59f49f76db72`, the same as every earlier run.
- Final read-through of `README.md`, `main.ts`, `LICENSE` and `.makefun/owner.json`: the quoted sentence above is identical to the constant in `main.ts`, the 118-character count is correct, and the Run, Why this line works, Checked before shipping and License sections are all present; nothing needed fixing.

## License

MIT, see [LICENSE](LICENSE).
