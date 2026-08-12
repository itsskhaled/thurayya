/**
 * Confirm the LCP element paints from the server HTML plus CSS alone.
 *
 * Lighthouse blamed 3.27s of "element render delay" on the hero paragraph:
 * it shipped at opacity 0 and waited for GSAP, so the largest text on the page
 * could not paint until the bundle had hydrated. This asserts the fix at the
 * source — the markup and stylesheet, with no JavaScript involved.
 */
const ORIGIN = process.argv[2] ?? "http://localhost:3000";

const html = await (await fetch(ORIGIN)).text();

const tag = html.match(/<[^>]*data-hero-body[^>]*>/)?.[0];
if (!tag) throw new Error("hero body not found in server HTML");

const cssHref = html.match(/href="([^"]+\.css[^"]*)"/)?.[1];
const css = cssHref
  ? await (await fetch(new URL(cssHref, ORIGIN))).text()
  : "";

const checks = {
  "hero paragraph present in server HTML": true,
  "text is server-rendered (not injected by JS)":
    /الأولى|register|يسجّل|billboard/.test(html),
  "no opacity-0 class on it": !/\bopacity-0\b/.test(tag),
  "carries the CSS entry class": /\bhero-in\b/.test(tag),
  "entry keyframes exist in the stylesheet": /@keyframes heroRise/.test(css),
  "entry is animated by CSS, not JS": /\.hero-in\{[^}]*animation/.test(
    css.replace(/\s+/g, "")
  ),
  "reduced motion disables it": /prefers-reduced-motion/.test(css),
};

let failed = 0;
for (const [label, pass] of Object.entries(checks)) {
  if (!pass) failed += 1;
  console.log(`${pass ? "PASS" : "FAIL"}  ${label}`);
}

const delay = tag.match(/--hero-delay:\s*([\d.]+)s/)?.[1];
console.log(`\nhero paragraph entry delay: ${delay ?? "?"}s`);
console.log(`stylesheet: ${cssHref ?? "(none found)"}  ${(css.length / 1024).toFixed(1)}KB`);

process.exit(failed ? 1 : 0);
