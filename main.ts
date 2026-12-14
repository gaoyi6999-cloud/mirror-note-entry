import { mkdirSync, writeFileSync } from "node:fs";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const parts = [
  "Objects",
  "in mirror",
  "are more awake",
  "than they appear",
];
const setup = parts.join(" ");
const payoff = "coffee is in the kitchen, gorgeous.";
const line = [setup, payoff].join(" — ");

writeFileSync(`${outputDir}/entry.txt`, line);
console.log(line);
