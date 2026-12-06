import Link from "next/link";
import { Divider } from "@/components/Arch";

export default function NotFound() {
  return (
    <section className="page-hero jali" style={{ minHeight: "80svh", display: "grid", placeItems: "center" }}>
      <div className="wrap">
        <div className="eyebrow">404</div>
        <h1 className="page-title">This page is not in our story</h1>
        <p className="zh" style={{ letterSpacing: ".2em", color: "var(--gold-light)" }}>此頁不在我們的故事之中</p>
        <Divider light />
        <p><Link className="btn" href="/">Return home · 返回主頁</Link></p>
      </div>
    </section>
  );
}
