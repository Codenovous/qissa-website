import { Divider } from "./Arch";

export function PageHero({ eyebrow, title, lede }: { eyebrow: string; title: string; lede?: string }) {
  return (
    <section className="page-hero jali">
      <div className="wrap">
        <div className="eyebrow">{eyebrow}</div>
        <h1 className="page-title">{title}</h1>
        <Divider light />
        {lede && <p className="lede">{lede}</p>}
      </div>
    </section>
  );
}
