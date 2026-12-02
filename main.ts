import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "One Umbrella: cross a melting city under one umbrella with a stranger; every dry step you take leaves them burning.";

function validate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`pitch must be 1-140 characters, got ${text.length}`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("pitch must be a single line");
  }
  if (text.trim().length === 0) {
    throw new Error("pitch must not be whitespace only");
  }
  for (const ch of text) {
    if (ch.charCodeAt(0) > 127) {
      throw new Error("pitch must be plain ASCII");
    }
  }
  if (!text.includes(": ")) {
    throw new Error("pitch must name the game before a colon");
  }
  if (text.includes("  ")) {
    throw new Error("pitch must not contain double spaces");
  }
}

validate(PITCH);

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
