// Deadpan Forecasts for Cities That Do Not Exist
// Writes one weather forecast line (1..160 characters) for an invented
// city to /output/entry.txt. The line is read out deadpan, like a
// straight-faced meteorologist who has seen it all and is not impressed.
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const line =
  "In Varn Hollow tonight: light rain, scattered regret, and fog so thick the mountains have filed a formal noise complaint.";

// Gate guard: the scorer only accepts a single line of 1..160 characters
// (counted with the trailing newline this program writes).
if (line.includes("\n") || line.trim().length === 0 || line.length + 1 > 160) {
  throw new Error(`entry line breaks the gate: ${line.length} characters`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
console.log(line);
