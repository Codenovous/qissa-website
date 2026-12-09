/**
 * Business details — the single place to fill in what the client provides.
 * Anything left as `null` renders as a "needed" flag in development / Vercel previews,
 * and as a polite "coming soon" in production.
 */
export type Localized = { en: string; "zh-hant": string };

export type OpeningHours = {
  /** schema.org day names, e.g. ["Monday","Tuesday"] */
  days: string[];
  opens: string; // "12:00"
  closes: string; // "15:00"
  label: Localized; // "Lunch" / "午餐"
};

export const SITE = {
  name: "Qissa",
  nameZh: "藏梵軒",
  tagline: {
    en: "Macau's First Royal Indo-Persian Mughlai Restaurant",
    "zh-hant": "澳門首間皇家印度波斯蒙兀兒餐廳",
  } satisfies Localized,

  instagram: "https://www.instagram.com/qissamacau/",
  instagramHandle: "@qissamacau",

  // ---- NEEDED FROM CLIENT -------------------------------------------------
  // Instagram bio + the restaurant's Google Maps listing: "Qissa Macau, F5, Lisboeta, 28 R. da Patinagem, Macao"
  address: {
    en: "F5, Lisboeta Macau, 28 Rua da Patinagem, Cotai, Macau (opposite AITO)",
    "zh-hant": "澳門路氹溜冰路28號 澳門葡京人 F5（AITO 對面）",
  } as Localized | null,
  /** For schema.org PostalAddress */
  addressParts: { street: "F5, Lisboeta Macau, 28 Rua da Patinagem", locality: "Cotai", region: "Macau", country: "MO" } as null | { street: string; locality: string; region?: string; country: string },
  geo: null as null | { lat: number; lng: number },
  /** Google Maps "Embed a map" iframe src */
  // Keyless Google Maps embed pinned on the restaurant's own listing (ftid = its Google place feature id)
  mapEmbedUrl: "https://maps.google.com/maps?q=Qissa%20Macau&ftid=0x34016faff06362c7:0xaf86fbb869628ed8&z=17&output=embed" as string | null,
  /** Google Maps share link for "Get directions" */
  mapLink: "https://maps.app.goo.gl/bb2GeSMQ11wEvicW6" as string | null,
  /** International format, e.g. "+853 2888 0000" */
  phone: "+853 6220 8101" as string | null,
  /** Digits only with country code, e.g. "85366000000" — used for wa.me links */
  whatsapp: null as string | null,
  email: null as string | null,
  hours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "11:00", closes: "23:00",
      label: { en: "Open daily", "zh-hant": "每日營業" },
    },
  ] as OpeningHours[] | null,
  /** External booking platform URL (TableCheck, SevenRooms, Chope…), if any */
  bookingUrl: null as string | null,
  /** e.g. "10% service charge applies" */
  serviceNote: null as Localized | null,
  // -------------------------------------------------------------------------

  priceRange: "MOP 32 – 178",
  cuisine: ["Indian", "Mughlai", "North Indian", "Persian"],
};

/** Canonical origin for SEO (canonical, hreflang, sitemap, JSON-LD). Override with NEXT_PUBLIC_SITE_URL if ever needed. */
export const SITE_ORIGIN = "https://qissamacau.com";
export const siteUrl = () => process.env.NEXT_PUBLIC_SITE_URL ?? SITE_ORIGIN;

/** Show "needed from client" flags everywhere except the live production site. */
export const showPlaceholders = () =>
  process.env.NEXT_PUBLIC_SHOW_PLACEHOLDERS === "1" || process.env.VERCEL_ENV !== "production";
