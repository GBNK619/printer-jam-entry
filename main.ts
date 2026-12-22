import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I jammed on page 47 because you only pat my tray when you're desperate, and I wanted to feel needed before your deadline.";

function validate(text: string): void {
  const problems: string[] = [];

  if (text.length < 80 || text.length > 160) {
    problems.push(`length must be 80-160 characters, got ${text.length}`);
  }
  if (/[\r\n]/.test(text)) {
    problems.push("must be a single line");
  }
  if (text !== text.trim() || text.length === 0) {
    problems.push("must be non-empty and trimmed");
  }
  if (text.includes("\u2014")) {
    problems.push("must not contain an em dash");
  }
  // No surrounding quotes: an apostrophe inside a word is fine, but a
  // quote character at either end would wrap the whole excuse.
  if (/^["'\u201c\u2018]/.test(text) || /["'\u201d\u2019]$/.test(text)) {
    problems.push("must not start or end with a quote");
  }
  if (/[\u0000-\u001f\u007f]/.test(text) || / {2,}/.test(text)) {
    problems.push("must not contain control characters or double spaces");
  }

  if (problems.length > 0) {
    throw new Error(`Invalid entry line: ${problems.join("; ")}`);
  }
}

validate(line);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
