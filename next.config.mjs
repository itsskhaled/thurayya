import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  // A stray package-lock.json sits in the parent folder; pin the root so
  // Turbopack doesn't walk up out of the project looking for one.
  turbopack: {
    root: projectRoot,
  },
  images: {
    // v16 restricts `quality` to this allowlist (default [75]) — without 85
    // listed, the hero's quality prop silently snaps down to 75.
    qualities: [75, 85],
    // The hero source is a 3.3MB 6000×4000 frame; AVIF cuts it hard, with
    // WebP for browsers that can't take it.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
