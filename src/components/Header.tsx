"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import "./header.css";

type Labels = { home: string; story: string; menu: string; privateDining: string; gallery: string; contact: string; reserve: string; openMenu: string };

export function Header({ lang, labels, langLabel, otherLangLabel }: {
  lang: Locale; labels: Labels; langLabel: string; otherLangLabel: string;
}) {
  const path = usePathname() || `/${lang}`;
  const [scrolled, setScrolled] = useState(false);
  // menu is "open at" a path, so it closes itself on navigation
  const [openAt, setOpenAt] = useState<string | null>(null);
  const open = openAt === path;
  const solid = /\/menu\/?$/.test(path);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const other: Locale = lang === "en" ? "zh-hant" : "en";
  const otherPath = path.replace(/^\/(en|zh-hant)(?=\/|$)/, `/${other}`);
  const items: [string, string][] = [
    ["", labels.home],
    ["/story", labels.story],
    ["/menu", labels.menu],
    ["/private-dining", labels.privateDining],
    ["/gallery", labels.gallery],
    ["/contact", labels.contact],
  ];

  return (
    <header className={`site-nav${scrolled || solid ? " scrolled" : ""}${open ? " open" : ""}`}>
      <div className="wrap">
        <Link className="logo" href={`/${lang}`} aria-label="Qissa 藏梵軒">
          <Image src="/brand/qissa-logo-gold.png" alt="Qissa 藏梵軒" width={1270} height={1155} priority />
        </Link>
        <nav aria-label="Main">
          <ul>
            {items.map(([p, l]) => (
              <li key={p}>
                <Link href={`/${lang}${p}`} aria-current={path === `/${lang}${p}` ? "page" : undefined}>{l}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="right">
          <Link className="lang" href={otherPath} hrefLang={other === "en" ? "en" : "zh-Hant"} lang={other === "en" ? "en" : "zh-Hant"}>
            <span className="cur">{langLabel}</span> / <span>{otherLangLabel}</span>
          </Link>
          <Link className="btn" href={`/${lang}/reservations`}>{labels.reserve}</Link>
          <button className="burger" aria-label={labels.openMenu} aria-expanded={open} onClick={() => setOpenAt(open ? null : path)}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4">
              {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M3 7h18M3 12h18M3 17h18" />}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
