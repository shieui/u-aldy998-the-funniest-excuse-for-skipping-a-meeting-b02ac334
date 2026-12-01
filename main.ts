// Entry for make.fun "The Funniest Excuse for Skipping a Meeting"
// (u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334).
// Writes a single line — the funniest excuse for skipping a meeting —
// to /output/entry.txt. Pure Node standard library only: no child_process,
// no network, no dependencies.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "I can't make the 2pm — the fridge repair guy just texted 'omw' and his arrival window is noon to the heat death of the universe.";

const trimmed = LINE.trim();
if (trimmed.length < 1 || trimmed.length > 140) {
  throw new Error(`Line must be 1-140 characters, got ${trimmed.length}`);
}
if (trimmed !== LINE || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no surrounding whitespace or newlines");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Read the file back and confirm it holds exactly the validated line, so a
// truncated or partial write fails loudly instead of shipping a broken entry.
const writtenBytes = readFileSync("/output/entry.txt");
const written = new TextDecoder("utf-8", { fatal: true }).decode(writtenBytes);
if (written !== LINE) {
  throw new Error("Read-back check failed: /output/entry.txt does not match the validated line");
}
if (written.length < 1 || written.length > 140 || written !== written.trim()) {
  throw new Error(`Written entry must be 1-140 characters with no surrounding whitespace, got ${written.length}`);
}
if (written.endsWith("\n") || written.endsWith("\r")) {
  throw new Error("Written entry must not end with a newline");
}
