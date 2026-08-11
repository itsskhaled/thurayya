import { existsSync } from "node:fs";
import path from "node:path";

import Amenities from "@/components/sections/Amenities";
import Contact from "@/components/sections/Contact";
import Gallery from "@/components/sections/Gallery";
import Hero from "@/components/sections/Hero";
import Masterplan from "@/components/sections/Masterplan";
import Residences from "@/components/sections/Residences";
import Vision from "@/components/sections/Vision";
import Footer from "@/components/ui/Footer";
import Nav from "@/components/ui/Nav";
import { MotionRoot } from "@/components/ui/Reveal";

/**
 * Photographs are optional. Drop a file at public/images/<name>.jpg and it
 * takes over from the drawn artwork automatically — checked here, on the
 * server, so the client never has to probe for a 404.
 */
function findPhoto(name) {
  const found = ["jpg", "jpeg", "webp", "avif", "png"]
    .map((extension) => `${name}.${extension}`)
    .find((file) => existsSync(path.join(process.cwd(), "public", "images", file)));
  return found ? `/images/${found}` : null;
}

/** Numbered slot: residence-1 … residence-4, and so on. */
function findPhotoSet(name, count) {
  return Array.from({ length: count }, (_, index) => findPhoto(`${name}-${index + 1}`));
}

export default function Page() {
  const heroPhoto = findPhoto("hero");
  const masterplanPhoto = findPhoto("masterplan");
  const residencePhotos = findPhotoSet("residence", 4);
  const galleryPhotos = findPhotoSet("gallery", 6);
  const materialPhotos = findPhotoSet("material", 3);

  return (
    <MotionRoot>
      <Nav />
      <main>
        <Hero photo={heroPhoto} />
        <Vision photos={materialPhotos} />
        <Masterplan photo={masterplanPhoto} />
        <Residences photos={residencePhotos} />
        <Amenities />
        <Gallery photos={galleryPhotos} />
        <Contact />
      </main>
      <Footer />
    </MotionRoot>
  );
}
