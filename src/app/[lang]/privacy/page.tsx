import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, hasLocale } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import "../../inner.css";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const d = getDictionary(lang);
  return pageMeta(lang, "/privacy", d.meta.privacyTitle, d.meta.privacyDesc);
}

export default async function Privacy({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const d = getDictionary(lang);
  return (
    <>
      <PageHero eyebrow="Qissa 藏梵軒" title={d.privacy.title} />
      <section className="sec parchment">
        <div className="wrap policy">{d.privacy.body.map((p, i) => <p key={i}>{p}</p>)}</div>
      </section>
    </>
  );
}
