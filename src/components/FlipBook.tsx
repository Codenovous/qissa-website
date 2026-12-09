"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { MenuSection } from "@/content/menu";
import { createFlipBook, type BookLang } from "@/lib/flipbook";
import type { Dictionary, Locale } from "@/lib/i18n";
import "./flipbook.css";

export function FlipBook({ menu, lang, dict, children }: { menu: MenuSection[]; lang: Locale; dict: Dictionary; children: ReactNode }) {
  const m = dict.menu;
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const book = useRef<HTMLDivElement>(null);
  const measure = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLDivElement>(null);
  const prev = useRef<HTMLButtonElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const hint = useRef<HTMLDivElement>(null);
  const engine = useRef<ReturnType<typeof createFlipBook> | null>(null);
  const [bookLang, setBookLang] = useState<BookLang>("both");
  const [asList, setAsList] = useState(false);

  useEffect(() => {
    const zh = lang === "zh-hant";
    const e = createFlipBook({
      root: root.current!, stage: stage.current!, book: book.current!, measure: measure.current!,
      tabs: tabs.current!, counter: counter.current!, prev: prev.current!, next: next.current!, hint: hint.current!,
      menu, logo: "/brand/qissa-logo-gold.png", wordmark: "/brand/qissa-wordmark-dark.png",
      labels: {
        cover: m.cover, contents: m.contents, chapters: m.chapters, welcome: m.welcome, continued: m.continued,
        thankYou: m.thankYou, backCover: m.backCover, open: m.open, notes: m.notes,
        allergyEn: "Please inform your server of any food allergies or dietary requirements.",
        allergyZh: "如有任何食物過敏或特殊飲食需要，請告知服務員。",
        fillerImage: "/images/qissa-peacock.jpg", fillerAlt: "Qissa's illuminated crystal peacock",
        fillerEn: "Every dish, a tale from the Mughal court.",
        fillerZh: "每道菜，都是一則宮廷故事。",
        pricesNote: dict.common.pricesNote, reserve: dict.common.reserveTable, reserveHref: `/${lang}/reservations`,
        formatPages: (a, b, n) => (zh ? `第 ${a}–${b} 頁（共 ${n} 頁）` : `Pages ${a}–${b} of ${n}`),
        formatPage: (a, n) => (zh ? `第 ${a} 頁（共 ${n} 頁）` : `Page ${a} of ${n}`),
      },
    });
    engine.current = e;
    const hash = window.location.hash.slice(1);
    const start = () => e.layout(hash ? { section: hash } : undefined);
    if (document.fonts?.ready) document.fonts.ready.then(start); else start();
    return () => e.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // language mode changes the amount of text per page → re-paginate, keeping the reader's place
  const firstLang = useRef(true);
  useEffect(() => {
    if (firstLang.current) { firstLang.current = false; return; }
    engine.current?.layout();
  }, [bookLang]);
  const firstList = useRef(true);
  useEffect(() => {
    if (firstList.current) { firstList.current = false; return; }
    if (!asList) engine.current?.layout();
  }, [asList]);

  return (
    <div ref={root} className={`fb lang-${bookLang}${asList ? " as-list" : ""}`}>
      <div className="fb-toolbar">
        <div className="fb-title">
          <span className="eyebrow">Qissa · 藏梵軒</span>
          <h1>{lang === "zh-hant" ? "單點菜單" : "À La Carte"}<span className="zh">{lang === "zh-hant" ? "À La Carte" : "單點菜單"}</span></h1>
        </div>
        <div className="fb-tools">
          <div className="seg" role="group" aria-label="Language">
            {(["both", "en", "zh"] as const).map((l) => (
              <button key={l} type="button" aria-pressed={bookLang === l} onClick={() => setBookLang(l)}>
                {l === "both" ? m.langBoth : l === "en" ? m.langEn : m.langZh}
              </button>
            ))}
          </div>
          <div className="seg">
            <button type="button" aria-pressed={asList} onClick={() => setAsList((v) => !v)}>{asList ? m.book : m.list}</button>
          </div>
        </div>
      </div>

      <div ref={stage} className="fb-stage" aria-roledescription="flip book" aria-label={m.title}>
        <button ref={prev} type="button" className="nav-arrow prev" aria-label={m.prev}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 4l-8 8 8 8" /></svg>
        </button>
        <div ref={book} className="book" />
        <button ref={next} type="button" className="nav-arrow next" aria-label={m.next}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 4l8 8-8 8" /></svg>
        </button>
        <div ref={hint} className="fb-hint">{m.hint}</div>
      </div>

      <nav className="fb-controls" aria-label={m.chapters}>
        <div ref={counter} className="fb-counter" aria-live="polite" />
        <div ref={tabs} className="fb-tabs" />
      </nav>

      <div className="fb-list">{children}</div>
      <div ref={measure} className="fb-measure" aria-hidden="true" />
    </div>
  );
}
