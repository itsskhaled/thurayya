"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion, scrollToSection } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/hooks";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

/* How far the mask's resting clip sits outside the text box, so ascenders,
   Arabic marks and descenders are never cut. */
const MASK_BLEED = "-0.45em";
const MASK_SIDE = "-0.2em";

/**
 * Scroll-entry reveal. The element is hidden by `[data-reveal]` in globals.css
 * until this effect animates it in, so there is no flash of unstyled content.
 *
 * variant:
 *   "up"      — rises and fades (default)
 *   "fade"    — fades only, for large imagery
 *   "mask"    — clip-path wipe from the reading edge, for display headings
 *   "stagger" — animates direct children in sequence
 */
export default function Reveal({
  as: Tag = "div",
  variant = "up",
  delay = 0,
  duration = 1.1,
  distance = 28,
  stagger = 0.09,
  start = "top 85%",
  className,
  children,
  ...rest
}) {
  const ref = useRef(null);
  const { isRtl } = useLanguage();

  useIsomorphicLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    if (prefersReducedMotion()) {
      gsap.set(element, { clearProps: "all", opacity: 1 });
      return;
    }

    const context = gsap.context(() => {
      const targets = variant === "stagger" ? Array.from(element.children) : element;

      const from = { opacity: 0 };
      const to = { opacity: 1, duration, delay, ease: "power3.out" };

      if (variant === "up" || variant === "stagger") {
        from.y = distance;
        to.y = 0;
      }

      if (variant === "mask") {
        /* The wipe starts at the reading edge so it runs correctly in both
           directions.

           The vertical insets are negative on purpose. `inset(0)` cuts exactly
           at the box, which shaves Arabic marks sitting above the line and
           Latin descenders below it — so the resting state is deliberately
           *larger* than the element and can never clip. Relying on an
           `onComplete` to strip the clip-path instead would leave the text
           sliced whenever the tween is interrupted. */
        from.clipPath = isRtl
          ? `inset(${MASK_BLEED} 0 ${MASK_BLEED} 100%)`
          : `inset(${MASK_BLEED} 100% ${MASK_BLEED} 0)`;
        from.y = distance * 0.5;
        to.clipPath = `inset(${MASK_BLEED} ${MASK_SIDE} ${MASK_BLEED} ${MASK_SIDE})`;
        to.y = 0;
        to.duration = duration * 1.2;
      }

      if (variant === "stagger") to.stagger = stagger;

      gsap.fromTo(targets, from, {
        ...to,
        scrollTrigger: { trigger: element, start, once: true },
      });
    }, ref);

    return () => context.revert();
  }, [variant, delay, duration, distance, stagger, start, isRtl]);

  return (
    <Tag ref={ref} data-reveal className={cn(className)} {...rest}>
      {children}
    </Tag>
  );
}

/**
 * Mounted once at the page root. Flips on the CSS that hides reveal targets
 * (so no-JS visitors still see everything) and keeps ScrollTrigger's cached
 * measurements honest when the language swap changes layout height.
 */
export function MotionRoot({ children }) {
  const { lang } = useLanguage();

  useIsomorphicLayoutEffect(() => {
    document.documentElement.classList.add("js-ready");
    // CSS smooth scrolling would fight GSAP for control of the scroll
    // position; the handler below owns it now.
    document.documentElement.style.scrollBehavior = "auto";
  }, []);

  /* One delegated handler for every in-page anchor on the page, rather than a
     click prop on each of the ~20 links. Modifier clicks and new-tab clicks
     are left alone so the links still behave like links.

     The hash is deliberately never written to the address bar. It stays in the
     `href` because that is what makes these real links — keyboard-focusable,
     announced as navigation, and still working if the JavaScript never
     arrives — but the travel itself is GSAP's, and a URL that ends in
     `#residences` on a single-page site is just litter the visitor has to
     clear before sharing. */
  useIsomorphicLayoutEffect(() => {
    const onClick = (event) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const link = event.target.closest?.('a[href^="#"]');
      if (!link) return;

      const id = link.getAttribute("href").slice(1);
      const target = id ? document.getElementById(id) : null;
      if (!target) return;

      event.preventDefault();
      scrollToSection(target);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  /* Someone may still arrive on a link that carries a hash — an old share, or
     a browser restoring the last URL. Honour it with the same motion, then
     strip it so the address bar matches every other route into the page. */
  useIsomorphicLayoutEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;

    const target = document.getElementById(id);
    const url = new URL(window.location.href);
    url.hash = "";
    window.history.replaceState(null, "", url);

    if (!target) return;
    // After paint, so the section has its final height before we measure it.
    const timer = window.setTimeout(() => scrollToSection(target), 240);
    return () => window.clearTimeout(timer);
  }, []);

  useIsomorphicLayoutEffect(() => {
    // Wait for fonts to settle — Arabic and Latin metrics differ enough to
    // shift every trigger point otherwise.
    let cancelled = false;
    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };

    document.fonts?.ready.then(refresh);
    const timer = window.setTimeout(refresh, 320);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [lang]);

  /* Failsafe.
     A reveal that never fires leaves its element at opacity 0 while it still
     occupies full height, so a whole column renders as a blank band — which is
     exactly what the masterplan section did on a phone. A trigger can miss for
     reasons this component cannot see: a stale measurement, a layout that
     settled after refresh, a section already scrolled past on load.

     So after the refreshes have had their chance, anything still invisible but
     already within reach of the viewport is simply shown. An element the
     visitor can see is never allowed to depend on an animation having run. */
  useIsomorphicLayoutEffect(() => {
    const sweep = () => {
      const stranded = [...document.querySelectorAll("[data-reveal]")].filter((element) => {
        if (Number(getComputedStyle(element).opacity) > 0.01) return false;
        // Only what the visitor could already be looking at; anything further
        // down still has a genuine chance to animate on its own.
        return element.getBoundingClientRect().top < window.innerHeight * 1.2;
      });

      if (stranded.length > 0) {
        gsap.set(stranded, { opacity: 1, clearProps: "clipPath,transform" });
      }
    };

    const timer = window.setTimeout(sweep, 1600);
    return () => window.clearTimeout(timer);
  }, [lang]);

  return children;
}
