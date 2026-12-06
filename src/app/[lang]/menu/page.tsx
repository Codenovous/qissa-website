import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { menuJsonLd, pageMeta } from "@/lib/seo";
import { MENU } from "@/content/menu";
import { FlipBook } from "@/components/FlipBook";
import { MenuList } from "@/components/MenuList";
import { JsonLd } from "@/components/JsonLd";

export async function generateMetadata({ params }: PageProps<"/[lang]/menu">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMeta(lang, "/menu", d.meta.menuTitle, d.meta.menuDesc);
}

export default async function MenuPage({ params }: PageProps<"/[lang]/menu">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  return (
    <div className="fleuron-bg">
      <FlipBook menu={MENU} lang={lang} dict={d}>
        <MenuList lang={lang} allergy={d.common.allergy} pricesNote={d.common.pricesNote} />
      </FlipBook>
      <JsonLd data={menuJsonLd(lang)} />
    </div>
  );
}
