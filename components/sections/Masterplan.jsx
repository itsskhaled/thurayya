"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import SitePlan, { DESTINATIONS, VIEWBOX, rayEnd } from "@/components/ui/SitePlan";
import { gsap, prefersReducedMotion, scrollToSection } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/hooks";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

/**
 * Masterplan.
 *
 * This section's job is credibility: convincing a serious buyer that the land
 * is real, planned and connected. So it draws the plan rather than describing
 * it, and wires the drive-time list to the drawing.
 *
 * Layout note — the plan is sticky and the reading column scrolls past it.
 * The first version stacked the list below the plan, which meant hovering a
 * landmark drew a ray you couldn't see. A control whose effect is off-screen
 * isn't a control. Each row also carries its own bearing arrow, so direction
 * survives on touch devices where there is no hover at all.
 */
/* Below this the plan is not sticky, so it scrolls away from the list. */
const STACKED = "(max-width: 1023.98px)";

export default function Masterplan({ photo = null }) {
  const { t } = useLanguage();
  const root = useRef(null);
  const [activeDestination, setActiveDestination] = useState(null);

  /* Only a pointer that can hover should clear the selection on the way out.
     On a touch screen `pointerleave` fires the instant the finger lifts, which
     would erase the bearing at the exact moment it was asked for. */
  const clearOnHoverOut = () => {
    if (window.matchMedia("(hover: hover)").matches) setActiveDestination(null);
  };

  /* Tapping a landmark on a phone draws its bearing on a plan that has already
     scrolled off the top of the screen — the answer appears where nobody is
     looking. So the selection brings the plan back with it. On desktop the
     plan is sticky and already in view, and moving the page would be rude. */
  const select = (index) => {
    setActiveDestination(index);
    if (!window.matchMedia(STACKED).matches) return;

    const stage = root.current?.querySelector("[data-stage]");
    if (stage) scrollToSection(stage);
  };

  useIsomorphicLayoutEffect(() => {
    const element = root.current;
    if (!element) return;

    const scope = element.querySelector("[data-plan-scope]");
    const stage = element.querySelector("[data-stage]");
    if (!scope || !stage) return;

    if (prefersReducedMotion()) {
      gsap.set(stage.querySelectorAll("[data-plan='wadi'], [data-plan='terrace']"), {
        strokeDashoffset: 0,
      });
      gsap.set(stage.querySelectorAll("[data-plan='plots']"), { opacity: 0.55 });
      gsap.set(
        stage.querySelectorAll("[data-plan='site'], [data-plan='diriyah'], [data-plan='parcel']"),
        { opacity: 1 }
      );
      return;
    }

    const context = gsap.context((self) => {
      const q = self.selector;

      /* What the drawing is scrubbed against has to change with the layout.

         On desktop the plan is sticky, so its own box stops moving the moment
         it pins — useless as a trigger. The scrolling column is used instead.

         On mobile nothing is sticky and the column is several screens tall, so
         that same trigger finished the drawing long after the plan had left
         the viewport: the animation played to nobody. There the plan itself is
         the trigger, and the range is set so the last stroke lands while it is
         still on screen. */
      const media = gsap.matchMedia();

      const build = (trigger, start, end) => {
        gsap
          .timeline({ scrollTrigger: { trigger, start, end, scrub: 0.7 } })
          .to(q("[data-plan='wadi']"), { strokeDashoffset: 0, duration: 1, ease: "none" }, 0)
          .to(q("[data-plan='diriyah']"), { opacity: 1, duration: 0.4 }, 0.75)
          .to(q("[data-plan='parcel']"), { opacity: 1, duration: 0.5 }, 0.9)
          .to(
            q("[data-plan='terrace']"),
            { strokeDashoffset: 0, duration: 1, ease: "none", stagger: 0.25 },
            1.05
          )
          .to(q("[data-plan='plots']"), { opacity: 0.55, duration: 0.6, stagger: 0.2 }, 1.8)
          .to(q("[data-plan='site']"), { opacity: 1, duration: 0.5 }, 2.3);
      };

      media.add("(min-width: 1024px)", () => build(scope, "top 70%", "center center"));
      // Ends at "bottom 60%": the plan's lower edge is still well inside the
      // viewport when the final stroke lands.
      media.add("(max-width: 1023.98px)", () => build(stage, "top 85%", "bottom 60%"));

      if (photo) {
        gsap.fromTo(
          q("[data-drift]"),
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: "none",
            scrollTrigger: { trigger: scope, start: "top bottom", end: "bottom top", scrub: 0.7 },
          }
        );
      }
    }, root);

    return () => context.revert();
  }, [photo]);

  return (
    <section
      id="masterplan"
      ref={root}
      className="relative bg-bone-dim px-6 py-28 sm:px-10 sm:py-36 lg:px-16 lg:py-44"
    >
      <div className="mx-auto max-w-[100rem]">
        <SectionHeading
          eyebrow={t.masterplan.eyebrow}
          title={t.masterplan.title}
          body={t.masterplan.body}
        />

        <div data-plan-scope className="mt-16 grid gap-7 lg:mt-20 lg:grid-cols-12 lg:gap-14">
          {/* ── Plan: sticky, so it is still on screen when the list is used ── */}
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-28">
              <div
                data-stage
                /* 25:16 matches the plan's 1000×640 viewBox, so nothing is
                   cropped and the scale bar stays truthful. */
                className="relative aspect-[25/16] w-full overflow-hidden bg-olive-deep"
              >
                {photo ? (
                  <div
                    data-drift
                    className="absolute inset-x-0 -top-[5%] h-[110%] will-change-transform"
                  >
                    <Image
                      src={photo}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      quality={85}
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <DrawnTerrain />
                )}

                <div aria-hidden="true" className="absolute inset-0 bg-ink/45" />

                <div className="absolute inset-0">
                  <SitePlan activeDestination={activeDestination} />
                </div>

                {/* Below `sm` the pinned labels are hidden — a name like
                    "مطار الملك خالد الدولي · ٣٥ دقيقة" cannot sit beside a ray
                    end on a 375px plan without running off it. Tapping a
                    landmark scrolls here, so the answer has to be legible: the
                    active one gets a caption across the foot of the plan
                    instead. */}
                {activeDestination !== null ? (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-baseline justify-between gap-3 bg-gradient-to-t from-ink/85 to-transparent px-4 pt-8 pb-4 sm:hidden">
                    <span className="text-[0.8125rem] tracking-[0.1em] text-bone">
                      {t.masterplan.proximity.items[activeDestination].place}
                    </span>
                    <span className="font-display shrink-0 text-lg text-gilt">
                      {t.masterplan.proximity.items[activeDestination].time}
                    </span>
                  </div>
                ) : null}

                {/* Landmark labels in HTML, so Arabic shaping and the type
                    scale behave normally. */}
                {DESTINATIONS.map((destination, index) => {
                  const point = rayEnd(destination);
                  const left = (point.x / VIEWBOX.width) * 100;
                  const top = (point.y / VIEWBOX.height) * 100;
                  const flip = left > 50;
                  return (
                    <span
                      key={destination.angle}
                      className={cn(
                        "pointer-events-none absolute z-10 hidden whitespace-nowrap transition-opacity duration-500 sm:block",
                        activeDestination === index ? "opacity-100 delay-300" : "opacity-0"
                      )}
                      style={{
                        left: `${left}%`,
                        top: `${top}%`,
                        transform: `translate(${flip ? "-100%" : "0"}, -50%)`,
                        paddingInline: "0.9rem",
                      }}
                    >
                      <span className="text-[0.8125rem] tracking-[0.16em] text-bone uppercase">
                        {t.masterplan.proximity.items[index].place}
                      </span>
                      <span className="font-display ms-3 text-base text-gilt">
                        {t.masterplan.proximity.items[index].time}
                      </span>
                    </span>
                  );
                })}

                {/* Plan furniture. */}
                <div className="absolute top-5 right-5 flex flex-col items-center gap-1 sm:top-7 sm:right-7">
                  <span aria-hidden="true" className="text-bone/70">↑</span>
                  <span className="text-[0.75rem] tracking-[0.2em] text-bone/70 uppercase">
                    {t.masterplan.plan.north}
                  </span>
                </div>

                {/* Labels the scale bar drawn inside the SVG — physical `left`,
                    since the bar sits at a fixed viewBox x and never flips. */}
                <span className="absolute bottom-[3%] left-[4%] text-[0.75rem] tracking-[0.18em] text-bone/75 uppercase">
                  {t.masterplan.plan.scale}
                </span>

                {/* Physical `right`, not logical `end`. The scale label below
                    is pinned physically left because the bar it names sits at a
                    fixed viewBox x — so in Arabic a logical `end` put this
                    caption on the left too, straight on top of it. Every
                    annotation on this drawing follows the drawing's geometry,
                    not the reading direction. */}
                <div className="absolute right-5 bottom-5 hidden text-right sm:right-7 sm:bottom-7 sm:block">
                  <p className="text-[0.75rem] tracking-[0.16em] text-bone/68 uppercase">
                    {t.masterplan.plan.label}
                  </p>
                  {/* OpenStreetMap data is ODbL — this credit is required. */}
                  <p className="mt-1 text-[0.6875rem] tracking-[0.1em] text-bone/52">
                    {t.masterplan.plan.attribution}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ── Reading column: scrolls past the pinned plan ── */}
          <div className="lg:col-span-4 lg:col-start-9">
            {/* Terrace key, ordered top-down like the plan. */}
            <Reveal variant="stagger" stagger={0.09} className="space-y-5">
              {t.masterplan.plan.terraces.map((terrace) => (
                <div key={terrace.name} className="flex items-baseline gap-4 border-t border-clay/50 pt-4">
                  <span aria-hidden="true" className="mt-2 block h-px w-6 shrink-0 bg-olive" />
                  <div>
                    <p className="text-[0.9375rem] font-light text-ink">{terrace.name}</p>
                    <p className="mt-1 text-[0.8125rem] font-light text-stone">{terrace.detail}</p>
                  </div>
                </div>
              ))}
            </Reveal>

            {/* Figures. */}
            <Reveal
              variant="stagger"
              stagger={0.1}
              className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10"
            >
              {t.masterplan.stats.map((stat) => (
                <div key={stat.label} className="border-t border-clay/50 pt-5">
                  <p className="font-display text-[2.25rem] leading-none font-light text-ink">
                    {stat.value}
                  </p>
                  <p className="mt-2 text-[0.8125rem] font-light text-olive">{stat.unit}</p>
                  <p className="mt-2 text-[0.8125rem] leading-relaxed tracking-[0.16em] text-stone uppercase">
                    {stat.label}
                  </p>
                </div>
              ))}
            </Reveal>

            {/* Distances. */}
            <Reveal delay={0.1} className="mt-14">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-[0.8125rem] tracking-[0.26em] text-stone uppercase">
                  {t.masterplan.proximity.title}
                </h3>
                <span className="hidden text-[0.75rem] tracking-[0.12em] text-stone-soft lg:block">
                  {t.masterplan.proximity.hint}
                </span>
              </div>

              <ul className="mt-5">
                {t.masterplan.proximity.items.map((item, index) => (
                  <li key={item.place}>
                    <button
                      type="button"
                      className="group flex w-full items-center gap-4 border-b border-clay/40 py-5 text-start"
                      onPointerEnter={() => setActiveDestination(index)}
                      onPointerLeave={clearOnHoverOut}
                      onFocus={() => setActiveDestination(index)}
                      onBlur={clearOnHoverOut}
                      onClick={() => select(index)}
                    >
                      <BearingArrow
                        angle={DESTINATIONS[index].angle}
                        active={activeDestination === index}
                      />
                      <span
                        className={cn(
                          "flex-1 text-[0.9375rem] font-light transition-colors duration-500",
                          activeDestination === index ? "text-olive" : "text-ink-soft"
                        )}
                      >
                        {item.place}
                      </span>
                      <span className="flex items-baseline gap-3 whitespace-nowrap">
                        <span className="text-[0.8125rem] tracking-[0.1em] text-stone-soft">
                          {item.distance}
                        </span>
                        <span className="font-display text-lg font-light text-stone">
                          {item.time}
                        </span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Points along the landmark's true compass bearing.
 *
 * The glyph points east at rest and is rotated by the plan's own SVG angle,
 * so the arrow and the ray on the plan are driven by one number. Rotation is
 * physical and must not flip in RTL — a bearing is a bearing.
 */
function BearingArrow({ angle, active }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors duration-500",
        active ? "border-olive bg-olive/10" : "border-clay/60"
      )}
    >
      <svg
        viewBox="0 0 24 24"
        className={cn(
          "h-3.5 w-3.5 transition-colors duration-500",
          active ? "text-olive" : "text-stone"
        )}
        style={{ transform: `rotate(${angle}deg)` }}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <line x1="3" y1="12" x2="19" y2="12" />
        <polyline points="13,6 19,12 13,18" />
      </svg>
    </span>
  );
}

/** Stand-in terrain until an aerial photograph is dropped in. */
function DrawnTerrain() {
  return (
    <svg
      viewBox="0 0 1000 640"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="presentation"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="terrain" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#8d7f66" />
          <stop offset="55%" stopColor="#a4906f" />
          <stop offset="100%" stopColor="#6f7752" />
        </linearGradient>
      </defs>
      <rect width="1000" height="640" fill="url(#terrain)" />
      <g stroke="#5f5943" strokeWidth="2" fill="none" opacity="0.35">
        <path d="M120 -10 C 150 120, 90 210, 160 330 S 210 470, 180 650" />
        <path d="M420 -10 C 450 130, 380 230, 452 350 S 500 480, 470 650" />
        <path d="M760 -10 C 790 120, 720 220, 792 340 S 840 470, 810 650" />
      </g>
      <g fill="#5d6647" opacity="0.5">
        {[
          [180, 560], [300, 596], [420, 556], [560, 592], [700, 548], [840, 588], [930, 546],
        ].map(([x, y]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx="26" ry="16" />
        ))}
      </g>
    </svg>
  );
}
