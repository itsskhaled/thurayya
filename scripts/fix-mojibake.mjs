/**
 * Repair the specific characters mangled by a Windows-1252 round-trip, and
 * strip any UTF-8 BOM.
 *
 * PowerShell 5.1's `Get-Content -Raw` decodes with the system ANSI codepage,
 * so reading a UTF-8 source and writing it back as UTF-8 re-encodes every
 * multi-byte character as its cp1252 mis-reading ("—" becomes "â€”").
 *
 * A blanket byte-level reversal is wrong here: these files also contain
 * correctly-encoded text, and inverting the whole file would corrupt that. So
 * this replaces only the exact damaged sequences.
 */
import { readFileSync, writeFileSync } from "node:fs";

const REPAIRS = [
  ["â€”", "—"], // em dash
  ["â€“", "–"], // en dash
  ["â€¢", "•"], // bullet
  ["â€™", "’"], // right single quote
  ["â€œ", "“"], // left double quote
  ["â€", "”"], // right double quote
  ["â”€", "─"], // box drawing horizontal
  ["â”‚", "│"], // box drawing vertical
  ["Ã—", "×"], // multiplication sign
  ["âˆ’", "−"], // minus sign
];

let changed = 0;

for (const file of process.argv.slice(2)) {
  const before = readFileSync(file, "utf8");
  let text = before;

  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  for (const [bad, good] of REPAIRS) text = text.split(bad).join(good);

  if (text === before) {
    console.log(`unchanged: ${file}`);
    continue;
  }

  writeFileSync(file, text, "utf8");
  changed += 1;
  const left = (text.match(/Ã|â€|â”/g) || []).length;
  console.log(`repaired: ${file}${left ? `  (${left} sequences still unmatched)` : ""}`);
}

console.log(`\n${changed} file(s) changed`);
