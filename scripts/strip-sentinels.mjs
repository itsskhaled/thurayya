/**
 * Remove leftover ###...### markers from an earlier bulk class-rename.
 *
 * The rename wrapped each replacement in sentinels to avoid chained
 * substitutions, then unwrapped them — but a few survived, leaving class names
 * like "###text-bone/62###" that Tailwind never emits, so the colour silently
 * fell back to inherit.
 */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(jsx?|css)$/.test(entry.name)) out.push(full);
  }
  return out;
}

let fixed = 0;
for (const file of [...walk("components"), ...walk("app"), ...walk("lib")]) {
  const before = readFileSync(file, "utf8");
  const after = before.replace(/###([^#]+)###/g, "$1");
  if (after !== before) {
    writeFileSync(file, after, "utf8");
    fixed += 1;
    console.log(`fixed: ${file}`);
  }
}
console.log(`${fixed} file(s) cleaned`);
