"use client";

import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

/**
 * Eyebrow + display title + optional body, with the hairline rule that runs
 * through every section. `align="center"` is used only by the gallery.
 */
export default function SectionHeading({
  eyebrow,
  title,
  body,
  align = "start",
  tone = "dark",
  className,
}) {
  const centered = align === "center";
  const light = tone === "light";

  return (
    <div
      className={cn(
        "max-w-2xl",
        centered && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <Reveal
          as="div"
          duration={0.9}
          distance={14}
          className={cn(
            "flex items-center gap-4",
            centered && "justify-center"
          )}
        >
          <span className={cn("eyebrow", light && "!text-bone/75")}>{eyebrow}</span>
          <span
            aria-hidden="true"
            className={cn(
              "hairline h-px w-16",
              light && "opacity-40",
              centered && "hidden sm:block"
            )}
          />
        </Reveal>
      ) : null}

      <Reveal
        as="h2"
        variant="mask"
        delay={0.08}
        className={cn(
          "font-display mt-6 text-[clamp(2rem,5vw,3.75rem)] font-light text-balance",
          light ? "text-bone" : "text-ink"
        )}
      >
        {title}
      </Reveal>

      {body ? (
        <Reveal
          as="p"
          delay={0.16}
          className={cn(
            "mt-7 text-[1.0625rem] leading-[1.9] font-light",
            light ? "text-bone/70" : "text-stone"
          )}
        >
          {body}
        </Reveal>
      ) : null}
    </div>
  );
}
