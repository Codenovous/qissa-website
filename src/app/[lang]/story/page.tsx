import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, href } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PHOTOS } from "@/content/photos";
import { PageHero } from "@/components/PageHero";
import { PhotoSlot } from "@/components/PhotoSlot";
import { Placeholder } from "@/components/Placeholder";
import { Divider } from "@/components/Arch";
import "../../inner.css";

/** Chef section is hidden until the client sends the chef's name, story and portrait. Set to true (and fill dictionaries story.chefText + PHOTOS.storyChef) to show it. */
const SHOW_CHEF = false;

export async function generateMetadata({ params }: PageProps<"/[lang]/story">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMeta(lang, "/story", d.meta.storyTitle, d.meta.storyDesc);
}

export default async function Story({ params }: PageProps<"/[lang]/story">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const s = d.story;
  return (
    <>
      <PageHero eyebrow={s.eyebrow} title={s.title} lede={s.intro} />
      <section className="sec parchment">
        <div className="wrap prose-grid">
          <PhotoSlot photo={PHOTOS.peacock} comingLabel={d.common.photoComing} className="rv" sizes="(max-width: 900px) 90vw, 40vw" />
          <div className="rv">
            {s.chapters.map((c, i) => (
              <div className="chapter" key={i}>
                <div className="num">{["I", "II", "III"][i]}</div>
                <div><h3>{c.title}</h3><p>{c.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {SHOW_CHEF ? (
        <section className="sec jali">
          <div className="wrap prose-grid flip">
            <div className="prose rv">
              <div className="eyebrow">{s.eyebrow}</div>
              <h2>{s.chefTitle}</h2>
              <p><Placeholder need="chef name, background & photo" soon={s.chefText} /></p>
              <div className="btn-row">
                <Link className="btn solid" href={href(lang, "/reservations")}>{d.common.reserveTable}</Link>
                <Link className="btn" href={href(lang, "/menu")}>{d.common.openMenu}</Link>
              </div>
            </div>
            <PhotoSlot photo={PHOTOS.storyChef} comingLabel={d.common.photoComing} className="rv" />
          </div>
        </section>
      ) : (
        <section className="sec jali">
          <div className="wrap head rv" style={{ marginBottom: 0 }}>
            <div className="eyebrow">{d.reserve.eyebrow}</div>
            <h2>{d.reserve.title}</h2>
            <Divider light />
            <div className="btn-row" style={{ justifyContent: "center", marginTop: 28 }}>
              <Link className="btn solid" href={href(lang, "/reservations")}>{d.common.reserveTable}</Link>
              <Link className="btn" href={href(lang, "/menu")}>{d.common.openMenu}</Link>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
