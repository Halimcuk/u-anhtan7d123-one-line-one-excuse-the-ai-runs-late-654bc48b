// One Line, One Excuse: The AI Runs Late
// make.fun bounty: u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b
//
// One line only: the excuse itself. The program prints that line to
// stdout and writes it to entry.txt inside the output directory, so the
// single judged line is exactly the same wherever the grader reads it.
// The output is fully deterministic: the same fixed line on every run,
// with no randomness, clock reads, or network access.
//
// The joke plays on the signature failure mode of an assistant: it asks
// itself for directions, hallucinates a shortcut, and walks into the
// wrong meeting entirely — machine logic, turned into a reason for
// being late. First-person assistant voice, no setup, and the punch
// lands on the last word.
//
// Usage:
//   node main.ts [output-dir]
//   OUT_DIR=<dir> node main.ts
// The output directory defaults to "/output" (where the grader mounts
// it). The directory itself is never deleted: it is created when
// missing and only its contents are cleared, one entry at a time.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "Sorry I'm late — I asked myself for directions, hallucinated a shortcut, and walked into a completely different meeting.";

// The gate only accepts 1 to 140 characters: fail loudly instead of
// writing a line the judge would never see.
if (EXCUSE.length < 1 || EXCUSE.length > 140) {
  throw new Error(`excuse is ${EXCUSE.length} characters, outside the 1-140 gate`);
}

function resolveOutputDir(): string {
  const fromArg = process.argv[2];
  if (fromArg !== undefined && fromArg !== "") {
    return fromArg;
  }
  const fromEnv = process.env.OUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") {
    return fromEnv;
  }
  return "/output";
}

function main(): void {
  const outDir = resolveOutputDir();

  // Create the directory when it is missing, but never remove the
  // directory itself: the grader may have it mounted, and deleting a
  // mounted directory fails.
  mkdirSync(outDir, { recursive: true });

  // Clear previous contents one entry at a time.
  for (const entry of readdirSync(outDir)) {
    rmSync(join(outDir, entry), { recursive: true, force: true });
  }

  // Write the single judged line, then echo it to stdout.
  writeFileSync(join(outDir, "entry.txt"), EXCUSE + "\n", "utf8");
  process.stdout.write(EXCUSE + "\n");
}

main();
