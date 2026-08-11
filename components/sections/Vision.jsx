"use client";

import { useRef, useState } from "react";
import MaterialSwatch from "@/components/ui/MaterialSwatch";
import Reveal from "@/components/ui/Reveal";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/hooks";
import { useLanguage } from "@/lib/language-context";
import { cn, escapeRegExp } from "@/lib/utils";

/**
 * Splits a paragraph on the material terms and hands each match to
 * `renderTerm`. The terms live in content.js and must appear verbatim in the
 * body copy — that keeps the prose a single readable string for translators
 * instead of a pile of fragments.
 */
function splitOnTerms(text, materials, renderTerm) {
  if (materials.length === 0) return text;
  const pattern = new RegExp(`(${materials.map((m) => escapeRegExp(m.term)).join("|")})`, "g");

  return text.split(pattern).map((part, index) => {
    const match = materials.findIndex((m) => m.term === part);
    return match === -1 ? part : renderTerm(part, match, index);
  });
}

export default function Vision({ photos = [] }) {
  const { t, isRtl } = useLanguage();
  const root = useRef(null);
  const preview = useRef(null);
  const follow = useRef(null);
  const [active, setActive] = useState(null);

  const materials = t.vision.materials;

  // The vertical rule draws itself down the column as the section passes.
  useIsomorphicLayoutEffect(() => {
    if (!root.current || prefersReducedMotion()) return;

    const context = gsap.context((self) => {
      gsap.fromTo(
        self.selector("[data-rule]"),
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top 70%",
            end: "bottom 70%",
            scrub: 0.5,
          },
        }
      );
    }, root);

    return () => context.revert();
  }, [isRtl]);

  // Cursor follow. Driven straight by GSAP rather than React state so the
  // pointer move never triggers a render.
  useIsomorphicLayoutEffect(() => {
    const element = preview.current;
    if (!element) return;

    // Touch and pen have no hover state; the preview would just get stuck.
    if (!window.matchMedia("(hover: hover)").matches) return;

    const lag = prefersReducedMotion() ? 0 : 0.5;
    const xTo = gsap.quickTo(element, "x", { duration: lag, ease: "power3" });
    const yTo = gsap.quickTo(element, "y", { duration: lag, ease: "power3" });
    follow.current = { xTo, yTo };

    const onMove = (event) => {
      xTo(event.clientX);
      yTo(event.clientY);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      follow.current = null;
    };
  }, []);

  // Show/hide follows the active term.
  useIsomorphicLayoutEffect(() => {
    const element = preview.current;
    if (!element) return;

    gsap.to(element, {
      autoAlpha: active === null ? 0 : 1,
      scale: active === null ? 0.9 : 1,
      duration: active === null ? 0.35 : 0.55,
      ease: "power3.out",
    });
  }, [active]);

  /* Keyboard users get the same preview, parked on the word itself. */
  const showAt = (index, element) => {
    if (follow.current && element) {
      const box = element.getBoundingClientRect();
      follow.current.xTo(box.left + box.width / 2);
      follow.current.yTo(box.top);
    }
    setActive(index);
  };

  const renderTerm = (term, materialIndex, key) => (
    <button
      key={`${materialIndex}-${key}`}
      type="button"
      /* A button because it is focusable and reveals content on demand — but
         it stays inline in the sentence and never looks like a control. */
      className={cn(
        "group relative inline cursor-help text-start font-[inherit] text-ink",
        "transition-colors duration-500 hover:text-olive-deep focus-visible:text-olive-deep"
      )}
      onPointerEnter={() => setActive(materialIndex)}
      onPointerLeave={() => setActive(null)}
      onFocus={(event) => showAt(materialIndex, event.currentTarget)}
      onBlur={() => setActive(null)}
      aria-describedby="vision-material-preview"
    >
      {term}
      <span
        aria-hidden="true"
        className={cn(
          "absolute -bottom-0.5 inset-x-0 h-px bg-clay",
          "transition-colors duration-500 group-hover:bg-olive group-focus-visible:bg-olive"
        )}
      />
    </button>
  );

  return (
    <section
      id="vision"
      ref={root}
      className="relative bg-bone px-6 py-28 sm:px-10 sm:py-36 lg:px-16 lg:py-44"
    >
      <div className="mx-auto grid max-w-[100rem] gap-14 lg:grid-cols-12 lg:gap-20">
        <div className="lg:col-span-5">
          <Reveal as="div" duration={0.9} distance={14} className="flex items-center gap-4">
            <span className="eyebrow">{t.vision.eyebrow}</span>
            <span aria-hidden="true" className="hairline h-px w-16" />
          </Reveal>

          <Reveal
            as="h2"
            variant="mask"
            delay={0.08}
            className="font-display mt-6 text-[clamp(2.25rem,5.5vw,4.25rem)] font-light text-balance text-ink"
          >
            {t.vision.title}
          </Reveal>

          {/* Quiet affordance — the underlines alone don't say "try me". */}
          <Reveal
            as="p"
            delay={0.16}
            className="mt-8 hidden items-center gap-3 text-[0.8125rem] tracking-[0.2em] text-stone uppercase lg:flex"
          >
            <span aria-hidden="true" className="h-px w-6 bg-clay" />
            {t.vision.materialsHint}
          </Reveal>
        </div>

        <div className="relative lg:col-span-6 lg:col-start-7">
          {/* Hairline rule that scrubs open alongside the copy. */}
          <span
            data-rule
            aria-hidden="true"
            className="absolute -start-8 top-2 hidden h-[calc(100%-1rem)] w-px origin-top bg-clay/60 lg:block"
          />

          <div className="space-y-7">
            {t.vision.body.map((paragraph, index) => (
              <Reveal
                key={index}
                as="p"
                delay={index * 0.1}
                className="text-[1.0625rem] leading-[2.05] font-light text-ink-soft sm:text-[1.125rem]"
              >
                {splitOnTerms(paragraph, materials, renderTerm)}
              </Reveal>
            ))}
          </div>

          <Reveal as="figure" delay={0.12} className="mt-16">
            <blockquote className="font-display border-s-2 border-olive ps-7 text-[clamp(1.4rem,2.6vw,2rem)] leading-[1.6] font-light text-balance text-olive-deep">
              {t.vision.pull}
            </blockquote>
            <figcaption className="mt-6 ps-7 text-[0.8125rem] tracking-[0.22em] text-stone uppercase">
              {t.vision.signature}
            </figcaption>
          </Reveal>
        </div>
      </div>

      {/* ── Cursor preview ──
          Fixed and physically positioned: the follow math is in client
          coordinates, so `left/top` must not flip with direction. */}
      <div
        ref={preview}
        id="vision-material-preview"
        className="pointer-events-none fixed top-0 left-0 z-40 opacity-0"
        aria-live="polite"
      >
        <div className="relative -translate-x-1/2 -translate-y-[115%]">
          <div className="relative h-[15rem] w-[11rem] overflow-hidden shadow-[0_18px_50px_-20px_rgba(29,27,24,0.55)]">
            {materials.map((material, index) => (
              <div
                key={material.term}
                className={cn(
                  "absolute inset-0 transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  index === active ? "opacity-100" : "opacity-0"
                )}
              >
                <MaterialSwatch index={index} src={photos[index]} alt={material.label} />
              </div>
            ))}
          </div>

          <p className="mt-3 text-center text-[0.8125rem] tracking-[0.18em] text-stone uppercase">
            {active === null ? "" : materials[active].label}
          </p>
          <p className="mt-1 text-center text-[0.75rem] font-light text-stone-soft">
            {active === null ? "" : materials[active].note}
          </p>
        </div>
      </div>
    </section>
  );
}
