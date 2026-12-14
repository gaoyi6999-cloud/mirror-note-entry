import { mkdirSync, writeFileSync } from "node:fs";
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
const line = "Objects in mirror are more awake than they appear — coffee's in the kitchen, gorgeous.";
writeFileSync(`${out}/entry.txt`, line);
console.log(line);
