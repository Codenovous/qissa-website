import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import Image from "next/image";
import { VisitInfo } from "@/components/VisitInfo";
import { PHOTOS } from "@/content/photos";
import "../../inner.css";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMeta(lang, "/contact", d.meta.contactTitle, d.meta.contactDesc);
}

export default async function Contact({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  return (
    <>
      <PageHero eyebrow={d.contact.eyebrow} title={d.contact.title} lede={d.contact.intro} />
      <section className="sec parchment"><div className="wrap"><VisitInfo lang={lang} dict={d} /></div></section>
      <section className="sec jali">
        <div className="wrap prose-grid">
          <figure className="framed rv">
            <Image src={PHOTOS.entrance.src} alt={PHOTOS.entrance.alt} width={PHOTOS.entrance.w} height={PHOTOS.entrance.h} sizes="(max-width: 900px) 90vw, 50vw" />
          </figure>
          <div className="prose rv">
            <div className="eyebrow">{d.contact.findEyebrow}</div>
            <h2>{d.contact.findTitle}</h2>
            <p>{d.contact.findText}</p>
          </div>
        </div>
      </section>
    </>
  );
}
