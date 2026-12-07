import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Cinzel, Cormorant_Garamond, EB_Garamond, Noto_Serif_TC } from "next/font/google";
import "../globals.css";
import { getDictionary, hasLocale, HTML_LANG, LOCALES } from "@/lib/i18n";
import { pageMeta, restaurantJsonLd } from "@/lib/seo";
import { siteUrl } from "@/content/site";
import { ACTIVE_THEME, palette, themeVars } from "@/content/theme";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArchClipDefs } from "@/components/Arch";
import { RevealObserver } from "@/components/RevealObserver";
import { JsonLd } from "@/components/JsonLd";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--f-cormorant", display: "swap" });
const cinzel = Cinzel({ subsets: ["latin"], weight: ["400", "600"], variable: "--f-cinzel", display: "swap" });
const garamond = EB_Garamond({ subsets: ["latin"], style: ["normal", "italic"], variable: "--f-garamond", display: "swap" });
const notoTC = Noto_Serif_TC({ weight: ["400", "600"], variable: "--f-notoserif-tc", display: "swap", preload: false });

export async function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: palette().royalDeep, width: "device-width", initialScale: 1, viewportFit: "cover" };

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return {
    metadataBase: new URL(siteUrl()),
    ...pageMeta(lang, "", d.meta.homeTitle, d.meta.homeDesc),
    title: { default: d.meta.homeTitle, template: "%s · Qissa 藏梵軒 Macau" },
    applicationName: "Qissa 藏梵軒",
    formatDetection: { telephone: false },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  return (
    <html lang={HTML_LANG[lang]} className={`${cormorant.variable} ${cinzel.variable} ${garamond.variable} ${notoTC.variable}`} data-theme={ACTIVE_THEME} style={themeVars()} suppressHydrationWarning>
      <head>
        {/* lets CSS show the server-rendered menu list only when JavaScript is unavailable */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <a className="sr-only" href="#main">Skip to content</a>
        <ArchClipDefs />
        <Header lang={lang} labels={d.nav} langLabel={d.langLabel} otherLangLabel={d.otherLangLabel} />
        <main id="main">{children}</main>
        <Footer lang={lang} dict={d} />
        <RevealObserver />
        <JsonLd data={restaurantJsonLd(lang)} />
      </body>
    </html>
  );
}
