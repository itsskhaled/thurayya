"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useSyncExternalStore } from "react";
import { content } from "@/lib/content";

const LanguageContext = createContext(null);

const STORAGE_KEY = "thurayya-lang";
const DEFAULT_LANG = "ar";

/* ── External store ───────────────────────────────────────────────────────
   The visitor's choice lives in localStorage, which is exactly the kind of
   outside-React state useSyncExternalStore exists for. Reading it in an
   effect and calling setState would work, but it cascades an extra render
   and trips react-hooks/set-state-in-effect. The server snapshot is always
   Arabic, matching what the server actually rendered, so hydration is clean
   and React re-renders once with the stored value straight after.
   ------------------------------------------------------------------------ */

let currentLang = null;
const listeners = new Set();

const isLang = (value) => value === "ar" || value === "en";

function readStored() {
  // The URL wins over storage: a shared `?lang=en` link has to open in English
  // even for a visitor whose last choice here was Arabic. Otherwise sharing the
  // English page silently hands the recipient the Arabic one.
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (isLang(fromUrl)) return fromUrl;
  } catch {
    // Malformed query string; fall through to storage.
  }

  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isLang(stored) ? stored : DEFAULT_LANG;
  } catch {
    // Private mode / storage disabled.
    return DEFAULT_LANG;
  }
}

function subscribe(onChange) {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
}

function getSnapshot() {
  if (currentLang === null) currentLang = readStored();
  return currentLang;
}

function getServerSnapshot() {
  return DEFAULT_LANG;
}

function setLanguage(next) {
  if (next === currentLang) return;
  currentLang = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Nothing to persist to; the in-memory value still drives the UI.
  }
  listeners.forEach((listener) => listener());
}

export function LanguageProvider({ children }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  // Push the choice out to <html>, which every logical property and the whole
  // type system key off. Writing to the DOM is what effects are for.
  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = content[lang].dir;

    // Keep the address bar in step so the link a visitor copies carries the
    // language they are actually reading. `replaceState` so it never adds a
    // history entry the back button has to walk through.
    const url = new URL(window.location.href);
    if (url.searchParams.get("lang") !== lang) {
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url);
    }
  }, [lang]);

  const toggle = useCallback(() => {
    setLanguage(currentLang === "ar" ? "en" : "ar");
  }, []);

  const value = useMemo(
    () => ({ lang, setLang: setLanguage, toggle, t: content[lang], isRtl: lang === "ar" }),
    [lang, toggle]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used inside <LanguageProvider>");
  }
  return context;
}
