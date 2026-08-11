import { IS_PUBLIC, SITE_URL } from "@/lib/site";

export default function robots() {
  return {
    // A local build has no business inviting crawlers, and preview URLs
    // shouldn't compete with production in the index.
    rules: IS_PUBLIC
      ? { userAgent: "*", allow: "/" }
      : { userAgent: "*", disallow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
