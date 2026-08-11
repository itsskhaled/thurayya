"use client";

import { EVENTS, track } from "@/lib/analytics";
import { useLanguage } from "@/lib/language-context";
import { cn } from "@/lib/utils";

export default function LangToggle({ tone = "dark", className }) {
  const { lang, toggle, t } = useLanguage();
  const light = tone === "light";

  return (
    <button
      type="button"
      onClick={() => {
        track(EVENTS.languageSwitch, { to: lang === "ar" ? "en" : "ar" });
        toggle();
      }}
      lang={lang === "ar" ? "en" : "ar"}
      aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
      className={cn(
        "group relative text-[0.75rem] tracking-[0.2em] uppercase",
        "transition-colors duration-500",
        light ? "text-bone/70 hover:text-bone" : "text-stone hover:text-ink",
        className
      )}
    >
      <span>{t.switchTo}</span>
      <span
        aria-hidden="true"
        className={cn(
          "absolute -bottom-1 inset-x-0 h-px origin-center scale-x-0",
          "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          "group-hover:scale-x-100",
          light ? "bg-bone" : "bg-olive"
        )}
      />
    </button>
  );
}
