// Wiping Production — perbaikan v2: alasan panik sesaat setelah database prod hilang.
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const blurtedExcuse =
  "It asked 'Are you sure?' and I was — that's the worst part, I was completely sure.";

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, blurtedExcuse + "\n", "utf8");
