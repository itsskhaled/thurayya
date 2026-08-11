"use client";

import { useState } from "react";
import Button, { Arrow } from "@/components/ui/Button";
import Plate from "@/components/ui/Plate";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { useLanguage } from "@/lib/language-context";
import { cn, localizeDigits } from "@/lib/utils";

/**
 * Residences.
 *
 * The visitor's job here is to choose, so the section is built for comparison
 * rather than display. The three repeatable types sit side by side as panels
 * that expand under the cursor — all four visible at once, one in detail.
 *
 * The split follows the content's own logic: three types that repeat (16, 18
 * and 13 houses) and one house that does not. Giving the one-off its own
 * full-width block says "this is not a type" without a word of copy.
 *
 * Below `lg` the panels stack and open fully — there is no hover on touch, so
 * nothing may depend on it.
 */
/**
 * Focal point per residence, index-matched to `residences.units`.
 *
 * These panels change shape as they open — tall and narrow at rest, near
 * landscape when expanded — so the crop is re-cut on every frame width. The
 * focal point is what stays fixed, and it also drives `transform-origin` so
 * the hover scale grows around the building instead of drifting off it.
 *
 * 1 — house sits in the upper-middle band, road along the bottom
 * 3 — villa in the middle, pool below, sky above
 * 4 — pulled up hard: at 21:9 only ~59% of this frame survives, and biasing
 *     high keeps the lit facade while dropping the loungers and most of the
 *     violet sky, neither of which belong on the page
 */
const FOCUS = ["50% 38%", "50% 55%", "50% 45%", "50% 32%"];

export default function Residences({ photos = [] }) {
  const { t, lang } = useLanguage();
  const [active, setActive] = useState(null);

  const units = t.residences.units;
  const types = units.filter((unit) => !unit.signature);
  const signature = units.find((unit) => unit.signature);
  const signatureIndex = units.indexOf(signature);

  return (
    <section id="residences" className="relative bg-bone px-6 py-28 sm:px-10 sm:py-36 lg:px-16 lg:py-44">
      <div className="mx-auto max-w-[100rem]">
        <SectionHeading
          eyebrow={t.residences.eyebrow}
          title={t.residences.title}
          body={t.residences.body}
        />

        {/* ── Three repeatable types ── */}
        <Reveal variant="fade" duration={1.2} className="mt-16 lg:mt-20">
          <div
            className="hidden h-[68vh] min-h-[34rem] gap-3 lg:flex"
            onPointerLeave={() => setActive(null)}
          >
            {types.map((unit, index) => {
              const open = active === index;
              return (
                <article
                  key={unit.name}
                  onPointerEnter={() => setActive(index)}
                  className={cn(
                    "group relative overflow-hidden",
                    "transition-[flex-grow] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                  )}
                  style={{ flexGrow: open ? 2.6 : 1, flexBasis: 0 }}
                >
                  <Plate
                    index={index + 1}
                    src={photos[index]}
                    alt={`${unit.name} — ${unit.type}`}
                    focus={FOCUS[index]}
                    style={{ transformOrigin: FOCUS[index] }}
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className={cn(
                      "absolute inset-0 h-full w-full",
                      "transition-transform duration-[1.4s] ease-[cubic-bezier(0.22,1,0.36,1)]",
                      open ? "scale-100" : "scale-[1.06]"
                    )}
                  />

                  {/* Darkens when closed so the open panel reads as the subject. */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-0 transition-colors duration-[900ms]",
                      "bg-gradient-to-t from-ink/85 via-ink/30 to-ink/10",
                      !open && "bg-ink/35"
                    )}
                  />

                  <div className="relative flex h-full flex-col justify-between p-7 xl:p-9">
                    <div className="flex items-start justify-between gap-4">
                      <span className="font-display text-sm text-bone/75">
                        {localizeDigits(String(index + 1).padStart(2, "0"), lang)}
                      </span>
                      <span className="text-[0.75rem] tracking-[0.2em] whitespace-nowrap text-bone/75 uppercase">
                        {unit.count}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-[clamp(1.5rem,2.1vw,2.25rem)] leading-tight font-light text-balance text-bone">
                        {unit.name}
                      </h3>

                      <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.8125rem] font-light text-bone/75">
                        <span>{unit.type}</span>
                        <span aria-hidden="true" className="h-3 w-px bg-bone/35" />
                        <span>{unit.area}</span>
                      </p>

                      {/* Detail is the reward for opening a panel, so it is
                          held back — but never on the stacked layout below. */}
                      <div
                        className={cn(
                          "grid transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
                          open ? "mt-5 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0"
                        )}
                      >
                        <p className="max-w-md overflow-hidden text-[0.9375rem] leading-[1.9] font-light text-bone/70">
                          {unit.note}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Stacked, fully open — the touch layout. */}
          <div className="grid gap-10 sm:grid-cols-2 lg:hidden">
            {types.map((unit, index) => (
              <article key={unit.name}>
                <Plate
                  index={index + 1}
                  src={photos[index]}
                  alt={`${unit.name} — ${unit.type}`}
                  focus={FOCUS[index]}
                  sizes="(max-width: 640px) 100vw, 45vw"
                  className="aspect-[3/4] w-full"
                />
                <div className="mt-6 flex items-start justify-between gap-4 border-t border-clay/50 pt-5">
                  <div>
                    <h3 className="font-display text-[1.625rem] leading-tight font-light text-ink">
                      {unit.name}
                    </h3>
                    <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-[0.8125rem] font-light text-olive">
                      <span>{unit.type}</span>
                      <span aria-hidden="true" className="h-3 w-px bg-clay" />
                      <span>{unit.area}</span>
                    </p>
                  </div>
                  <span className="pt-1 text-[0.8125rem] tracking-[0.16em] whitespace-nowrap text-stone uppercase">
                    {unit.count}
                  </span>
                </div>
                <p className="mt-4 text-[0.9375rem] leading-[1.9] font-light text-stone">
                  {unit.note}
                </p>
              </article>
            ))}
          </div>
        </Reveal>

        {/* ── The one that does not repeat ── */}
        {signature ? (
          <Reveal variant="fade" duration={1.3} className="mt-20 lg:mt-28">
            <div className="relative overflow-hidden">
              <Plate
                index={signatureIndex + 1}
                src={photos[signatureIndex]}
                alt={`${signature.name} — ${signature.type}`}
                focus={FOCUS[signatureIndex]}
                sizes="100vw"
                className="aspect-[4/5] w-full sm:aspect-[16/9] lg:aspect-[21/9]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/88 via-ink/45 to-ink/15"
              />

              <div className="absolute inset-0 flex flex-col justify-end p-7 sm:p-10 lg:p-14">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-4">
                    <span aria-hidden="true" className="h-px w-10 bg-gilt sm:w-16" />
                    <span className="text-[0.75rem] tracking-[0.26em] text-gilt uppercase">
                      {signature.count}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-[clamp(2rem,4.5vw,3.75rem)] leading-none font-light text-bone">
                    {signature.name}
                  </h3>

                  <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.875rem] font-light text-bone/75">
                    <span>{signature.type}</span>
                    <span aria-hidden="true" className="h-3 w-px bg-bone/35" />
                    <span>{signature.area}</span>
                  </p>

                  <p className="mt-6 max-w-xl text-[0.9375rem] leading-[1.95] font-light text-bone/70 sm:text-base">
                    {signature.note}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        ) : null}

        <Reveal delay={0.1} className="mt-16 flex justify-center">
          <Button as="a" href="#contact" variant="outline">
            {t.residences.cta}
            <Arrow />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
