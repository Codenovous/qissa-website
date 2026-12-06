import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, href } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { SITE } from "@/content/site";
import { PageHero } from "@/components/PageHero";
import { Placeholder } from "@/components/Placeholder";
import { VisitInfo, waLink } from "@/components/VisitInfo";
import "../../inner.css";

export async function generateMetadata({ params }: PageProps<"/[lang]/reservations">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMeta(lang, "/reservations", d.meta.reserveTitle, d.meta.reserveDesc);
}

export default async function Reservations({ params }: PageProps<"/[lang]/reservations">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const r = d.reserve;
  const wa = waLink(r.whatsappMsg);
  const soon = d.common.comingSoon;
  return (
    <>
      <PageHero eyebrow={r.eyebrow} title={r.title} lede={r.intro} />
      <section className="sec parchment">
        <div className="wrap">
          <div className="cards3">
            <div className="card rv">
              <h3>{r.online}</h3>
              {SITE.bookingUrl
                ? <a className="btn ink" href={SITE.bookingUrl} target="_blank" rel="noopener noreferrer">{d.common.reserveTable}</a>
                : <p><Placeholder need="booking platform link (if any)" soon={soon} /></p>}
            </div>
            <div className="card rv">
              <h3>{r.byPhone}</h3>
              {SITE.phone
                ? <><p>{SITE.phone}</p><a className="btn ink" href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{d.common.call}</a></>
                : <p><Placeholder need="phone number" soon={soon} /></p>}
            </div>
            <div className="card rv">
              <h3>{r.byWhatsapp}</h3>
              {wa
                ? <a className="btn ink" href={wa} target="_blank" rel="noopener noreferrer">{d.common.whatsapp}</a>
                : <p><Placeholder need="WhatsApp number" soon={soon} /></p>}
            </div>
          </div>
          <p className="note-line rv">{r.groups} <Link href={href(lang, "/private-dining")}>{d.nav.privateDining} →</Link></p>
          <div className="policy rv" style={{ marginTop: 50 }}>
            <h2 className="page-title" style={{ fontSize: "2rem", textAlign: "center" }}>{r.policiesTitle}</h2>
            <ul>
              {r.policies.map((p) => <li key={p}>{p}</li>)}
              {SITE.serviceNote && <li>{SITE.serviceNote[lang]}</li>}
              <li>{d.common.pricesNote}</li>
            </ul>
          </div>
        </div>
      </section>
      <section className="sec parchment" style={{ paddingTop: 0 }}>
        <div className="wrap"><VisitInfo lang={lang} dict={d} /></div>
      </section>
    </>
  );
}
