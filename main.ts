// Deadpan Forecasts for Cities That Do Not Exist
// One absurd but believable weather line for an invented city, written
// to /output/entry.txt and read out deadpan, like a straight-faced
// meteorologist who has seen it all and refuses to react.
import { writeFileSync, mkdirSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const line =
  "In Varn Hollow tonight: light rain, scattered regret, and fog so thick the mountains filed a formal noise complaint.";

// The gate only accepts a single line of 1..160 characters, counted
// with the trailing newline this program writes.
const multiLine = line.includes("\n");
const blank = line.trim().length === 0;
const tooLong = line.length + 1 > 160;
if (multiLine || blank || tooLong) {
  throw new Error(`gate: entry line is ${line.length} characters`);
}

const entryPath = `${outDir}/entry.txt`;
mkdirSync(outDir, { recursive: true });
writeFileSync(entryPath, line + "\n", "utf8");
console.log(line);
