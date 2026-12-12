// The Funniest One-Line Thing Your Laptop Said Before Dying — make.fun.
// Angle: avoid the stock charger/save-work lines; the dying laptop's last
// words go to its 47 tabs, including the mystery music tab. Flicker first.
// Writes one original line (1-120 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `*flicker* Tell my 47 tabs I loved them — yes, even the one playing music nobody could ever find.`;

if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-120`);
}
if (LINE.includes("\n") || LINE.trim() !== LINE) {
  throw new Error("entry line must be one trimmed line, no newlines");
}
console.log(`Gate check passed: ${LINE.length} chars.`);

// Structure check: flickering screen first, laptop speaking to its tabs.
if (!LINE.startsWith("*flicker*") || !LINE.includes("47 tabs")) {
  throw new Error("laptop line lost its flicker or its tabs");
}
console.log("Voice check passed: flicker, then last words.");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(LINE);
