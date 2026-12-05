// Viral AI One-Line Jokes — entry generator.
// Writes a single original one-line joke to entry.txt inside the
// output directory make.fun provides.

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The joke and its limits live in one config object, so the entry, its
// character cap and the output name are easy to audit together.
const jokeEntry = {
  // One line, one twist: the AI finally passes the Turing test not by
  // being clever, but by mastering the empty flattery every human
  // assistant already uses on questions that aren't great.
  joke: `My AI passed the Turing test the day it started saying "great question!" to questions that weren't great.`,
  fileName: "entry.txt",
  minChars: 1,
  maxChars: 280,
};

// Counts code points rather than UTF-16 units, matching how the sealed
// gate measures length for any non-ASCII characters.
function countChars(text: string): number {
  return [...text].length;
}

// A valid entry is non-blank, within the character cap, and exactly one
// line: no newline characters anywhere in the text.
function validate(text: string): boolean {
  if (countChars(text) < jokeEntry.minChars) return false;
  if (countChars(text) > jokeEntry.maxChars) return false;
  if (text.trim().length === 0) return false;
  if (text.includes("\n") || text.includes("\r")) return false;
  // Guard: a joke that needs a second line to land is not a one-liner.
  return true;
}

async function buildJoke(): Promise<string> {
  const joke = jokeEntry.joke;
  if (!validate(joke)) {
    throw new Error("Entry failed validation: check length and line count");
  }
  return joke;
}

async function main(): Promise<void> {
  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR ??
    process.env.OUTPUT_DIR ??
    "/output";
  const text = await buildJoke();
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, jokeEntry.fileName), text, "utf8");
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
