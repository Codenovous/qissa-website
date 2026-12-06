import Link from "next/link";
import Image from "next/image";
import { Divider } from "./Arch";
import { SITE } from "@/content/site";
import type { Dictionary, Locale } from "@/lib/i18n";
import "./footer.css";

async function year() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer({ lang, dict }: { lang: Locale; dict: Dictionary }) {
  const n = dict.nav;
  const links: [string, string][] = [
    ["", n.home], ["/story", n.story], ["/menu", n.menu], ["/private-dining", n.privateDining],
    ["/gallery", n.gallery], ["/contact", n.contact], ["/reservations", n.reserve],
  ];
  return (
    <footer className="site-footer fleuron-bg">
      <div className="wrap">
        <Image src="/brand/qissa-logo-gold.png" alt="Qissa 藏梵軒" width={1270} height={1155} className="f-logo" />
        <div className="f-zh zh">{SITE.nameZh}</div>
        <Divider light />
        <p className="f-tag">{SITE.tagline[lang]}</p>
        <nav className="f-links" aria-label="Footer">
          {links.map(([p, l]) => <Link key={p} href={`/${lang}${p}`}>{l}</Link>)}
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>
        </nav>
        <small>
          © {await year()} Qissa 藏梵軒 · Macau · {dict.footer.rights} ·{" "}
          <Link href={`/${lang}/privacy`}>{dict.footer.privacy}</Link>
        </small>
      </div>
    </footer>
  );
}
