import * as fs from "node:fs";
import * as path from "node:path";

// Final pick: a goose in a tiny high-vis vest blockading the gate for bread.
// Why it wins: one vivid, unexpected image (goose + high-vis vest + picket),
// instantly visual, zero traffic/alarm cliches, and the "union man / respect
// the picket" payoff turns a delay into a principled stand. Single sentence,
// 121 characters, comfortably inside the 1-160 char gate.
const LINE =
  "A goose in a tiny high-vis vest blockaded my gate for bread this morning, and as a union man I had to respect the picket.";

const outDir = path.join(process.cwd(), "output");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to output/entry.txt`);
