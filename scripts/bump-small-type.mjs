/**
 * Raise the smallest hardcoded type sizes.
 *
 * 10px and 11px labels were legible in the mock but not on a real screen at
 * arm's length, especially in Arabic where the same value renders visually
 * smaller than Latin.
 *
 * Node, not PowerShell: `Get-Content -Raw` decodes with the system ANSI
 * codepage and silently mangles every non-ASCII character on write.
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const REPLACEMENTS = [
  ["text-[0.625rem]", "text-[0.75rem]"],
  ["text-[0.6875rem]", "text-[0.8125rem]"],
  ["text-[0.5625rem]", "text-[0.6875rem]"],
];

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.jsx?$/.test(entry.name)) out.push(full);
  }
  return out;
}

let changed = 0;
let hits = 0;

for (const file of [...walk("components"), ...walk("app")]) {
  const before = readFileSync(file, "utf8");
  let text = before;
  for (const [from, to] of REPLACEMENTS) {
    const parts = text.split(from);
    hits += parts.length - 1;
    text = parts.join(to);
  }
  if (text !== before) {
    writeFileSync(file, text, "utf8");
    changed += 1;
  }
}

console.log(`${hits} size(s) raised across ${changed} file(s)`);
