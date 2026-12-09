import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PHOTOS } from "@/content/photos";
import { SITE } from "@/content/site";
import { PageHero } from "@/components/PageHero";
import { PhotoSlot } from "@/components/PhotoSlot";
import { EnquiryForm } from "@/components/EnquiryForm";
import "../../inner.css";

export async function generateMetadata({ params }: PageProps<"/[lang]/private-dining">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMeta(lang, "/private-dining", d.meta.privateTitle, d.meta.privateDesc);
}

export default async function PrivateDining({ params }: PageProps<"/[lang]/private-dining">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const p = d.private;
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} lede={p.intro} />
      <section className="sec jali">
        <div className="wrap cards3">
          {p.features.map((f) => <div className="card rv" key={f.title}><h3>{f.title}</h3><p>{f.text}</p></div>)}
        </div>
      </section>
      <section className="sec parchment">
        <div className="wrap prose-grid">
          <PhotoSlot photo={PHOTOS.privateDining} comingLabel={d.common.photoComing} className="rv" />
          <div className="prose rv">
            <div className="eyebrow">{p.eyebrow}</div>
            {SITE.whatsapp || SITE.email ? (
              <>
                <h2>{p.formTitle}</h2>
                <EnquiryForm labels={p} whatsapp={SITE.whatsapp} email={SITE.email} />
              </>
            ) : (
              <>
                <h2>{p.callTitle}</h2>
                <p>{p.callText}</p>
                {SITE.phone && (
                  <div className="btn-row">
                    <a className="btn ink" href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{d.common.call} {SITE.phone}</a>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
