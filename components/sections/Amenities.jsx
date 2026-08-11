"use client";

import { useRef } from "react";
import AmenityGlyph from "@/components/ui/AmenityGlyph";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/hooks";
import { useLanguage } from "@/lib/language-context";
import { localizeDigits } from "@/lib/utils";

/**
 * Amenities.
 *
 * No photography here, by design. The page already speaks in drawn plans, so
 * each facility is a hairline section drawing that draws itself as its row
 * arrives — a few kilobytes of SVG instead of several hundred of JPEG, and a
 * motion the rest of the page doesn't already use.
 *
 * Every amenity is anchored to a hard figure. In luxury property the number is
 * the claim: "300 trees" and "50 metres" do work that an adjective can't.
 */

/** Shapes that can report a length for the draw-on. */
const GEOMETRY = "path, circle, rect, ellipse, line, polyline, polygon";

export default function Amenities() {
  const { t, lang } = useLanguage();
  const root = useRef(null);

  const items = t.amenities.items;

  useIsomorphicLayoutEffect(() => {
    const element = root.current;
    if (!element || prefersReducedMotion()) return;

    const context = gsap.context((self) => {
      self.selector("[data-row]").forEach((row) => {
        const shapes = [...row.querySelectorAll(GEOMETRY)].filter((shape) => {
          // Zero-length shapes would end up with `dasharray: 0` and vanish.
          const length = shape.getTotalLength?.() ?? 0;
          return length > 0;
        });
        if (shapes.length === 0) return;

        const trigger = { trigger: row, start: "top 82%", once: true };

        // Each shape is dashed by exactly its own length, so offsetting by the
        // same amount hides it completely and animating to 0 draws it on.
        gsap.set(shapes, {
          strokeDasharray: (index, shape) => shape.getTotalLength(),
          strokeDashoffset: (index, shape) => shape.getTotalLength(),
        });

        gsap.to(shapes, {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: "power2.out",
          stagger: 0.045,
          scrollTrigger: trigger,
        });
      });
    }, root);

    return () => context.revert();
  }, [lang]);

  return (
    <section
      id="amenities"
      ref={root}
      className="relative overflow-hidden bg-ink px-6 py-28 text-bone sm:px-10 sm:py-36 lg:px-16 lg:py-44"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.5]"
        style={{
          backgroundImage:
            "radial-gradient(60rem 40rem at 78% 6%, rgba(169,137,85,0.2), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-[100rem]">
        <SectionHeading
          eyebrow={t.amenities.eyebrow}
          title={t.amenities.title}
          body={t.amenities.body}
          tone="light"
        />

        <Reveal
          as="p"
          delay={0.2}
          className="mt-8 text-[0.8125rem] tracking-[0.2em] text-bone/52 uppercase"
        >
          {t.amenities.drawingNote}
        </Reveal>

        <div className="mt-16 lg:mt-20">
          {items.map((item, index) => (
            <article
              key={item.name}
              data-row
              className="group grid items-center gap-y-6 border-t border-bone/15 py-10 transition-colors duration-700 hover:border-bone/40 sm:gap-x-10 lg:grid-cols-12 lg:gap-x-14 lg:py-12"
            >
              {/* Drawing */}
              <div className="lg:col-span-3">
                <div className="h-24 w-full max-w-[13rem] text-bone/62 transition-colors duration-700 group-hover:text-bone/80 sm:h-28">
                  <AmenityGlyph index={index} />
                </div>
              </div>

              {/* Figure and name */}
              <div className="lg:col-span-4">
                <div className="flex items-baseline gap-4">
                  <span className="font-display text-xs text-gilt/70">
                    {localizeDigits(String(index + 1).padStart(2, "0"), lang)}
                  </span>
                  <span className="text-[0.8125rem] tracking-[0.2em] text-bone/62 uppercase">
                    {item.meta}
                  </span>
                </div>
                <h3 className="font-display mt-3 text-[clamp(1.5rem,2.6vw,2.125rem)] leading-tight font-light text-balance text-bone">
                  {item.name}
                </h3>
              </div>

              {/* Detail */}
              <p className="text-[0.9375rem] leading-[2] font-light text-bone/72 transition-colors duration-700 group-hover:text-bone/75 lg:col-span-5">
                {item.note}
              </p>
            </article>
          ))}
          <div aria-hidden="true" className="border-t border-bone/15" />
        </div>
      </div>
    </section>
  );
}
