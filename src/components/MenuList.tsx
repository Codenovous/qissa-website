import { MENU } from "@/content/menu";
import type { Locale } from "@/lib/i18n";
import { Divider } from "./Arch";

/** Full menu as semantic HTML — server-rendered for SEO, no-JS visitors and the "List" view. */
export function MenuList({ lang, allergy, pricesNote }: { lang: Locale; allergy: string; pricesNote: string }) {
  const zh = lang === "zh-hant";
  return (
    <div className="menu-list">
      {MENU.map((sec) => (
        <section key={sec.id} id={sec.id} className="ml-sec parchment" aria-labelledby={`h-${sec.id}`}>
          <header className="sec-title">
            <h2 id={`h-${sec.id}`}>{zh ? sec.zh : sec.title}</h2>
            <div className="sub"><span className="zh">{zh ? sec.title : sec.zh}</span>{sec.sub && <i>{sec.sub}</i>}</div>
            <Divider />
            {sec.note && <p className="note">{zh ? sec.notez || sec.note : sec.note}</p>}
          </header>
          {sec.group && <h3 className="group">{sec.group}<span className="zh">{sec.groupz}</span></h3>}
          <ul className="ml-items">
            {sec.items.map((it) => (
              <li key={it.id} className="dish" id={it.id}>
                <h3 lang={zh ? "zh-Hant" : "en"}>
                  {zh ? it.zh : it.en}{it.tag && !zh && <span className="tag"> ({it.tag})</span>}{" "}
                  <span className="zh" lang={zh ? "en" : "zh-Hant"}>{zh ? it.en : it.zh}</span>
                </h3>
                <span className="price"><small>MOP</small>{it.price}</span>
                <p className="d" lang="en">{it.d}</p>
                <p className="dz" lang="zh-Hant">{it.dz}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="ml-foot">{allergy} {pricesNote}</p>
    </div>
  );
}
