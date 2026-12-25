// main.ts — entrypoint for the "One Bowl, Five Minutes" protein-bowl entry.
// Reads submission.txt (located relative to this file via import.meta.url),
// writes its exact contents to /output/entry.txt, then prints the text.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const submissionPath = join(here, "submission.txt");

const text = readFileSync(submissionPath, "utf8");

// Gate: /output/entry.txt must hold 1 to 180 characters of UTF-8 text.
const length = [...text].length;
if (length < 1 || length > 180) {
  throw new Error(`entry is ${length} characters, must be 1-180`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

console.log(text);
