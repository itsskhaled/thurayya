"use client";

import Image from "next/image";
import { useRef } from "react";
import CircleCta, { TextCta } from "@/components/ui/CircleCta";
import Marquee from "@/components/ui/Marquee";
import { EVENTS, track } from "@/lib/analytics";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/hooks";
import { useLanguage } from "@/lib/language-context";

/**
 * Hero.
 *
 * Composition: the photograph full-bleed and drifting on scroll, a repeating
 * text strip across the middle, and the conversion pitch on the reading edge
 * (right in Arabic, left in English — handled by logical properties, not by
 * branching on language).
 *
 * Two modes, chosen by whether a photograph exists at /public/images/hero.jpg
 * (resolved on the server in app/page.js):
 *
 *  • Photo present — one frame can't be layer-split cleanly, so it takes the
 *    documented fallback: whole-image parallax plus a slow push-in.
 *  • No photo      — a drawn scene split into three real planes, where the
 *    0.2 / 0.5 / 0.8 speeds actually pay off.
 *
 * A layer at speed s travels at sأ— the page, so it is pushed down by
 * (1 − s) أ— the scroll distance.
 */

const LAYER_SPEED = { bg: 0.2, mid: 0.5, fg: 0.8 };

/* Everything that starts hidden and is revealed by the entry timeline. */
const HERO_COPY =
  "[data-hero-eyebrow], [data-hero-title], [data-hero-body], [data-hero-cta], [data-hero-note], [data-hero-strip]";

