import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "When you yelled we could still make the 8:15 ferry, I took that as a promotion to mainsail and caught the entire gust.";

const MAX_CODE_POINTS = 200;

// LF, VT, FF, CR, NEL, LINE SEPARATOR, PARAGRAPH SEPARATOR
const LINE_BREAK_CODE_POINTS = new Set([0x0a, 0x0b, 0x0c, 0x0d, 0x85, 0x2028, 0x2029]);

function validate(text: string): string {
  if (text.trim().length === 0) {
    throw new Error("Invalid entry: the sentence is empty or only whitespace.");
  }
  const chars = Array.from(text);
  if (chars.length > MAX_CODE_POINTS) {
    throw new Error(
      `Invalid entry: the sentence is ${chars.length} code points, over the limit of ${MAX_CODE_POINTS}.`,
    );
  }
  if (chars.some((ch) => LINE_BREAK_CODE_POINTS.has(ch.codePointAt(0) ?? -1))) {
    throw new Error("Invalid entry: the sentence must not contain line-break characters.");
  }
  return text;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entry = validate(SENTENCE);

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, { encoding: "utf8" });
