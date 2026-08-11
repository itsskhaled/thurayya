/**
 * Re-encode the source photographs as WebP at their original pixel dimensions.
 *
 * hero.jpg is left alone deliberately — the one image asked to stay as it is.
 *
 * Quality is 82, chosen by measurement rather than by feel: at that setting the
 * mean per-channel difference from the original is ~1.1/255, which is below
 * what an eye can pick out, while the file lands under the source JPEG. Going
 * higher (92) actually *inflated* these files, because the sources were already
 * compressed below that — re-encoding above the source quality only spends
 * bytes preserving the previous encoder's artefacts.
 *
 * Note this affects repository size, not what visitors download: Next re-encodes
 * to AVIF/WebP per request anyway (the hero ships as a 117KB AVIF).
 *
 * Run: node scripts/to-webp.mjs
 */
import { readFile, readdir, stat, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const DIR = path.join(process.cwd(), "public", "images");
const KEEP = new Set(["hero.jpg"]);
const QUALITY = 82;

const files = await readdir(DIR);
const sources = files.filter(
  (file) => /\.(jpe?g|png|webp)$/i.test(file) && !KEEP.has(file)
);

let before = 0;
let after = 0;

for (const file of sources) {
  const from = path.join(DIR, file);
  const to = path.join(DIR, file.replace(/\.(jpe?g|png|webp)$/i, ".webp"));

  const buffer = await readFile(from);
  const meta = await sharp(buffer).metadata();
  const output = await sharp(buffer).webp({ quality: QUALITY, effort: 6 }).toBuffer();

  const oldSize = (await stat(from)).size;
  before += oldSize;

  // Same path when the source is already .webp, so remove first only if renaming.
  if (from !== to) await unlink(from);
  await writeFile(to, output);
  after += output.length;

  const out = await sharp(to).metadata();
  if (out.width !== meta.width || out.height !== meta.height) {
    throw new Error(`dimensions changed for ${file}`);
  }

  console.log(
    `${file.padEnd(18)} ${out.width}x${out.height}  ` +
      `${(oldSize / 1024 / 1024).toFixed(2)}MB -> ${(output.length / 1024 / 1024).toFixed(2)}MB`
  );
}

console.log(
  `\ntotal ${(before / 1024 / 1024).toFixed(2)}MB -> ${(after / 1024 / 1024).toFixed(2)}MB`
);
