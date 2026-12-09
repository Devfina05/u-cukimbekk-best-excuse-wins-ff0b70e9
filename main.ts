import { mkdirSync, writeFileSync } from "node:fs";

// Best Excuse Wins — one-line excuse writer.
// Writes a single sentence (1-140 chars, UTF-8) to /output/entry.txt.
const line =
  "The elevator took me to the wrong floor, the wrong floor took me to lunch, and lunch took the rest of the day.";

// Gate: the sealed scorer accepts UTF-8 text of 1-140 chars, one sentence.
// Fail loudly here rather than submitting an invalid entry.
if (line.length < 1 || line.length > 140) {
  throw new Error(`entry length ${line.length} is outside the 1-140 char gate`);
}
if (line.trim() !== line || line.split(".").length - 1 !== 1) {
  throw new Error("entry must be a single sentence with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${line.length} chars to /output/entry.txt`);
