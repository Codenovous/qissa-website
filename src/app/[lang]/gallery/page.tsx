import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { GALLERY } from "@/content/photos";
import { SITE, showPlaceholders } from "@/content/site";
import { PageHero } from "@/components/PageHero";
import { PhotoSlot } from "@/components/PhotoSlot";
import "../../inner.css";

export async function generateMetadata({ params }: PageProps<"/[lang]/gallery">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMeta(lang, "/gallery", d.meta.galleryTitle, d.meta.galleryDesc);
}

export default async function Gallery({ params }: PageProps<"/[lang]/gallery">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  return (
    <>
      <PageHero eyebrow={d.gallery.eyebrow} title={d.gallery.title} lede={d.gallery.intro} />
      <section className="sec parchment">
        <div className="wrap">
          <div className="gallery-grid">
            {GALLERY.filter((p) => p.src || p.video || showPlaceholders()).map((ph, i) => <PhotoSlot key={i} photo={ph} comingLabel={d.common.photoComing} className="rv" sizes="(max-width: 900px) 45vw, 30vw" />)}
          </div>
          <div className="note-line rv">
            <a className="btn ink" href={SITE.instagram} target="_blank" rel="noopener noreferrer">{d.gallery.follow}</a>
          </div>
        </div>
      </section>
    </>
  );
}