export default function Hero({ photo = null }) {
  const { t, isRtl } = useLanguage();
  const root = useRef(null);

  useIsomorphicLayoutEffect(() => {
    const element = root.current;
    if (!element) return;

    // The copy ships with `opacity-0` so it can't flash before the reveal.
    // With reduced motion there is no reveal, so it has to be shown here —
    // otherwise the hero stays permanently blank for those visitors.
    if (prefersReducedMotion()) {
      gsap.set(element.querySelectorAll(HERO_COPY), { opacity: 1, clearProps: "transform" });
      return;
    }

    const context = gsap.context((self) => {
      const q = self.selector;
      const drift = (speed) => () => window.innerHeight * (1 - speed);

      const scrub = {
        trigger: element,
        start: "top top",
        end: "bottom top",
        scrub: 0.6,
        invalidateOnRefresh: true,
      };

      if (photo) {
        // Single frame: drift the whole image and push in slowly.
        gsap.to(q("[data-layer='photo']"), {
          y: drift(LAYER_SPEED.mid),
          ease: "none",
          scrollTrigger: scrub,
        });
        gsap.fromTo(
          q("[data-layer='photo'] img"),
          { scale: 1.08 },
          { scale: 1.2, ease: "none", scrollTrigger: scrub }
        );
      } else {
        gsap.to(q("[data-layer='bg']"), { y: drift(LAYER_SPEED.bg), ease: "none", scrollTrigger: scrub });
        gsap.to(q("[data-layer='mid']"), { y: drift(LAYER_SPEED.mid), ease: "none", scrollTrigger: scrub });
        gsap.to(q("[data-layer='fg']"), { y: drift(LAYER_SPEED.fg), ease: "none", scrollTrigger: scrub });
      }

      // Strip and pitch leave at their own rates — the depth cue between the
      // photograph and the type is what carries the parallax in photo mode.
      gsap.to(q("[data-hero-strip]"), {
        y: -140,
        ease: "none",
        scrollTrigger: { ...scrub, end: "80% top" },
      });
      gsap.to(q("[data-hero-pitch]"), {
        y: -70,
        opacity: 0,
        ease: "none",
        scrollTrigger: { ...scrub, end: "55% top" },
      });

      // Reveals on scroll entry rather than on load, per the brief. At the top
      // of the page that condition is already met, so it plays immediately —
      // but it is genuinely ScrollTrigger-driven.
      gsap
        .timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
        })
        .fromTo(q("[data-hero-strip]"), { opacity: 0 }, { opacity: 1, duration: 1.6 }, 0.1)
        .fromTo(q("[data-hero-eyebrow]"), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 1 }, 0.35)
        .fromTo(
          q("[data-hero-title]"),
          {
            opacity: 0,
            y: 34,
            // Negative vertical insets: the resting clip is larger than the
            // box, so Arabic marks and Latin descenders are never shaved.
            clipPath: isRtl
              ? "inset(-0.45em 0 -0.45em 100%)"
              : "inset(-0.45em 100% -0.45em 0)",
          },
          {
            opacity: 1,
            y: 0,
            clipPath: "inset(-0.45em -0.2em -0.45em -0.2em)",
            duration: 1.4,
          },
          0.5
        )
        .fromTo(q("[data-hero-body]"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1.1 }, 0.8)
        .fromTo(
          q("[data-hero-cta]"),
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 1, stagger: 0.1 },
          1
        )
        .fromTo(q("[data-hero-note]"), { opacity: 0 }, { opacity: 1, duration: 1 }, 1.2);
    }, root);

    return () => context.revert();
  }, [photo, isRtl]);

  return (
    <section
      id="top"
      ref={root}
      className="relative h-[100svh] min-h-[40rem] w-full overflow-hidden bg-clay"
    >
      {/* ── Scenery ── */}
      {photo ? (
        <div
          data-layer="photo"
          className="absolute inset-x-0 -top-[10%] h-[120%] will-change-transform"
        >
          <Image
            src={photo}
            alt=""
            fill
            priority
            sizes="100vw"
            quality={85}
            className="scale-[1.08] object-cover"
          />
        </div>
      ) : (
        <>
          <div data-layer="bg" className="absolute inset-x-0 -top-[12%] h-[124%] will-change-transform">
            <SkyPlane />
          </div>
          <div data-layer="mid" className="absolute inset-x-0 -top-[8%] h-[116%] will-change-transform">
            <BuildingPlane />
          </div>
          <div
            data-layer="fg"
            className="pointer-events-none absolute inset-x-0 -top-[4%] h-[108%] will-change-transform"
          >
            <ForegroundPlane />
          </div>
        </>
      )}

      {/* Legibility wash, held out of the parallax so it never drifts. The
          lower stop is heavy because the pitch band sits on it. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/42 to-ink/55"
      />
      <div aria-hidden="true" className="grain absolute inset-0 opacity-50" />

      {/* The readable heading. The strip repeats it visually, so the strip
          itself is hidden from assistive tech and this carries the semantics. */}
      <h1 className="sr-only">
        {t.brand} — {t.hero.tagline}
      </h1>

      {/* ── Repeating strip, across the middle ──
          Kept on its own horizontal band with nothing else at this height:
          overlapping it with the pitch made the loop read as broken type. */}
      <div
        data-hero-strip
        className="absolute inset-x-0 top-[32%] z-10 -translate-y-1/2 opacity-0 will-change-transform sm:top-[40%]"
      >
        <Marquee
          items={t.hero.marquee}
          duration={30}
          /* Clamped on height as well as width: on a short laptop screen a
             width-only clamp grows the type into the pitch band below. */
          itemClassName="font-display px-[0.35em] text-[clamp(2.5rem,min(11vw,17vh),9.5rem)] leading-none font-light whitespace-nowrap text-bone/90"
          separatorClassName="text-[clamp(1rem,3vw,2.5rem)] text-gilt/70"
        />
      </div>

      {/* ── Pitch band, along the bottom ── */}
      <div className="absolute inset-x-0 bottom-0 z-20">
        <div
          data-hero-pitch
          className="mx-auto max-w-[100rem] px-6 pb-8 sm:px-10 sm:pb-12 lg:px-16 lg:pb-14"
        >
          {/* Meta row: location on the reading edge, scroll cue opposite. */}
          <div
            data-hero-eyebrow
            className="flex items-center justify-between gap-6 border-t border-bone/20 pt-5 opacity-0 sm:pt-6"
          >
            <span className="eyebrow !text-bone/75">{t.hero.eyebrow}</span>
            <span className="hidden items-center gap-3 sm:flex">
              <span className="text-[0.75rem] tracking-[0.3em] text-bone/62 uppercase">
                {t.hero.scroll}
              </span>
              <span aria-hidden="true" className="relative block h-8 w-px overflow-hidden bg-bone/20">
                <span className="absolute inset-x-0 top-0 h-3 animate-[heroCue_2.4s_var(--ease-luxe)_infinite] bg-bone/70" />
              </span>
            </span>
          </div>

          {/* Statement + action, on one editorial line. */}
          <div className="mt-6 grid gap-7 sm:mt-8 lg:grid-cols-12 lg:items-end lg:gap-12">
            <div className="lg:col-span-7">
              <h2
                data-hero-title
                className="font-display text-[clamp(1.5rem,3.7vw,3.1rem)] leading-[1.2] font-light text-balance text-bone opacity-0"
              >
                {t.hero.pitch.title}
              </h2>
              <p
                data-hero-body
                className="mt-4 max-w-xl text-[0.9375rem] leading-[1.75] font-light text-bone/75 opacity-0 sm:mt-5 sm:text-[1.0625rem] sm:leading-[1.85]"
              >
                {t.hero.pitch.body}
              </p>
            </div>

            {/* The two quieter items indent to the label, clearing the disc. */}
            <div className="flex flex-col gap-4 lg:col-span-4 lg:col-start-9 lg:items-start">
              <div
                data-hero-cta
                className="opacity-0"
                onClick={() => track(EVENTS.ctaClick, { from: "hero_primary" })}
              >
                <CircleCta href="#contact" label={t.hero.pitch.ctaPrimary} />
              </div>
              <div
                data-hero-cta
                className="opacity-0 ps-[5.25rem] sm:ps-[6rem]"
                onClick={() => track(EVENTS.ctaClick, { from: "hero_secondary" })}
              >
                <TextCta href="#contact" label={t.hero.pitch.ctaSecondary} />
              </div>
              <p
                data-hero-note
                className="ps-[5.25rem] text-[0.75rem] leading-relaxed tracking-[0.08em] text-bone/62 opacity-0 sm:ps-[6rem]"
              >
                {t.hero.pitch.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Drawn planes ─────────────────────────────────────────────────────────
   The fallback when no photograph is present. Split into three depths on
   purpose: that is what the brief's 0.2 / 0.5 / 0.8 speeds act on.
   ------------------------------------------------------------------------ */

function SkyPlane() {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMax slice"
      className="h-full w-full"
      role="presentation"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9a9585" />
          <stop offset="42%" stopColor="#cbbca2" />
          <stop offset="78%" stopColor="#e6d9c3" />
          <stop offset="100%" stopColor="#f0e7d8" />
        </linearGradient>
        <radialGradient id="hero-sun" cx="72%" cy="64%" r="46%">
          <stop offset="0%" stopColor="#fff4dd" stopOpacity="0.9" />
          <stop offset="60%" stopColor="#f0d9b0" stopOpacity="0.25" />
          <stop offset="100%" stopColor="#f0d9b0" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1600" height="900" fill="url(#hero-sky)" />
      <rect width="1600" height="900" fill="url(#hero-sun)" />

      <path
        d="M0 620 L150 548 L260 590 L400 494 L520 560 L660 470 L790 546 L920 486 L1060 552 L1200 500 L1330 562 L1450 520 L1600 574 L1600 900 L0 900 Z"
        fill="#8f8878"
        opacity="0.18"
      />
      <path
        d="M0 690 L180 612 L320 660 L470 566 L610 640 L760 560 L900 632 L1040 578 L1190 646 L1340 592 L1480 650 L1600 616 L1600 900 L0 900 Z"
        fill="#7d7666"
        opacity="0.3"
      />
    </svg>
  );
}

function BuildingPlane() {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMax slice"
      className="h-full w-full"
      role="presentation"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hero-face" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbf8f2" />
          <stop offset="100%" stopColor="#efe7da" />
        </linearGradient>
        <linearGradient id="hero-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c3b193" />
          <stop offset="100%" stopColor="#a9977a" />
        </linearGradient>
      </defs>

      <path
        d="M0 700 L200 646 L360 688 L520 604 L680 672 L840 598 L1000 664 L1160 612 L1320 676 L1470 630 L1600 682 L1600 900 L0 900 Z"
        fill="#6d6555"
        opacity="0.4"
      />

      <rect x="0" y="742" width="1600" height="158" fill="url(#hero-ground)" />

      <g>
        <rect x="486" y="596" width="470" height="150" fill="url(#hero-face)" />
        <rect x="956" y="648" width="236" height="98" fill="#e6ddcd" />
        <rect x="392" y="664" width="94" height="82" fill="#e0d6c4" />

        <rect x="452" y="586" width="536" height="14" fill="#f7f3ec" />
        <rect x="452" y="600" width="536" height="6" fill="#b7a68c" opacity="0.55" />

        <rect x="520" y="626" width="34" height="96" fill="#4a463d" opacity="0.72" />
        <rect x="580" y="626" width="150" height="96" fill="#5c5749" opacity="0.5" />
        <rect x="756" y="626" width="34" height="96" fill="#4a463d" opacity="0.72" />
        <rect x="820" y="640" width="104" height="82" fill="#5c5749" opacity="0.42" />
        <rect x="1000" y="678" width="120" height="58" fill="#4a463d" opacity="0.55" />

        <rect x="486" y="740" width="470" height="8" fill="#8d7f66" opacity="0.4" />
        <rect x="956" y="740" width="236" height="8" fill="#8d7f66" opacity="0.32" />
      </g>
    </svg>
  );
}

function ForegroundPlane() {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMax slice"
      className="h-full w-full"
      role="presentation"
      aria-hidden="true"
    >
      <g>
        <path
          d="M232 900 L232 690 Q228 640 246 606 L262 606 Q248 648 254 690 L254 900 Z"
          fill="#544c3c"
          opacity="0.9"
        />
        <g fill="#5d6647">
          <ellipse cx="243" cy="586" rx="118" ry="74" opacity="0.92" />
          <ellipse cx="150" cy="618" rx="76" ry="48" opacity="0.85" />
          <ellipse cx="330" cy="614" rx="88" ry="52" opacity="0.88" />
          <ellipse cx="212" cy="536" rx="72" ry="44" opacity="0.8" />
        </g>
        <g fill="#6f7752" opacity="0.55">
          <ellipse cx="286" cy="560" rx="52" ry="32" />
          <ellipse cx="176" cy="566" rx="44" ry="28" />
        </g>

        <g fill="#4c5439" opacity="0.7">
          <ellipse cx="1452" cy="654" rx="96" ry="58" />
          <ellipse cx="1546" cy="676" rx="74" ry="44" />
        </g>
        <rect x="1446" y="700" width="9" height="200" fill="#4a422f" opacity="0.75" />
      </g>

      <g>
        <rect x="0" y="792" width="1600" height="108" fill="#f7f3ec" opacity="0.09" />
        <rect x="0" y="786" width="1600" height="7" fill="#f7f3ec" opacity="0.5" />
        <rect x="0" y="896" width="1600" height="4" fill="#3d372c" opacity="0.35" />
        <g fill="#f7f3ec" opacity="0.22">
          {Array.from({ length: 13 }, (_, index) => (
            <rect key={index} x={44 + index * 126} y="792" width="5" height="108" />
          ))}
        </g>
      </g>
    </svg>
  );
}
