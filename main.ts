import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { ENTRY } from "./sentence.ts";

export function validateEntry(text: string): { ok: boolean; length: number; reason?: string } {
  const length = text.length;
  if (text.trim().length === 0) return { ok: false, length, reason: "empty" };
  if (length < 1 || length > 199) return { ok: false, length, reason: "out of 1-199 range" };
  if (text !== text.trimEnd()) return { ok: false, length, reason: "trailing whitespace" };
  return { ok: true, length };
}

function assertSentence(text: string): void {
  if (text !== text.trimEnd()) throw new Error("sentence must not end in trailing whitespace");
  if (text.length < 1 || text.length > 199) {
    throw new Error(`sentence must be 1-199 chars, got ${text.length}`);
  }
}

function main(): void {
  assertSentence(ENTRY);
  const outPath = resolve(process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt");
  const check = validateEntry(ENTRY);
  if (!check.ok) {
    console.error(`invalid entry: ${check.reason} (${check.length} chars)`);
    process.exit(1);
  }
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, ENTRY + "\n", "utf8");
  console.log(`wrote ${outPath} (${check.length} chars)`);
  console.log(ENTRY);
}

const invokedDirectly =
  process.argv[1] !== undefined &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (invokedDirectly) main();