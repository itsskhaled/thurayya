"use client";

import { cn } from "@/lib/utils";

/**
 * Oversized text call-to-action with a circular arrow that fills on hover.
 *
 * Deliberately not a filled rectangle: a boxed button reads as a form control
 * and flattens the hero into a template. The disc gives the eye a single
 * target, the label carries the display face, and the fill wipes in from the
 * centre. Mirroring of the arrow is handled by `.arrow` in globals.css.
 */
export default function CircleCta({ href, label, size = "lg", className }) {
  const large = size === "lg";

  return (
    <a
      href={href}
      className={cn("group inline-flex items-center gap-5", className)}
    >
      <span
        className={cn(
          "relative grid shrink-0 place-items-center overflow-hidden rounded-full",
          "border border-bone/40 transition-colors duration-700 group-hover:border-bone",
          large ? "h-16 w-16 sm:h-[4.75rem] sm:w-[4.75rem]" : "h-12 w-12 sm:h-14 sm:w-14"
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-0 scale-0 rounded-full bg-bone",
            "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
            "group-hover:scale-100"
          )}
        />
        <span
          className={cn(
            "arrow relative text-bone transition-colors duration-500 group-hover:text-ink",
            large ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
          )}
        >
          →
        </span>
      </span>

      <span className="relative">
        <span
          className={cn(
            "font-display font-light text-bone",
            large ? "text-[1.35rem] sm:text-[1.9rem]" : "text-lg sm:text-xl"
          )}
        >
          {label}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "underline-sweep absolute -bottom-1 inset-x-0 h-px scale-x-0 bg-bone/70",
            "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
            "group-hover:scale-x-100"
          )}
        />
      </span>
    </a>
  );
}

/** Quieter sibling — a text link with the same underline behaviour. */
export function TextCta({ href, label, className, ...rest }) {
  return (
    <a
      href={href}
      className={cn("group relative inline-block", className)}
      {...rest}
    >
      <span className="text-[0.9375rem] tracking-[0.06em] text-bone/70 transition-colors duration-500 group-hover:text-bone">
        {label}
      </span>
      <span
        aria-hidden="true"
        className={cn(
          "underline-sweep absolute -bottom-1 inset-x-0 h-px scale-x-0 bg-bone/60",
          "transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "group-hover:scale-x-100"
        )}
      />
    </a>
  );
}
