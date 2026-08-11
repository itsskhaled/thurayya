"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, prefersReducedMotion } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/hooks";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

/**
 * Endless text strip. No panel, no background — just the words travelling
 * across whatever sits behind them.
 *
 * Direction follows the language: Arabic runs right-to-left, English
 * left-to-right. Transforms are physical (a parent `dir` does not flip them),
 * so the track is pinned to `dir="ltr"` and the direction is chosen here
 * explicitly rather than inherited.
 *
 * The track holds `units` identical copies and travels exactly one copy width
 * (100/units %), which is what makes the loop seamless. The loop only holds
 * while (units − 1) × copyWidth >= viewport width: at the moment the track
 * resets, one copy has to have already covered the screen. Two copies is
 * enough at laptop widths but opens a gap on a 4K display, since the type is
 * clamped and stops growing with the viewport — hence four.
 *
 * Scrolling adds speed on top, proportional to scroll velocity, easing back
 * to rest.
 */
export default function Marquee({
  items,
  duration = 30,
  units = 4,
  className,
  itemClassName,
  separator = "✦",
  separatorClassName,
}) {
  const root = useRef(null);
  const track = useRef(null);
  const { isRtl, lang } = useLanguage();

  useIsomorphicLayoutEffect(() => {
    const element = track.current;
    if (!element || prefersReducedMotion()) return;

    const context = gsap.context(() => {
      // One copy's share of the track. Arabic travels left→right (−shift → 0),
      // English right→left (0 → −shift) — each script running against its own
      // reading direction, which is how broadcast tickers actually behave.
      const shift = 100 / units;
      const loop = gsap.timeline({ repeat: -1 }).fromTo(
        element,
        { xPercent: isRtl ? -shift : 0 },
        { xPercent: isRtl ? 0 : -shift, duration, ease: "none" }
      );

      let settle;
      const trigger = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          // Velocity is px/sec and signed; magnitude is all we want here.
          const boost = Math.min(Math.abs(self.getVelocity()) / 260, 6);
          gsap.to(loop, { timeScale: 1 + boost, duration: 0.25, overwrite: true });
          clearTimeout(settle);
          settle = setTimeout(() => {
            gsap.to(loop, { timeScale: 1, duration: 0.9, ease: "power2.out" });
          }, 160);
        },
      });

      return () => {
        clearTimeout(settle);
        trigger.kill();
      };
    }, root);

    return () => context.revert();
  }, [isRtl, duration, units, lang]);

  return (
    <div
      ref={root}
      /* Decorative repetition — the readable copy lives in the <h1> and the
         pitch block, so this is hidden from assistive tech entirely. */
      aria-hidden="true"
      /* Layout direction is pinned to LTR — including on this wrapper, not
         just the track. Under `dir="rtl"` a `w-max` block wider than its
         parent is right-aligned, so the track would begin with its right edge
         flush to the container and translating it negatively would drag it
         left and trail empty space behind it. Pinned to LTR the track always
         starts left-aligned and overflows right, which is what the loop math
         assumes. Travel direction stays language-driven, in the tween. */
      dir="ltr"
      className={cn("pointer-events-none w-full overflow-hidden", className)}
    >
      <div ref={track} className="flex w-max will-change-transform">
        {Array.from({ length: units }, (_, copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((item, index) => (
              <span key={`${copy}-${index}`} className="flex shrink-0 items-center">
                {/* `auto` so a neutral character (the `·`) resolves against the
                    phrase's own script rather than the pinned LTR context. */}
                <span dir="auto" className={itemClassName}>
                  {item}
                </span>
                <span className={cn("shrink-0", separatorClassName)}>{separator}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
