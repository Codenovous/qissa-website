import Link from "next/link";
import { SITE } from "@/content/site";
import type { Dictionary, Locale } from "@/lib/i18n";
import { Placeholder } from "./Placeholder";
import "./visit.css";

const DAY_ZH: Record<string, string> = { Monday: "星期一", Tuesday: "星期二", Wednesday: "星期三", Thursday: "星期四", Friday: "星期五", Saturday: "星期六", Sunday: "星期日" };

export const waLink = (msg: string) => (SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}` : null);

export function VisitInfo({ lang, dict, showMap = true }: { lang: Locale; dict: Dictionary; showMap?: boolean }) {
  const c = dict.common;
  const soon = c.comingSoon;
  const zh = lang === "zh-hant";
  const days = (ds: string[]) => (ds.length > 2 ? `${zh ? DAY_ZH[ds[0]] : ds[0].slice(0, 3)} – ${zh ? DAY_ZH[ds[ds.length - 1]] : ds[ds.length - 1].slice(0, 3)}` : ds.map((x) => (zh ? DAY_ZH[x] : x.slice(0, 3))).join(", "));
  const wa = waLink(dict.reserve.whatsappMsg);
  return (
    <div className={`visit-grid${showMap ? "" : " no-map"}`}>
      <div className="info rv">
        <dl>
          <dt>{c.address}</dt>
          <dd>{SITE.address ? SITE.address[lang] : <Placeholder need="address (EN + 中文)" soon={soon} />}</dd>
          <dt>{c.hours}</dt>
          <dd>
            {SITE.hours ? (
              <ul className="hours">{SITE.hours.map((h, i) => <li key={i}><span>{h.label[lang]} · {days(h.days)}</span><b>{h.opens} – {h.closes}</b></li>)}</ul>
            ) : <Placeholder need="opening hours" soon={soon} />}
          </dd>
          <dt>{c.phone}</dt>
          <dd>{SITE.phone ? <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a> : <Placeholder need="phone / WhatsApp" soon={soon} />}</dd>
          {SITE.email && (<><dt>{c.email}</dt><dd><a href={`mailto:${SITE.email}`}>{SITE.email}</a></dd></>)}
          <dt>{c.follow}</dt>
          <dd><a href={SITE.instagram} target="_blank" rel="noopener noreferrer">{SITE.instagramHandle}</a></dd>
        </dl>
        <div className="btn-row">
          <Link className="btn ink" href={`/${lang}/reservations`}>{c.reserveTable}</Link>
          {wa && <a className="btn ink" href={wa} target="_blank" rel="noopener noreferrer">{c.whatsapp}</a>}
          {SITE.mapLink && <a className="btn ink" href={SITE.mapLink} target="_blank" rel="noopener noreferrer">{c.directions}</a>}
        </div>
      </div>
      {showMap && (
        <div className="map rv">
          {SITE.mapEmbedUrl ? (
            <iframe src={SITE.mapEmbedUrl} title="Map: Qissa 藏梵軒" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
          ) : (
            <span>{dict.contact.mapComing} <Placeholder need="Google Maps embed link" soon="" /></span>
          )}
        </div>
      )}
    </div>
  );
}
