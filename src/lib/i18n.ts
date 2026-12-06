import en from "@/dictionaries/en";
import zhHant from "@/dictionaries/zh-hant";

export const LOCALES = ["en", "zh-hant"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

/** BCP-47 tags for <html lang> and hreflang */
export const HTML_LANG: Record<Locale, string> = { en: "en", "zh-hant": "zh-Hant" };

export const hasLocale = (l: string): l is Locale => (LOCALES as readonly string[]).includes(l);

const DICTS = { en, "zh-hant": zhHant };
export type Dictionary = typeof en;
export const getDictionary = (l: Locale): Dictionary => DICTS[l];

/** "/menu" -> "/zh-hant/menu" */
export const href = (l: Locale, path = "") => `/${l}${path === "/" ? "" : path}`;

/** Pick the right string from a { en, "zh-hant" } pair */
export const t = <T,>(l: Locale, v: { en: T; "zh-hant": T }) => v[l];
