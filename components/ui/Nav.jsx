"use client";

import { useEffect, useRef, useState } from "react";
import LangToggle from "@/components/ui/LangToggle";
import { Arrow } from "@/components/ui/Button";
import { gsap, prefersReducedMotion, scrollToSection } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/hooks";
import { useLanguage } from "@/lib/language-context";
import { cn, localizeDigits } from "@/lib/utils";

/**
 * Header and mobile menu.
 *
 * The sheet opens as a circle growing out of the button that summoned it, so
 * the panel is visibly caused by the tap rather than just appearing. Inside,
 * it uses the same numbered index as the footer — one navigation language in
 * both places instead of two unrelated menus.
 */
export default function Nav() {
  const { t, lang } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const sheet = useRef(null);
  const toggleButton = useRef(null);
  const pendingTarget = useRef(null);
  /* The open/close effect also fires on mount, when there is nothing to
     close — this tells the two cases apart. */
  const hasOpened = useRef(false);

  // Solid bar only once the hero is behind us; over the hero it stays glassless.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.75);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page behind the sheet.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event) => event.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  /* ── Open and close ── */
  useIsomorphicLayoutEffect(() => {
    const element = sheet.current;
    if (!element) return;
    if (menuOpen) hasOpened.current = true;

    // The circle is centred on the button, so the panel appears to come from it.
    const box = toggleButton.current?.getBoundingClientRect();
    const originX = box ? box.left + box.width / 2 : window.innerWidth - 40;
    const originY = box ? box.top + box.height / 2 : 40;
    const origin = `${originX}px ${originY}px`;
    // Radius that still covers the far corner from an off-centre origin.
    const reach =
      Math.hypot(
        Math.max(originX, window.innerWidth - originX),
        Math.max(originY, window.innerHeight - originY)
      ) + 40;

    if (prefersReducedMotion()) {
      gsap.set(element, {
        autoAlpha: menuOpen ? 1 : 0,
        clipPath: "none",
      });
      gsap.set(element.querySelectorAll("[data-sheet-item]"), { yPercent: 0, opacity: 1 });
      if (!menuOpen && pendingTarget.current) {
        scrollToSection(pendingTarget.current);
        pendingTarget.current = null;
      }
      return;
    }

    const items = element.querySelectorAll("[data-sheet-item]");

    if (menuOpen) {
      // Made visible immediately rather than as the timeline's first step: the
      // body is already scroll-locked at this point, so if the timeline never
      // ran the visitor would be stuck behind an invisible panel.
      gsap.set(element, { autoAlpha: 1 });

      /* Wipe whatever the close animation left behind. A killed timeline
         freezes its inline styles, so without this a fast close-then-open can
         reopen onto links still holding `opacity: 0`. */
      gsap.set(items, { clearProps: "opacity" });

      const timeline = gsap.timeline();
      timeline
        .fromTo(
          element,
          { clipPath: `circle(0px at ${origin})` },
          { clipPath: `circle(${reach}px at ${origin})`, duration: 0.72, ease: "power3.inOut" }
        )
        .fromTo(
          items,
          /* Position only — deliberately no opacity on the way in.
             `fromTo` writes its from-state immediately but the tween needs
             frames, so animating opacity from 0 means any frame starvation
             (tab backgrounded as it opens, timeline killed mid-flight) leaves
             the links invisible behind a scroll-locked page. Sliding a link
             that is already opaque cannot fail that way: worst case it simply
             arrives in place. */
          { yPercent: 115 },
          { yPercent: 0, duration: 0.75, stagger: 0.06, ease: "power3.out" },
          0.22
        );
      return () => timeline.kill();
    }

    // Nothing to close on the very first run. Without this the mount pass —
    // which fires with `menuOpen` false — played the close animation against a
    // sheet that had never opened, leaving every link at opacity 0 for good.
    if (!hasOpened.current) return;

    const timeline = gsap.timeline({
      onComplete: () => {
        gsap.set(element, { autoAlpha: 0 });
        // Scroll only after the sheet is gone and the body lock is released,
        // otherwise the scroll is issued against a frozen page.
        if (pendingTarget.current) {
          scrollToSection(pendingTarget.current);
          pendingTarget.current = null;
        }
      },
    });
    timeline
      .to(items, { yPercent: -60, opacity: 0, duration: 0.28, stagger: 0.03, ease: "power2.in" })
      .to(
        element,
        { clipPath: `circle(0px at ${origin})`, duration: 0.5, ease: "power3.inOut" },
        0.1
      );

    return () => timeline.kill();
  }, [menuOpen, lang]);

  /* The sheet handles its own links rather than letting the page-wide handler
     take them: the scroll has to wait until the panel has closed and released
     the body's scroll lock. The hash is never written to the URL — see the
     delegated handler in MotionRoot. */
  const onNavigate = (event, id) => {
    event.preventDefault();
    pendingTarget.current = document.getElementById(id);
    setMenuOpen(false);
  };

  const linkClass = cn(
    "relative text-[0.9375rem] tracking-[0.1em] transition-colors duration-500",
    scrolled ? "text-stone hover:text-ink" : "text-bone/80 hover:text-bone"
  );

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          /* The header must outrank the sheet while it is open, or there is no
             way to shut it. A fixed, z-indexed header is its own stacking
             context, so the toggle's own z-index only competes inside the
             header — raising the button did nothing; the whole header had to
             come up. */
          menuOpen ? "z-[70]" : "z-50",
          scrolled
            ? "border-b border-clay/25 bg-bone/90 py-4 backdrop-blur-md"
            : "border-b border-transparent bg-transparent py-6"
        )}
      >
        <div className="mx-auto flex max-w-[100rem] items-center justify-between px-6 sm:px-10 lg:px-16">
          <a
            href="#top"
            className={cn(
              "font-display text-2xl leading-none transition-colors duration-500",
              scrolled ? "text-ink" : "text-bone"
            )}
          >
            {t.brand}
          </a>

          <nav className="hidden items-center gap-10 lg:flex">
            {t.nav.map((item) => (
              <a key={item.id} href={`#${item.id}`} className={linkClass}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-6">
            <LangToggle tone={scrolled ? "dark" : "light"} className="hidden sm:inline-flex" />
            <a
              href="#contact"
              className={cn(
                "hidden border px-6 py-3 text-[0.8125rem] tracking-[0.12em] uppercase",
                "transition-colors duration-500 lg:inline-flex",
                scrolled
                  ? "border-clay/70 text-ink hover:border-olive hover:text-olive"
                  : "border-bone/45 text-bone hover:bg-bone/10 hover:border-bone"
              )}
            >
              {t.navCta}
            </a>

            {/* Burger that becomes the close control — one button, two states,
                so the thing you tapped is the thing you tap again. */}
            <button
              ref={toggleButton}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={t.navCta}
              aria-expanded={menuOpen}
              className="relative z-[70] grid h-10 w-10 place-items-center lg:hidden"
            >
              <span className="sr-only">{t.navCta}</span>
              <span className="relative block h-4 w-7">
                {[0, 1, 2].map((line) => (
                  <span
                    key={line}
                    className={cn(
                      "absolute inset-x-0 block h-px transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      menuOpen || scrolled ? "bg-ink" : "bg-bone",
                      menuOpen && "bg-bone",
                      line === 0 && (menuOpen ? "top-1/2 rotate-45" : "top-0 rotate-0"),
                      line === 1 && (menuOpen ? "top-1/2 opacity-0" : "top-1/2 opacity-100"),
                      line === 2 && (menuOpen ? "top-1/2 -rotate-45" : "top-full rotate-0")
                    )}
                  />
                ))}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Sheet ── */}
      <div
        ref={sheet}
        className="invisible fixed inset-0 z-[60] bg-ink opacity-0 lg:hidden"
      >
        <div className="flex h-full flex-col px-6 pt-24 pb-8 sm:px-10">
          <nav className="flex flex-1 flex-col justify-center">
            <ul>
              {t.nav.map((item, index) => (
                <li key={item.id} className="overflow-hidden border-t border-bone/15">
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => onNavigate(event, item.id)}
                    data-sheet-item
                    className="clip-safe group flex items-center gap-5 py-4"
                  >
                    <span className="font-display text-xs text-gilt/80">
                      {localizeDigits(String(index + 1).padStart(2, "0"), lang)}
                    </span>
                    <span className="font-display flex-1 text-[2rem] leading-tight font-light text-bone/90">
                      {item.label}
                    </span>
                    <span className="text-bone/40 transition-colors duration-500 group-hover:text-bone">
                      <Arrow />
                    </span>
                  </a>
                </li>
              ))}
              <li aria-hidden="true" className="border-t border-bone/15" />
            </ul>
          </nav>

          <div data-sheet-item className="flex items-center justify-between gap-6 pt-6">
            <LangToggle tone="light" />
            <a
              href="#contact"
              onClick={(event) => onNavigate(event, "contact")}
              className="border border-bone/45 px-6 py-3 text-[0.8125rem] tracking-[0.12em] text-bone uppercase"
            >
              {t.navCta}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
