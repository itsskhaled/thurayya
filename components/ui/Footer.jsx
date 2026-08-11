"use client";

import { useRef, useSyncExternalStore } from "react";
import Button, { Arrow } from "@/components/ui/Button";
import LangToggle from "@/components/ui/LangToggle";
import { EVENTS, track } from "@/lib/analytics";
import { AUTHOR } from "@/lib/content";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/hooks";
import { useLanguage } from "@/lib/language-context";
import { localizeDigits } from "@/lib/utils";

/**
 * Footer — a full-height index.
 *
 * Ruled rows at display scale: number, name, rule, arrow, on a strict grid.
 * The architecture of the page is drawings and hairlines, and this is the same
 * language applied to navigation — the whole thing is alignment, which is what
 * makes it read as ordered rather than decorated.
 *
 * No photography and no ornament: the type and the rules are the design.
 */

/* ── Riyadh clock ───────────────────────────────────────────────────────────
   A ticking clock is changing data owned by the outside world, which is what
   useSyncExternalStore is for. Reading it in an effect and calling setState
   would cascade a render; this also gives a clean server snapshot, so
   hydration never mismatches.
   -------------------------------------------------------------------------- */

function subscribe(onChange) {
  const id = setInterval(onChange, 1000);
  return () => clearInterval(id);
}

/** Whole seconds — stable within a tick, which getSnapshot requires. */
const getSnapshot = () => Math.floor(Date.now() / 1000);
const getServerSnapshot = () => 0;

function useRiyadhTime(lang) {
  const seconds = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (seconds === 0) return null; // server render and first paint

  const formatted = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Riyadh",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(seconds * 1000);

  return localizeDigits(formatted, lang);
}

