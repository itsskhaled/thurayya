/**
 * Canonical origin, in one place so metadata, the sitemap and robots.txt can
 * never disagree.
 *
 * Resolved rather than hardcoded, because this deploys to a vercel.app
 * subdomain and that name isn't known until the project is created. Vercel
 * injects its own URLs as system environment variables, so nothing has to be
 * configured by hand:
 *
 *   NEXT_PUBLIC_SITE_URL   an explicit override — set this the day a real
 *                          domain is bought, and everything follows
 *   VERCEL_PROJECT_PRODUCTION_URL
 *                          the stable production host (…vercel.app). This is
 *                          the one canonical URLs want: VERCEL_URL changes on
 *                          every single deployment, so using it would point
 *                          the sitemap and share card at a build that is
 *                          superseded minutes later
 *   VERCEL_URL             the per-deployment host, correct for previews
 *
 * Each is tried in turn, so a missing or renamed variable falls through
 * instead of producing a broken absolute URL.
 */

const CANDIDATES = [
  process.env.NEXT_PUBLIC_SITE_URL,
  process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL,
  process.env.VERCEL_PROJECT_PRODUCTION_URL,
  process.env.NEXT_PUBLIC_VERCEL_URL,
  process.env.VERCEL_URL,
];

function normalise(value) {
  if (!value) return null;
  const trimmed = value.trim().replace(/\/+$/, "");
  if (!trimmed) return null;
  // Vercel supplies bare hosts; an explicit override may include the scheme.
  return /^https?:\/\//.test(trimmed) ? trimmed : `https://${trimmed}`;
}

export const SITE_URL =
  CANDIDATES.map(normalise).find(Boolean) ?? "http://localhost:3000";

/** True once deployed, so dev builds never advertise themselves to crawlers. */
export const IS_PUBLIC = !SITE_URL.includes("localhost");
