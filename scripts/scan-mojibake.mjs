/** Walk the source tree and report any mojibake or UTF-8 BOM. */
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

/* Windows-1252 mis-readings of common UTF-8 lead bytes. `أ` is in here because
   a stray "1000×640" survived an earlier pass as "1000أ—640" — the first
   version of this pattern only looked for Latin-1 artefacts and walked past it. */
const PATTERN = /Ã|â€|â”|Ø|Ù|أ—|Â|Å|Ð/g;

function walk(dir, out = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (/\.(jsx?|css|mjs)$/.test(entry.name)) out.push(full);
  }
  return out;
}

const files = ["components", "app", "lib"].flatMap((dir) => walk(dir));
let bad = 0;

for (const file of files) {
  const buffer = readFileSync(file);
  const hits = (buffer.toString("utf8").match(PATTERN) || []).length;
  const bom = buffer[0] === 0xef && buffer[1] === 0xbb && buffer[2] === 0xbf;
  if (hits || bom) {
    console.log(`${String(hits).padStart(4)} ${bom ? "BOM" : "   "} ${file}`);
    bad += 1;
  }
}

console.log(bad === 0 ? "CLEAN — no mojibake, no BOM" : `${bad} file(s) still affected`);