export default function Footer() {
  const { t, lang } = useLanguage();
  const root = useRef(null);
  const year = localizeDigits(new Date().getFullYear(), lang);
  const time = useRiyadhTime(lang);

  useIsomorphicLayoutEffect(() => {
    const element = root.current;
    if (!element || prefersReducedMotion()) return;

    const context = gsap.context((self) => {
      const q = self.selector;

      gsap
        .timeline({ scrollTrigger: { trigger: element, start: "top 70%", once: true } })
        // Rules draw outward first, so the grid exists before the words land.
        .fromTo(
          q("[data-rule]"),
          { scaleX: 0 },
          { scaleX: 1, duration: 0.9, stagger: 0.06, ease: "power3.inOut" }
        )
        .fromTo(
          q("[data-index-row] [data-label]"),
          { yPercent: 110 },
          { yPercent: 0, duration: 0.9, stagger: 0.06, ease: "power3.out" },
          0.15
        )
        .fromTo(
          q("[data-index-row] [data-number]"),
          { opacity: 0 },
          { opacity: 1, duration: 0.6, stagger: 0.06 },
          0.35
        );
    }, root);

    return () => context.revert();
  }, [lang]);

  return (
    <footer
      ref={root}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-ink text-bone"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "radial-gradient(70rem 36rem at 50% 112%, rgba(169,137,85,0.16), transparent 70%)",
        }}
      />

      <div className="relative flex flex-1 flex-col px-6 py-12 sm:px-10 sm:py-14 lg:px-16">
        {/* ── Masthead ── */}
        <div className="flex items-start justify-between gap-8 border-b border-bone/12 pb-8">
          <div>
            <p className="font-display text-3xl leading-none font-light">{t.brand}</p>
            <p className="mt-3 text-[0.75rem] tracking-[0.14em] text-bone/62">
              {t.footer.tagline}
            </p>
          </div>

          <div className="text-end">
            <p className="text-[0.75rem] tracking-[0.24em] text-bone/52 uppercase">
              {t.footer.timeLabel}
            </p>
            {/* Digits stay latin-ordered, so the clock is pinned to LTR;
                tabular figures stop it shivering as seconds change. */}
            <p
              dir="ltr"
              className="font-display mt-2 text-2xl font-light tabular-nums text-bone/70 sm:text-3xl"
            >
              {time ?? "—"}
            </p>
          </div>
        </div>

        {/* ── Index ── */}
        <nav className="flex flex-1 flex-col justify-center py-10">
          <p className="eyebrow !text-bone/52">{t.footer.indexTitle}</p>

          <ul className="mt-6">
            {t.nav.map((item, index) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  data-index-row
                  className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-6 py-5 sm:gap-10 sm:py-6"
                >
                  <span
                    aria-hidden="true"
                    data-rule
                    className="absolute inset-x-0 top-0 h-px origin-left bg-bone/15 transition-colors duration-500 group-hover:bg-bone/45"
                  />

                  <span
                    data-number
                    className="font-display text-xs text-bone/58 transition-colors duration-500 group-hover:text-gilt sm:text-sm"
                  >
                    {localizeDigits(String(index + 1).padStart(2, "0"), lang)}
                  </span>

                  {/* The label slides up out of its own line box on reveal, so
                      the row needs to clip it. */}
                  <span className="clip-safe block overflow-hidden">
                    <span
                      data-label
                      className="font-display block text-[clamp(1.875rem,5.5vw,3.75rem)] font-light text-bone/85 transition-colors duration-500 group-hover:text-bone"
                    >
                      {item.label}
                    </span>
                  </span>

                  <span className="text-bone/62 transition-colors duration-500 group-hover:text-bone">
                    <Arrow />
                  </span>
                </a>
              </li>
            ))}
            <li aria-hidden="true" className="relative">
              <span data-rule className="block h-px origin-left bg-bone/15" />
            </li>
          </ul>
        </nav>

        {/* ── Closing ── */}
        <div className="grid gap-10 border-t border-bone/12 pt-10 lg:grid-cols-12 lg:gap-14">
          <p className="font-display text-[clamp(1.25rem,2.4vw,1.875rem)] leading-[1.35] font-light text-balance text-bone lg:col-span-5">
            {t.footer.closing}
          </p>

          <address className="text-[0.8125rem] leading-[1.9] font-light text-bone/62 not-italic lg:col-span-3">
            <p className="mb-2 text-[0.75rem] tracking-[0.22em] text-bone/68 uppercase">
              {t.contact.office.title}
            </p>
            {t.contact.office.lines.map((line) => (
              <p key={line}>{line}</p>
            ))}
            <p className="mt-2">{t.contact.office.hours}</p>
          </address>

          <div className="lg:col-span-3 lg:col-start-10 lg:justify-self-end">
            <Button as="a" href="#contact" variant="ghost">
              {t.footer.cta}
              <Arrow />
            </Button>
          </div>
        </div>
      </div>

      {/* ── Legal strip ── */}
      <div className="relative border-t border-bone/12 px-6 py-6 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-xs tracking-[0.06em] text-bone/58">
            آ© {year} {t.footer.developer} آ· {t.footer.rights}
          </p>
          <div className="flex items-center gap-8">
            {t.footer.links.map((link) => (
              <span
                key={link}
                className="text-xs tracking-[0.1em] text-bone/58 transition-colors duration-500 hover:text-bone/70"
              >
                {link}
              </span>
            ))}
            <LangToggle tone="light" />
          </div>
        </div>
        <p className="mt-5 max-w-3xl text-[0.8125rem] leading-relaxed text-bone/62">
          {t.footer.disclaimer}
        </p>

        {/* The credit.
            This page exists to win work, and a visitor who admires it has no
            other route to the person who made it. So the byline is a real
            link, sized to be read — not folded into the copyright line. */}
        <a
          href={AUTHOR.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track(EVENTS.authorClick, { from: "footer" })}
          className="group mt-8 inline-flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-bone/12 pt-6 text-bone/70 transition-colors duration-500 hover:text-bone"
        >
          <span className="text-[0.8125rem] tracking-[0.14em] uppercase">
            {t.footer.builtBy}
          </span>
          <span className="font-display text-lg">{AUTHOR.name}</span>
          <Arrow />
        </a>
      </div>
    </footer>
  );
}
