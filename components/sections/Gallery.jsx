"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import Plate from "@/components/ui/Plate";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { EVENTS, track } from "@/lib/analytics";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/hooks";
import { useLanguage } from "@/lib/language-context";
import { cn, localizeDigits } from "@/lib/utils";

/* Deliberately uneven: a gallery on a rail, not a grid of equal boxes. */
const LAYOUT = [
  { span: "lg:col-span-7", aspect: "aspect-[4/3]", drift: 8 },
  /* The olive trunk sits low in this frame under a band of dark conifers and
     hard blue sky — both off-palette. Pinning the crop to the very bottom
     keeps the trunk and drops as much of the treeline as the aspect allows. */
  { span: "lg:col-span-5 lg:mt-24", aspect: "aspect-[3/4]", drift: -6, focus: "50% 100%" },
  { span: "lg:col-span-5", aspect: "aspect-[3/4]", drift: -5 },
  { span: "lg:col-span-7 lg:mt-20", aspect: "aspect-[4/3]", drift: 7 },
  { span: "lg:col-span-7", aspect: "aspect-[16/10]", drift: 6 },
  { span: "lg:col-span-5 lg:mt-16", aspect: "aspect-[4/5]", drift: -7 },
];

/**
 * Gallery.
 *
 * Clicking a plate flies it up to full screen from exactly where it sits.
 *
 * The viewer is a direct child of the section on purpose. The first attempt
 * enlarged the plate in place, but the reveal wrapper carries
 * `will-change: transform`, and that makes an element a containing block for
 * `position: fixed` descendants — so "fullscreen" resolved to the size of the
 * grid cell and nothing appeared to happen. Anything meant to be measured
 * against the viewport has to sit outside the animated wrappers.
 */
