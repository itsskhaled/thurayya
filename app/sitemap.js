import { SITE_URL } from "@/lib/site";

/**
 * One page, two languages. The language is a client-side toggle rather than a
 * route, so there is a single URL — `?lang=en` is a convenience for sharing,
 * not a separate document, and is deliberately not listed as one.
 */
export default function sitemap() {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
