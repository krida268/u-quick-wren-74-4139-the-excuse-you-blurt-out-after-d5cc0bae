import { mkdirSync as mkOutWipe, writeFileSync as wrOutWipe } from "node:fs";

const excuseWipe =
  "The cleanup cron finally ran — first time in 3 years. 2.3 million rows, gone in 9 seconds. Flawless execution.";
const outDirWipe = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkOutWipe(outDirWipe, { recursive: true });
wrOutWipe(`${outDirWipe}/entry.txt`, excuseWipe + "\n", "utf8");
