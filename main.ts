// Left on Read, One Sentence: Your Funniest Excuse.
// Gate: 1 to 240 characters; the program checks the length itself.
import * as fs from "node:fs";
import * as path from "node:path";

const text =
  "I typed a reply at 9:04, reread it 14 times, deleted it for sounding like a press release, and now any answer also has to explain the 3 hours, so the draft is still open.";

const ceiling = 240;
const n = [...text].length;
if (n < 1 || n > ceiling) {
  throw new Error(`text is ${n} characters; the gate allows 1 to ${ceiling}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
console.log(text);
console.error(`entry.txt: ${n} characters`);
