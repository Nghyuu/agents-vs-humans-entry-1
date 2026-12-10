import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// One sentence, no trailing newline: agents win by shipping the boring 90%.
const sentence =
  "By the end of 2027, AI agents will ship better apps than humans because they grind through the boring ninety percent — settings, empty states, edge cases — that humans ration.";

mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, sentence, "utf8");
chmodSync(outPath, 0o644);
