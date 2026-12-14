import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const setup = "Objects in mirror are more awake than they appear";
const payoff = "coffee's in the kitchen, gorgeous.";
const line = [setup, payoff].join(" — ");
writeFileSync(`${out}/entry.txt`, line);
console.log(line);
