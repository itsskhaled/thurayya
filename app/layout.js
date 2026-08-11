import {
  Cormorant_Garamond,
  IBM_Plex_Sans_Arabic,
  Jost,
  Noto_Kufi_Arabic,
} from "next/font/google";
import { LanguageProvider } from "@/lib/language-context";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

/* Latin pair — Cormorant for display, Jost for everything else.
   Arabic is the default render, so these two are not preloaded: they download
   only once a visitor switches to English. Saves two font requests on the
   first paint that would otherwise never be used. */
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-cormorant",
  display: "swap",
  preload: false,
});

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400"],
  variable: "--font-jost",
  display: "swap",
  preload: false,
});

/* Arabic pair — geometric kufi for display, Plex Arabic for text. These carry
   the default render, so they keep their preload.

   Kufi rather than a naskh: naskh faces reserve enormous vertical space for
   their sweeping descenders (Amiri asks ~1.76em per line, mostly empty), which
   forces loose leading everywhere and still clips marks at display sizes. Kufi
   is built on a flat baseline with tight extents — better suited to large
   architectural headings, and it stops fighting the layout. */
const kufi = Noto_Kufi_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400"],
  variable: "--font-kufi",
  display: "swap",
});

const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["300", "400"],
  variable: "--font-plex-arabic",
  display: "swap",
});

/* Resolved from the deployment rather than hardcoded — see lib/site.js. */
const siteUrl = SITE_URL;

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ثريّا · Thurayya — حيث يبدأ الأفق",
    template: "%s · ثريّا",
  },
  description:
    "ثمانيةٌ وأربعون منزلاً على حافة وادي حنيفة شمال الرياض. Forty-eight residences on the rim of Wadi Hanifa, north of Riyadh.",
  keywords: [
    "ثريّا",
    "Thurayya",
    "عقارات الرياض",
    "luxury real estate Riyadh",
    "Wadi Hanifa",
    "الدرعية",
  ],
  openGraph: {
    title: "ثريّا · Thurayya — حيث يبدأ الأفق",
    description:
      "ثمانيةٌ وأربعون منزلاً على حافة وادي حنيفة شمال الرياض، صُمّمت لتُنصت إلى الأرض قبل أن تعلو عليها.",
    url: siteUrl,
    siteName: "Thurayya",
    locale: "ar_SA",
    alternateLocale: ["en_US"],
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  themeColor: "#f7f3ec",
  colorScheme: "light",
};

export default function RootLayout({ children }) {
  return (
    /* Arabic is the default render. LanguageProvider rewrites lang/dir on the
       client when the toggle is used — a single page, so no locale routing. */
    <html
      lang="ar"
      dir="rtl"
      className={`${cormorant.variable} ${jost.variable} ${kufi.variable} ${plexArabic.variable}`}
    >
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
