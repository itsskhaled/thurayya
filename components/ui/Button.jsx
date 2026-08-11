"use client";

import { cn } from "@/lib/utils";

const VARIANTS = {
  /* Filled olive — one per section, at most. */
  solid:
    "bg-olive text-bone hover:bg-olive-deep border border-transparent",
  /* Hairline outline, the default for most calls to action. */
  outline:
    "border border-clay/70 text-ink hover:border-olive hover:text-olive bg-transparent",
  /* On photography or dark plates. */
  ghost:
    "border border-bone/35 text-bone hover:border-bone hover:bg-bone/10 bg-transparent",
};

export default function Button({
  as: Tag = "button",
  variant = "outline",
  className,
  children,
  ...rest
}) {
  return (
    <Tag
      className={cn(
        "group relative inline-flex items-center justify-center gap-3",
        "px-8 py-4 text-[0.8125rem] tracking-[0.14em] uppercase",
        "transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "disabled:opacity-50 disabled:pointer-events-none",
        VARIANTS[variant],
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Arrow that leans toward the reading direction. Mirroring lives in `.arrow`. */
export function Arrow({ className }) {
  return (
    <span aria-hidden="true" className={cn("arrow", className)}>
      →
    </span>
  );
}
