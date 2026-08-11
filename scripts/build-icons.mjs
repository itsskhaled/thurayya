/**
 * Rasterise app/icon.svg into the formats browsers still ask for.
 *
 * Modern browsers take the SVG, but Safari wants a PNG apple-touch icon and
 * Windows/legacy still request favicon.ico — and Next's default favicon.ico is
 * the Next.js logo, so leaving it in place ships someone else's brand.
 *
 * sharp cannot write .ico, so the container is assembled by hand. Since Vista
 * an ICO may embed PNG payloads directly, which keeps this to a header, one
 * directory entry per size, and the PNG bytes.
 *
 * Run: node scripts/build-icons.mjs
 */
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const APP = path.join(process.cwd(), "app");
const svg = await readFile(path.join(APP, "icon.svg"));

const render = (size) =>
  sharp(svg, { density: 384 }).resize(size, size).png({ compressionLevel: 9 }).toBuffer();

/* ── apple-touch icon ──
   Safari composites it on its own background, so it must not be transparent —
   the SVG already carries an opaque plate. */
const apple = await render(180);
await writeFile(path.join(APP, "apple-icon.png"), apple);

/* ── favicon.ico ── */
const SIZES = [16, 32, 48];
const images = await Promise.all(SIZES.map(render));

const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0); // reserved
header.writeUInt16LE(1, 2); // 1 = icon
header.writeUInt16LE(images.length, 4);

let offset = 6 + images.length * 16;
const entries = images.map((image, index) => {
  const entry = Buffer.alloc(16);
  const size = SIZES[index];
  entry.writeUInt8(size === 256 ? 0 : size, 0); // width
  entry.writeUInt8(size === 256 ? 0 : size, 1); // height
  entry.writeUInt8(0, 2); // palette size — 0 for truecolour
  entry.writeUInt8(0, 3); // reserved
  entry.writeUInt16LE(1, 4); // colour planes
  entry.writeUInt16LE(32, 6); // bits per pixel
  entry.writeUInt32LE(image.length, 8);
  entry.writeUInt32LE(offset, 12);
  offset += image.length;
  return entry;
});

await writeFile(
  path.join(APP, "favicon.ico"),
  Buffer.concat([header, ...entries, ...images])
);

const report = images
  .map((image, index) => `${SIZES[index]}px ${(image.length / 1024).toFixed(1)}KB`)
  .join(", ");

console.log(`favicon.ico   ${report}`);
console.log(`apple-icon.png 180px ${(apple.length / 1024).toFixed(1)}KB`);
