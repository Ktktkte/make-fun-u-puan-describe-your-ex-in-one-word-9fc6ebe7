// Describe Your Ex in One Word — "Unsubscribe".
// The verdict: an ex is a newsletter you never signed up for and finally
// stopped receiving. One word, no punctuation tricks, 11 characters.
// Writes exactly that word to $MAKEFUN_OUTPUT_DIR/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Unsubscribe";

// Gate guard: the sealed scorer only accepts UTF-8 text of 1–111
// characters that is not only white space. Fail loudly rather than
// ever writing an invalid entry.
if (WORD.length < 1 || WORD.length > 111 || WORD.trim().length === 0) {
  throw new Error("entry word fails the 1-111 character gate");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, "utf8");
