import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale, href } from "@/lib/i18n";
import { MENU, findDish } from "@/content/menu";
import { INSTAGRAM_STRIP, PHOTOS, type PhotoKey } from "@/content/photos";
import { SITE } from "@/content/site";
import { Arch, Corners, Divider } from "@/components/Arch";
import { PhotoSlot, PhotoTile } from "@/components/PhotoSlot";
import { VisitInfo } from "@/components/VisitInfo";
import "./home.css";

const SIGNATURES = ["galouti-kebab", "shahi-pani-puri", "signature-murgh-malai-tikka", "darbar-gosht-biryani"] as const;

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  const h = d.home;
  const zh = lang === "zh-hant";

  return (
    <>
      {/* HERO */}
      <section className="hero jali">
        <Corners />
        <div className="hero-inner">
          <Arch className="hero-arch" lobes={7} inset={8} />
          <h1 className="sr-only">{h.h1}</h1>
          <Image className="hero-logo" src="/brand/qissa-logo-gold.png" alt="Qissa" width={1270} height={1155} priority sizes="(max-width: 700px) 70vw, 440px" />
          <div className="zhname zh">{SITE.nameZh}</div>
          <Divider light />
          <p className="tag">
            {zh ? <span className="zh tag-zh-main">{SITE.tagline["zh-hant"]}</span> : <>Macau&apos;s First Royal Indo-Persian<br />Mughlai Restaurant</>}
            <span className="zh tag-sub">{zh ? SITE.tagline.en : SITE.tagline["zh-hant"]}</span>
          </p>
          <div className="ctas btn-row">
            <Link className="btn solid" href={href(lang, "/reservations")}>{d.common.reserveTable}</Link>
            <Link className="btn" href={href(lang, "/menu")}>{d.common.openMenu}</Link>
          </div>
        </div>
        <div className="scroll-cue">{h.cue}</div>
      </section>

      {/* STORY */}
      <section className="sec parchment home-story">
        <div className="wrap grid2">
          <PhotoSlot photo={PHOTOS.peacock} comingLabel={d.common.photoComing} className="rv" sizes="(max-width: 960px) 90vw, 40vw" />
          <div className="rv">
            <div className="eyebrow">{h.storyEyebrow}</div>
            <h2 className="big-h">{h.storyTitleA} <em>{h.storyTitleEm}</em> {h.storyTitleB}</h2>
            <p>{h.storyP1}</p>
            <p>{h.storyP2}</p>
            <Link className="btn ink" href={href(lang, "/story")}>{d.common.readStory}</Link>
          </div>
        </div>
      </section>

      {/* SIGNATURES */}
      <section className="sec jali">
        <div className="wrap">
          <div className="head rv"><div className="eyebrow">{h.sigEyebrow}</div><h2>{h.sigTitle}</h2><div className="sub">{h.sigZh}</div></div>
          <div className="dishes">
            {SIGNATURES.map((id) => {
              const it = findDish(id);
              return (
                <article className="dcard rv" key={id}>
                  <PhotoSlot photo={PHOTOS[id as PhotoKey]} comingLabel={d.common.photoComing} sizes="(max-width: 520px) 80vw, (max-width: 960px) 45vw, 25vw" />
                  <h3>{zh ? it.zh : it.en}{!zh && it.tag && <i> ({it.tag})</i>}</h3>
                  <span className="zh dz-name">{zh ? it.en : it.zh}</span>
                  <p>{zh ? it.dz : it.d}</p>
                  <div className="price"><small>MOP</small>{it.price}</div>
                </article>
              );
            })}
          </div>
          <div className="center rv"><Link className="btn" href={href(lang, "/menu")}>{d.common.openMenu}</Link></div>
        </div>
      </section>

      {/* RITUALS */}
      <section className="sec parchment">
        <div className="wrap">
          <div className="head rv"><div className="eyebrow">{h.ritEyebrow}</div><h2>{h.ritTitle}</h2><div className="sub">{h.ritZh}</div></div>
          <div className="rit rv">
            {h.rituals.map((r) => (
              <article key={r.n}><div className="num">{r.n}</div><h3>{r.title}</h3><div className="sub">{r.zh}</div><p>{r.text}</p></article>
            ))}
          </div>
        </div>
      </section>

      {/* MENU TEASER */}
      <section className="sec jali teaser">
        <div className="wrap grid2">
          <div className="closed-book rv">
            <Link href={href(lang, "/menu")} aria-label={d.common.openMenu}>
              <span className="pages" />
              <span className="cov jali"><Image src="/brand/qissa-logo-gold.png" alt="" width={1270} height={1155} sizes="220px" /></span>
            </Link>
          </div>
          <div className="rv">
            <div className="eyebrow">{h.teaserEyebrow}</div>
            <h2 className="big-h">{h.teaserTitle}</h2>
            <p className="soft">{h.teaserText}</p>
            <ul className="chapters">
              {MENU.map((s) => <li key={s.id}>{zh ? s.zh.replace(/（.*）/, "") : s.title}<span className="zh">{zh ? s.title : s.zh.replace(/（.*）/, "")}</span></li>)}
            </ul>
            <Link className="btn solid" href={href(lang, "/menu")}>{d.common.openMenu}</Link>
          </div>
        </div>
      </section>

      {/* PRIVATE DINING */}
      <section className="sec parchment private-band">
        <div className="wrap grid2">
          <div className="rv">
            <div className="eyebrow">{h.privateEyebrow}</div>
            <h2 className="big-h">{h.privateTitle}</h2>
            <p>{h.privateText}</p>
            <Link className="btn ink" href={href(lang, "/private-dining")}>{d.common.enquire}</Link>
          </div>
          <PhotoSlot photo={PHOTOS.privateDining} comingLabel={d.common.photoComing} className="rv wide" sizes="(max-width: 960px) 90vw, 45vw" />
        </div>
      </section>

      {/* INSTAGRAM */}
      <section className="sec fleuron-bg">
        <div className="wrap">
          <div className="head rv"><div className="eyebrow">{h.galleryEyebrow}</div><h2>{h.galleryTitle}</h2></div>
          <div className="ig-strip rv">
            {INSTAGRAM_STRIP.map((p, i) => <PhotoTile key={i} photo={p} />)}
          </div>
          <div className="center rv">
            <a className="btn" href={SITE.instagram} target="_blank" rel="noopener noreferrer">{d.gallery.follow}</a>
          </div>
        </div>
      </section>

      {/* VISIT */}
      <section className="sec parchment" id="visit">
        <div className="wrap">
          <div className="head rv"><div className="eyebrow">{h.visitEyebrow}</div><h2>{h.visitTitle}</h2><div className="sub">{h.visitZh}</div></div>
          <VisitInfo lang={lang} dict={d} />
        </div>
      </section>
    </>
  );
}
