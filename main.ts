// One Line, One Excuse — make.fun entry (program/v1).
// Writes one line to /output/entry.txt: a single sentence giving a funny
// excuse for a game studio delaying its biggest game yet again. No network,
// no secrets, no reads outside this repository: the line ships in this file.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The entry: one sentence, 157 characters. It turns the stock "more bugs"
// excuse inside out — the one bug QA found is that the game is finished,
// fun and on time — and ends on the reframe: the lawyers will not let the
// studio ship it.
const LINE =
  "We delayed the launch after our QA team found the one bug that matters: the game is finished, fun, and on time, which our lawyers say we cannot legally ship.";

// Gate mirror: the sealed scorer requires 1 to 200 characters of UTF-8
// text, not only whitespace. The line is ASCII-only, so bytes == chars:
// the ranking tie-break counts bytes, and this keeps the byte count
// exactly the char count.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry is ${LINE.length} chars, must be 1-200`);
}
if (Buffer.byteLength(LINE, "utf8") !== LINE.length) {
  throw new Error("entry must be ASCII-only so bytes == chars");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
// One sentence: exactly one sentence-terminating period, at the end.
const terminators = (LINE.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !LINE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
// Read back what was written: the file must be byte-identical to the line,
// so a partial write or encoding slip can never pass silently.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt != LINE");
}
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
