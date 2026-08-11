"use client";

import { gsap } from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Register plugins exactly once. Importing this module from any client
 * component guarantees the plugins are ready before effects run.
 */
if (typeof window !== "undefined" && !gsap.core.globals().ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger, Flip, ScrollToPlugin);
  // Same feel everywhere: slow-out, no bounce.
  gsap.defaults({ ease: "power3.out" });
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Height of the fixed header, so a target never lands underneath it. */
export const SCROLL_OFFSET = 88;

/**
 * Smooth-scroll to an in-page target with GSAP.
 *
 * `autoKill` lets the visitor take control back the moment they touch the
 * wheel mid-flight, which is the difference between assistive and obnoxious.
 */
export function scrollToSection(target, { duration = 1.15 } = {}) {
  gsap.to(window, {
    duration: prefersReducedMotion() ? 0 : duration,
    ease: "power3.inOut",
    scrollTo: { y: target, offsetY: SCROLL_OFFSET, autoKill: true },
  });
}

export { gsap, ScrollTrigger, Flip };
