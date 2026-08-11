/**
 * Join class names, dropping anything falsy.
 * Small on purpose — the project has no conditional-variant styling to justify clsx.
 */
export function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

/**
 * Clamp a number into a range. Used by the parallax math so layer offsets
 * never overshoot on very tall or very short viewports.
 */
export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

/** Escape a string for safe use inside a RegExp. */
export function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Digits render as Eastern Arabic numerals in Arabic, Western in English. */
const EASTERN_DIGITS = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];

export function localizeDigits(value, lang) {
  const text = String(value);
  if (lang !== "ar") return text;
  return text.replace(/\d/g, (digit) => EASTERN_DIGITS[Number(digit)]);
}
