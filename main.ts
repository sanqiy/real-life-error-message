// Funniest Error Message for Real Life Wins — entry program.
//
// Writes the funniest single-sentence error message for an everyday
// human problem, complete with a realistic error code, to
// /output/entry.txt and prints it to stdout. One sentence, at most
// 25 words, at most 180 characters.

const fs = require("node:fs");
const path = require("node:path");

// The error, in three parts: a deadpan code, the failed load, the fix.
const error = {
  code: "ERROR 418-BRAIN-NOT-FOUND",
  problem: "Your motivation failed to load,",
  fix: "please restart your Monday and try again after coffee.",
};

const MESSAGE = `${error.code}: ${error.problem} ${error.fix}`;

// Gate: 1 to 180 characters, one sentence, at most 25 words.
// The code must match the ERROR <number>-<SLUG> shape and the message
// must open with it, so the entry reads as a real error, not a caption.
const wordCount = MESSAGE.split(/\s+/).filter(Boolean).length;
const singleSentence = (MESSAGE.match(/\./g) || []).length === 1;
const codeShape = /^ERROR \d+-[A-Z-]+:/.test(MESSAGE);

if (
  MESSAGE.length < 1 ||
  MESSAGE.length > 180 ||
  wordCount > 25 ||
  !singleSentence ||
  !codeShape ||
  MESSAGE.trim() !== MESSAGE
) {
  console.error("Message fails the gate (1-180 chars, <=25 words, one sentence).");
  process.exit(1);
}

const outFile = path.join("/output", "entry.txt");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(outFile, MESSAGE + "\n", "utf8");

console.log(MESSAGE);
