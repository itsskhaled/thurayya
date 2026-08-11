"use client";

/**
 * Conversion tracking, deliberately without a vendor.
 *
 * The page needs to answer one question — where do visitors stop — and every
 * analytics product can answer it. Committing to one here would mean an
 * account, a script and a cookie banner before the page can even ship, so
 * instead each event is pushed to the two channels every provider already
 * reads, and no-ops when neither is installed.
 *
 * To connect one later, no code here changes:
 *
 *   Google Analytics / GTM  — already listening on window.dataLayer
 *   Plausible               — add its script; `window.plausible` is picked up
 *   Vercel Analytics        — `npm i @vercel/analytics`, mount <Analytics/>
 *                             in app/layout.js, then map these names to it
 *   Umami / Fathom          — same shape, swap the call below
 */

/** Events worth naming. Keeping them in one place stops them drifting. */
export const EVENTS = {
  whatsapp: "whatsapp_click",
  formStart: "form_start",
  formSubmit: "form_submit",
  formInvalid: "form_invalid",
  ctaClick: "cta_click",
  languageSwitch: "language_switch",
  galleryOpen: "gallery_open",
  authorClick: "author_click",
};

export function track(event, properties = {}) {
  if (typeof window === "undefined") return;

  const payload = { ...properties, language: document.documentElement.lang };

  // GA4 / Tag Manager.
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...payload });

  // Plausible, if its script is on the page.
  window.plausible?.(event, { props: payload });

  if (process.env.NODE_ENV === "development") {
    console.info(`[track] ${event}`, payload);
  }
}
