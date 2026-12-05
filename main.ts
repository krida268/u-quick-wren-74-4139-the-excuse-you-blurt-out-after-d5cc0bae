import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning blurt: the backup's location is the twist, saved for the end.
const excuse =
  "Wait, I HAVE a backup! I saved it right before wiping prod! ...In prod. I saved it in prod.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
