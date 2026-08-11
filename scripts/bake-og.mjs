/**
 * Render the OG card once and store it as a static JPEG.
 *
 * `next/og` composes the card correctly — right fonts, right layout — but only
 * ever emits PNG, and a PNG of a photograph is ~1.2MB. WhatsApp commonly drops
 * previews well below that, and WhatsApp is how this link will mostly travel.
 *
 * So the dynamic route does the drawing, this bakes the result to a JPEG, and
 * the app ships `app/opengraph-image.jpg` as a static asset. The card only
 * changes when the hero or the wording changes, so generating it per-request
 * bought nothing anyway.
 *
 * Run with the dev server up:  node scripts/bake-og.mjs
 */
import { writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SOURCE = process.env.OG_SOURCE ?? "http://localhost:3000/opengraph-image";
const OUT = path.join(process.cwd(), "app", "opengraph-image.jpg");

const response = await fetch(SOURCE);
if (!response.ok) throw new Error(`${SOURCE} -> ${response.status}`);

const png = Buffer.from(await response.arrayBuffer());
const jpeg = await sharp(png).jpeg({ quality: 86, progressive: true }).toBuffer();

await writeFile(OUT, jpeg);

const meta = await sharp(jpeg).metadata();
console.log(
  `${meta.width}x${meta.height}  ` +
    `${(png.length / 1024).toFixed(0)}KB PNG -> ${(jpeg.length / 1024).toFixed(0)}KB JPEG`
);
console.log(`written ${OUT}`);