export default function Gallery({ photos = [] }) {
  const { t, lang, isRtl } = useLanguage();
  const root = useRef(null);
  const thumbs = useRef([]);
  const viewer = useRef(null);
  const restoreFocus = useRef(null);
  const closeButton = useRef(null);

  const [openIndex, setOpenIndex] = useState(null);
  const isOpen = openIndex !== null;
  const plates = t.gallery.plates;

  /* ── Drift on the closed mosaic ── */
  useIsomorphicLayoutEffect(() => {
    if (!root.current || prefersReducedMotion()) return;

    const context = gsap.context((self) => {
      self.selector("[data-drift]").forEach((element) => {
        const amount = Number(element.dataset.drift);
        gsap.fromTo(
          element,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: {
              trigger: element.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          }
        );
      });
    }, root);

    return () => context.revert();
  }, []);

  /* ── Fly the viewer out of the thumbnail it came from ──
     The transform is derived from the two measured rectangles rather than
     handed to a plugin, so the flight path is predictable at any size. */
  useIsomorphicLayoutEffect(() => {
    if (openIndex === null) return;
    const element = viewer.current;
    const thumb = thumbs.current[openIndex];
    if (!element) return;

    if (prefersReducedMotion() || !thumb) {
      gsap.set(element, { autoAlpha: 1, x: 0, y: 0, scaleX: 1, scaleY: 1 });
      return;
    }

    const from = thumb.getBoundingClientRect();
    const to = element.getBoundingClientRect();

    const tween = gsap.fromTo(
      element,
      {
        autoAlpha: 1,
        x: from.left + from.width / 2 - (to.left + to.width / 2),
        y: from.top + from.height / 2 - (to.top + to.height / 2),
        scaleX: from.width / to.width,
        scaleY: from.height / to.height,
      },
      { x: 0, y: 0, scaleX: 1, scaleY: 1, duration: 0.75, ease: "power3.inOut" }
    );

    return () => tween.kill();
  }, [openIndex]);

  const open = (index, event) => {
    restoreFocus.current = event?.currentTarget ?? null;
    track(EVENTS.galleryOpen, { plate: index + 1 });
    setOpenIndex(index);
  };

  const close = useCallback(() => {
    const element = viewer.current;
    if (!element || prefersReducedMotion()) {
      setOpenIndex(null);
      return;
    }
    gsap.to(element, {
      autoAlpha: 0,
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => setOpenIndex(null),
    });
  }, []);

  const step = useCallback(
    (delta) =>
      setOpenIndex((current) => (current + delta + plates.length) % plates.length),
    [plates.length]
  );

  /* ── Viewer plumbing ── */
  useEffect(() => {
    if (!isOpen) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();

    const onKey = (event) => {
      if (event.key === "Escape") close();
      // Arrows are physical; "next" follows the reading direction.
      if (event.key === "ArrowRight") step(isRtl ? -1 : 1);
      if (event.key === "ArrowLeft") step(isRtl ? 1 : -1);
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
      restoreFocus.current?.focus();
    };
  }, [isOpen, close, step, isRtl]);

  const current = isOpen ? plates[openIndex] : null;

  return (
    <section
      id="gallery"
      ref={root}
      className="relative bg-bone px-6 py-28 sm:px-10 sm:py-36 lg:px-16 lg:py-44"
    >
      <div className="mx-auto max-w-[100rem]">
        <SectionHeading
          eyebrow={t.gallery.eyebrow}
          title={t.gallery.title}
          body={t.gallery.body}
          align="center"
        />

        <div className="mt-20 grid gap-x-8 gap-y-16 lg:mt-24 lg:grid-cols-12 lg:gap-x-12">
          {plates.map((plate, index) => {
            const layout = LAYOUT[index % LAYOUT.length];
            return (
              <Reveal
                key={plate.caption}
                as="figure"
                variant="fade"
                duration={1.3}
                className={cn("group", layout.span)}
              >
                <div className={cn("relative w-full", layout.aspect)}>
                  <button
                    type="button"
                    ref={(node) => {
                      thumbs.current[index] = node;
                    }}
                    onClick={(event) => open(index, event)}
                    aria-label={`${plate.caption} — ${t.gallery.openHint}`}
                    className="absolute inset-0 cursor-zoom-in overflow-hidden"
                  >
                    <Plate
                      data-drift={layout.drift}
                      index={index}
                      src={photos[index]}
                      alt={plate.caption}
                      focus={layout.focus}
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      className="absolute inset-x-0 -top-[8%] h-[116%] will-change-transform"
                    />
                  </button>
                </div>

                <figcaption className="mt-5 flex items-baseline justify-between gap-6 border-t border-clay/40 pt-4">
                  <span className="text-[0.9375rem] font-light text-ink-soft">
                    {plate.caption}
                  </span>
                  <span className="text-[0.8125rem] tracking-[0.16em] whitespace-nowrap text-stone uppercase">
                    {plate.meta}
                  </span>
                </figcaption>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* ── Viewer ── direct child of the section: no transformed ancestor. */}
      <div
        className={cn(
          "fixed inset-0 z-[80] bg-ink transition-opacity duration-500",
          isOpen ? "opacity-95" : "pointer-events-none opacity-0"
        )}
        onClick={close}
        aria-hidden="true"
      />

      {isOpen ? (
        <>
          <div
            ref={viewer}
            className="pointer-events-none fixed inset-4 z-[85] origin-center overflow-hidden opacity-0 sm:inset-8 lg:inset-14"
          >
            {photos[openIndex] ? (
              <Image
                src={photos[openIndex]}
                alt={current.caption}
                fill
                sizes="100vw"
                quality={85}
                className="object-contain"
              />
            ) : (
              <Plate index={openIndex} className="h-full w-full" />
            )}
          </div>

          <div
            role="dialog"
            aria-modal="true"
            aria-label={current.caption}
            className="pointer-events-none fixed inset-0 z-[90] flex flex-col justify-between p-5 sm:p-8"
          >
            <div className="pointer-events-auto flex items-start justify-between gap-6">
              <p className="font-display text-sm text-bone/70">
                {localizeDigits(String(openIndex + 1).padStart(2, "0"), lang)}
                <span className="mx-2 text-bone/68">/</span>
                {localizeDigits(String(plates.length).padStart(2, "0"), lang)}
              </p>

              <button
                ref={closeButton}
                type="button"
                onClick={close}
                className="text-[0.75rem] tracking-[0.2em] text-bone/70 uppercase transition-colors duration-500 hover:text-bone"
              >
                {t.gallery.close} ✕
              </button>
            </div>

            <div className="pointer-events-auto flex items-end justify-between gap-6">
              <div>
                <p className="font-display text-[clamp(1.125rem,2.4vw,1.75rem)] font-light text-bone">
                  {current.caption}
                </p>
                <p className="mt-2 text-[0.8125rem] tracking-[0.18em] text-bone/62 uppercase">
                  {current.meta}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => step(isRtl ? 1 : -1)}
                  aria-label={t.gallery.previous}
                  className="grid h-12 w-12 place-items-center rounded-full border border-bone/30 text-bone/70 transition-colors duration-500 hover:border-bone hover:text-bone"
                >
                  <span className="block rotate-180">→</span>
                </button>
                <button
                  type="button"
                  onClick={() => step(isRtl ? -1 : 1)}
                  aria-label={t.gallery.next}
                  className="grid h-12 w-12 place-items-center rounded-full border border-bone/30 text-bone/70 transition-colors duration-500 hover:border-bone hover:text-bone"
                >
                  <span className="block">→</span>
                </button>
              </div>
            </div>
          </div>
        </>
      ) : null}
    </section>
  );
}
