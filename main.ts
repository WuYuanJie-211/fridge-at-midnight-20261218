import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const entryLine: string = "At 12:47 a.m., I scooped Dad's \"Do Not Touch\" chili straight from the pot whispering \"it's going bad anyway,\" while the baby monitor broadcast every slurp.";

function pickOutputDirectory(): string {
  const fromEnv: string | undefined = process.env.ENTRY_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.length > 0) {
    return resolve(fromEnv);
  }
  return "/output";
}

function emitEntry(targetDirectory: string): void {
  mkdirSync(targetDirectory, { recursive: true });
  const targetFile: string = join(targetDirectory, "entry.txt");
  writeFileSync(targetFile, entryLine, { encoding: "utf8" });
  chmodSync(targetFile, 0o644);
}

const charCount: number = [...entryLine].length;
if (charCount < 1 || charCount > 280) {
  throw new Error("entry length out of gate range");
}

try {
  emitEntry(pickOutputDirectory());
} catch {
  emitEntry(join(tmpdir(), "fridge-at-midnight-output"));
}
