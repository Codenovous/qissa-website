import type { Metadata } from "next";
import { HTML_LANG, LOCALES, type Locale } from "./i18n";
import { SITE, siteUrl } from "@/content/site";
import { MENU } from "@/content/menu";

/** Per-page metadata with canonical + hreflang alternates for every locale. */
export function pageMeta(lang: Locale, path: string, title: string, description: string): Metadata {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[HTML_LANG[l]] = `/${l}${path}`;
  languages["x-default"] = `/en${path}`;
  return {
    title,
    description,
    alternates: { canonical: `/${lang}${path}`, languages },
    openGraph: {
      title,
      description,
      url: `/${lang}${path}`,
      siteName: "Qissa 藏梵軒",
      locale: lang === "en" ? "en_US" : "zh_HK",
      type: "website",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function restaurantJsonLd(lang: Locale) {
  const url = siteUrl();
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${url}/#restaurant`,
    name: "Qissa 藏梵軒",
    alternateName: ["Qissa", "藏梵軒", "Qissa Macau"],
    description: SITE.tagline[lang],
    url: `${url}/${lang}`,
    image: `${url}/brand/qissa-logo-gold.png`,
    logo: `${url}/brand/qissa-logo-gold.png`,
    servesCuisine: SITE.cuisine,
    priceRange: SITE.priceRange,
    currenciesAccepted: "MOP",
    hasMenu: `${url}/${lang}/menu`,
    sameAs: [SITE.instagram],
    acceptsReservations: true,
  };
  if (SITE.addressParts) {
    data.address = {
      "@type": "PostalAddress",
      streetAddress: SITE.addressParts.street,
      addressLocality: SITE.addressParts.locality,
      addressRegion: SITE.addressParts.region,
      addressCountry: SITE.addressParts.country,
    };
  } else {
    data.address = { "@type": "PostalAddress", addressLocality: "Macau", addressCountry: "MO" };
  }
  if (SITE.geo) data.geo = { "@type": "GeoCoordinates", latitude: SITE.geo.lat, longitude: SITE.geo.lng };
  if (SITE.phone) data.telephone = SITE.phone;
  if (SITE.hours)
    data.openingHoursSpecification = SITE.hours.map((h) => ({
      "@type": "OpeningHoursSpecification", dayOfWeek: h.days, opens: h.opens, closes: h.closes,
    }));
  return data;
}

export function menuJsonLd(lang: Locale) {
  const url = siteUrl();
  const zh = lang === "zh-hant";
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    name: zh ? "藏梵軒單點菜單" : "Qissa À La Carte Menu",
    url: `${url}/${lang}/menu`,
    inLanguage: HTML_LANG[lang],
    hasMenuSection: MENU.map((s) => ({
      "@type": "MenuSection",
      name: zh ? s.zh : s.title,
      hasMenuItem: s.items.map((it) => ({
        "@type": "MenuItem",
        name: zh ? `${it.zh} ${it.en}` : it.en,
        description: zh ? it.dz : it.d,
        offers: { "@type": "Offer", price: it.price.toFixed(2), priceCurrency: "MOP" },
      })),
    })),
  };
}
