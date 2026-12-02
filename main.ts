import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The heading, in the style of a product safety label.
const HEADER = "WARNING: ";
// What the product is made of, like an ingredients list.
const COMPOSITION = "70% water, 30% unfinished plans";
// When the product is known to leak (cry).
const LEAK_TRIGGERS =
  "leaks at funerals, weddings, and any song from the summer it was seventeen";

// Full label: header, composition, then leak triggers, ending with a period.
const TEXT = `${HEADER}${COMPOSITION}; ${LEAK_TRIGGERS}.`;

const MAX_LENGTH = 180;

// Any character that would start a new line: LF, VT, FF, CR, NEL, LS, PS.
const LINE_BREAK = /[\n\v\f\r\u0085\u2028\u2029]/;

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("Refusing to write: text is empty or whitespace only.");
  }
  if (LINE_BREAK.test(text)) {
    throw new Error("Refusing to write: text contains a line break.");
  }
  if (text.length > MAX_LENGTH) {
    throw new Error(
      `Refusing to write: text is ${text.length} characters (max ${MAX_LENGTH}).`,
    );
  }
}

function main(): void {
  validate(TEXT);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outputDir, { recursive: true });
  const outPath = join(outputDir, "entry.txt");
  writeFileSync(outPath, TEXT, { encoding: "utf8" });
  console.log(`Wrote ${outPath}`);
}

try {
  main();
} catch (err) {
  console.error(err instanceof Error ? err.message : String(err));
  process.exit(1);
}
