/**
 * Flip-book engine (framework-free, client only).
 * - Paginates menu sections into fixed-size pages by measuring real DOM, so nothing overflows
 *   at any viewport or language mode.
 * - Desktop: two-page spread. Mobile (< 900px): single page.
 * - Arrows, keyboard, tap, drag-to-turn (page follows the pointer), swipe, chapter tabs.
 */
import type { MenuItem, MenuSection } from "@/content/menu";
import { archPath } from "./arch";

export type BookLang = "both" | "en" | "zh";
export type BookLabels = {
  cover: string; contents: string; chapters: string; welcome: string; continued: string;
  thankYou: string; backCover: string; open: string; notes: string; allergyEn: string; allergyZh: string;
  /** spread-mode filler page (keeps the page count even): framed photo + a line of copy */
  fillerImage: string; fillerAlt: string; fillerEn: string; fillerZh: string;
  pricesNote: string; reserve: string; reserveHref: string;
  formatPages: (a: number, b: number, total: number) => string;
  formatPage: (a: number, total: number) => string;
};
type Page = { html: string; label: string; section?: string; items?: string[]; key?: string; contents?: boolean };
type Leaf = HTMLDivElement & { _t?: number; _s?: number };

const DUR = 950;

/** inverse of the symmetric ease-in-out used for turns (approximated by smoothstep): eased progress → time fraction */
function easeInv(y: number) {
  let lo = 0, hi = 1;
  for (let i = 0; i < 20; i++) {
    const m = (lo + hi) / 2;
    if (3 * m * m - 2 * m * m * m < y) lo = m; else hi = m;
  }
  return (lo + hi) / 2;
}

export function createFlipBook(opts: {
  root: HTMLElement; stage: HTMLElement; book: HTMLElement; measure: HTMLElement;
  tabs: HTMLElement; counter: HTMLElement; prev: HTMLButtonElement; next: HTMLButtonElement; hint: HTMLElement;
  menu: MenuSection[]; labels: BookLabels; logo: string; wordmark: string;
}) {
  const { root, stage, book, measure, tabs, counter, prevBtn, nextBtn, hint, menu, L } = {
    ...opts, prevBtn: opts.prev, nextBtn: opts.next, L: opts.labels,
  };
  const S = {
    mode: "spread" as "spread" | "single", pw: 0, ph: 0, pages: [] as Page[], leaves: [] as Leaf[],
    flipped: 0, sectionStart: {} as Record<string, number>,
  };
  let zTop = 1000;
  let suppressClick = false;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /** show exactly one face of a leaf */
  const setSide = (leaf: Leaf, back: boolean) => {
    leaf.classList.toggle("side-back", back);
    leaf.classList.toggle("side-front", !back);
  };
  /** swap the visible face when the turn passes 90° */
  const sideAt = (leaf: Leaf, back: boolean, ms: number) => {
    window.clearTimeout(leaf._s);
    if (reduceMotion || ms <= 0) setSide(leaf, back);
    else leaf._s = window.setTimeout(() => setSide(leaf, back), ms);
  };

  /* ---------------- templates ---------------- */
  const head = () => `
    <div class="pg-head">
      <span><img src="${opts.wordmark}" alt="" draggable="false"><span class="zhmark">藏梵軒</span></span>
      <span class="orn">✺</span>
      <span class="r">À La Carte<span class="zh">單點菜單</span></span>
    </div>`;
  const foot = (n: number) => `
    <div class="pg-foot">
      <span><span class="en-opt">${L.allergyEn}</span> <span class="zh zh-opt">${L.allergyZh}</span></span>
      <span class="no">${n}</span>
    </div>`;
  const dishHTML = (it: MenuItem) => `
    <article class="dish">
      <h3>${it.en}${it.tag ? ` <span class="tag">(${it.tag})</span>` : ""} <span class="zh">${it.zh}</span></h3>
      <span class="price"><small>MOP</small>${it.price}</span>
      <p class="d">${it.d}</p>
      ${it.dz ? `<p class="dz">${it.dz}</p>` : ""}
    </article>`;
  const titleHTML = (sec: MenuSection, cont: boolean) =>
    cont
      ? `<div class="sec-title cont"><h2>${sec.title} <span class="cont-l">· ${L.continued}</span></h2></div>`
      : `<div class="sec-title">
          <h2>${sec.title}</h2>
          <div class="sub"><span class="zh">${sec.zh}</span>${sec.sub ? `<i>${sec.sub}</i>` : ""}</div>
          <div class="divider"><i></i></div>
          ${sec.note ? `<p class="note en-opt">${sec.note}</p>` : ""}
          ${sec.notez ? `<p class="note zh zh-opt">${sec.notez}</p>` : ""}
        </div>
        ${sec.group ? `<div class="group">${sec.group}<span class="zh">${sec.groupz}</span></div>` : ""}`;
  const paperShell = (inner: string, n: number) =>
    `<div class="page paper fleuron-bg"><div class="sheet parchment">${head()}<div class="pg-body">${inner}</div>${foot(n)}</div></div>`;
  const archSvg = (lobes: number, inset: number) => {
    const d = archPath(200, 300, lobes);
    return `<svg viewBox="-4 -4 208 308" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.4" vector-effect="non-scaling-stroke"/><g transform="translate(${inset},${inset * 1.4}) scale(${(200 - 2 * inset) / 200},${(300 - inset * 1.4) / 300})"><path d="${d}" fill="none" stroke="currentColor" stroke-opacity=".55" stroke-width="1" vector-effect="non-scaling-stroke"/></g></svg>`;
  };
  const coverHTML = () => `
    <div class="page cover jali">
      <div class="frame"></div>
      <div class="cover-arch">${archSvg(6, 7)}</div>
      <div class="cover-inner">
        <img src="${opts.logo}" alt="Qissa" draggable="false">
        <div class="zhname zh">藏梵軒</div>
        <div class="alc">À La Carte</div>
        <div class="alc-zh zh">單點菜單</div>
      </div>
      <div class="cover-tag">Macau's First Royal<br>Indo-Persian Mughlai Restaurant<span class="zh">澳門首間皇家印度波斯蒙兀兒餐廳</span></div>
      <div class="open-hint">${L.open}</div>
    </div>`;
  const backHTML = () => `
    <div class="page cover jali">
      <div class="frame"></div>
      <div class="cover-inner back">
        <img src="${opts.logo}" alt="Qissa" draggable="false">
        <div class="divider light"><i></i></div>
        <div class="zhname zh">藏梵軒</div>
      </div>
      <div class="cover-tag" style="bottom:7%">@qissamacau</div>
    </div>`;
  const contentsHTML = () =>
    paperShell(
      `<div class="sec-title"><h2>${L.chapters}</h2><div class="sub"><span class="zh">目錄</span><i>Contents</i></div><div class="divider"><i></i></div></div>
       <p class="welcome">${L.welcome}</p>
       <ol class="toc">${menu
         .map((s) => `<li><button type="button" data-goto="${S.sectionStart[s.id]}">${s.title} <span class="zh">${s.zh}</span><span class="dots"></span><span class="n">${S.sectionStart[s.id]}</span></button></li>`)
         .join("")}</ol>`,
      1,
    );
  const endHTML = (n: number) =>
    paperShell(
      `<div class="center-col">
        <div class="big">Thank you</div><div class="zh thanks-zh">多謝光臨</div>
        <div class="divider"><i></i></div>
        <p class="en-opt">${L.allergyEn}</p>
        <p class="zh zh-opt">${L.allergyZh}</p>
        <p style="margin-top:1em"><a class="btn ink" href="${L.reserveHref}">${L.reserve}</a></p>
        <p class="small">${L.pricesNote}</p>
      </div>`,
      n,
    );
  const fillerArch = archPath(200, 300, 6, false);
  const fillerHTML = (n: number) =>
    paperShell(
      `<div class="center-col filler">
        <svg class="filler-art" viewBox="-10 -10 220 320" role="img" aria-label="${L.fillerAlt}">
          <defs><clipPath id="fb-filler-${n}"><path d="${fillerArch}"/></clipPath></defs>
          <image href="${L.fillerImage}" x="0" y="0" width="200" height="300" preserveAspectRatio="xMidYMid slice" clip-path="url(#fb-filler-${n})"/>
          <path d="${fillerArch}" fill="none" stroke="currentColor" stroke-width="1.6"/>
          <path d="${fillerArch}" fill="none" stroke="currentColor" stroke-width=".6" opacity=".55" transform="translate(-6 -6) scale(1.06 1.04)"/>
        </svg>
        <p class="filler-quote en-opt"><i>${L.fillerEn}</i></p>
        <p class="filler-quote zh zh-opt">${L.fillerZh}</p>
      </div>`,
      n,
    );

  /* ---------------- layout + pagination ---------------- */
  function computeSize() {
    const W = stage.clientWidth;
    const H = stage.clientHeight;
    S.mode = window.innerWidth >= 900 ? "spread" : "single";
    if (S.mode === "spread") {
      let ph = Math.min(H - 30, 880);
      let pw = ph * 0.72;
      const maxPw = (W - 180) / 2;
      if (pw > maxPw) { pw = maxPw; ph = pw / 0.72; }
      S.pw = Math.round(pw); S.ph = Math.round(ph);
    } else {
      const pw = Math.min(W - 20, 470);
      const ph = Math.min(H - 96, pw * 1.75);
      S.pw = Math.round(pw); S.ph = Math.round(Math.max(ph, 400));
    }
    root.classList.toggle("single", S.mode === "single");
    book.style.setProperty("--pw", S.pw + "px");
    book.style.setProperty("--ph", S.ph + "px");
    book.style.setProperty("--cols", S.mode === "spread" ? "2" : "1");
    book.style.setProperty("--leaf-left", S.mode === "spread" ? S.pw + "px" : "0px");
    measure.style.width = S.pw + "px";
    measure.style.height = S.ph + "px";
    measure.style.setProperty("--pw", S.pw + "px");
  }

  function paginate() {
    const pages: Page[] = [
      { html: coverHTML(), label: L.cover, key: "cover" },
      { html: "", label: L.contents, contents: true, key: "contents" },
    ];
    S.sectionStart = {};
    for (const sec of menu) {
      S.sectionStart[sec.id] = pages.length;
      let cont = false;
      let idx = 0;
      while (idx < sec.items.length) {
        measure.innerHTML = paperShell(titleHTML(sec, cont), pages.length);
        const body = measure.querySelector(".pg-body") as HTMLElement;
        let placed = 0;
        while (idx < sec.items.length) {
          body.insertAdjacentHTML("beforeend", dishHTML(sec.items[idx]));
          if (body.scrollHeight > body.clientHeight + 1 && placed > 0) { body.lastElementChild!.remove(); break; }
          idx++; placed++;
        }
        pages.push({ html: measure.innerHTML, section: sec.id, label: sec.title, items: sec.items.slice(idx - placed, idx).map((i) => i.id) });
        cont = true;
      }
    }
    if (S.mode === "spread" && pages.length % 2 === 1) pages.push({ html: fillerHTML(pages.length), label: L.notes, key: "notes" });
    pages.push({ html: endHTML(pages.length), label: L.thankYou, key: "end" });
    pages.push({ html: backHTML(), label: L.backCover, key: "back" });
    pages[1].html = contentsHTML();
    measure.innerHTML = "";
    S.pages = pages;
  }

  function buildLeaves() {
    book.innerHTML = "";
    S.leaves = [];
    const P = S.pages;
    const verso = `<div class="page parchment"></div>`;
    const pairs: [string, string][] =
      S.mode === "spread"
        ? Array.from({ length: P.length / 2 }, (_, k) => [P[2 * k].html, P[2 * k + 1].html])
        : P.map((p) => [p.html, verso]);
    pairs.forEach(([f, b], i) => {
      const leaf = document.createElement("div") as Leaf;
      leaf.className = "leaf side-front";
      leaf.innerHTML = `<div class="face front">${f}${i < pairs.length - 1 ? '<span class="curl"></span>' : ""}</div><div class="face back">${b}</div>`;
      book.appendChild(leaf);
      S.leaves.push(leaf);
    });
  }

  /* ---------------- state ---------------- */
  const maxFlip = () => (S.mode === "spread" ? S.leaves.length : S.leaves.length - 1);
  const pageToFlip = (p: number) => (S.mode === "spread" ? Math.floor((p + 1) / 2) : p);

  function updateZ() {
    const n = S.leaves.length;
    S.leaves.forEach((leaf, i) => {
      if (leaf.classList.contains("turning") || leaf.classList.contains("dragging")) return;
      leaf.style.zIndex = String(i < S.flipped ? i + 1 : 2 * n - i);
    });
  }
  function settle(leaf: Leaf) {
    window.clearTimeout(leaf._t);
    leaf._t = window.setTimeout(() => { leaf.classList.remove("turning"); updateZ(); }, DUR + 40);
  }
  function turn(i: number, toFlipped: boolean) {
    const leaf = S.leaves[i];
    if (!leaf) return;
    leaf.classList.add("turning");
    leaf.style.zIndex = String(++zTop);
    leaf.classList.toggle("flipped", toFlipped);
    sideAt(leaf, toFlipped, DUR / 2);
    settle(leaf);
  }
  function setFlipped(target: number, animate = true) {
    target = Math.max(0, Math.min(maxFlip(), target));
    const from = S.flipped;
    if (target === from) return renderUI();
    if (!animate) {
      S.flipped = target;
      S.leaves.forEach((l, i) => { l.style.transition = "none"; l.classList.toggle("flipped", i < target); sideAt(l, i < target, 0); });
      updateZ();
      void book.offsetWidth;
      S.leaves.forEach((l) => (l.style.transition = ""));
      return renderUI();
    }
    const dir = target > from ? 1 : -1;
    const steps = Math.abs(target - from);
    const gap = steps > 1 ? Math.min(110, 600 / steps) : 0;
    for (let s = 0; s < steps; s++) {
      const i = dir > 0 ? from + s : from - 1 - s;
      window.setTimeout(() => turn(i, dir > 0), s * gap);
    }
    S.flipped = target;
    renderUI();
    dismissHint();
  }
  const next = () => setFlipped(S.flipped + 1);
  const prev = () => setFlipped(S.flipped - 1);
  const goPage = (p: number) => setFlipped(pageToFlip(p));

  function renderUI() {
    const f = S.flipped;
    const N = S.pages.length - 1;
    const shift = S.mode === "spread" ? (f === 0 ? -S.pw / 2 : f === S.leaves.length ? S.pw / 2 : 0) : 0;
    book.style.setProperty("--shift", shift + "px");
    prevBtn.disabled = f === 0;
    nextBtn.disabled = f === maxFlip();
    if (S.mode === "spread") {
      counter.textContent = f === 0 ? L.cover : f === S.leaves.length ? L.backCover : L.formatPages(2 * f - 1, 2 * f, N);
    } else counter.textContent = f === 0 ? L.cover : L.formatPage(f, N);
    // active chapter: one that *starts* on a visible page (left first), else whatever the pages belong to
    const visible = S.mode === "spread" ? [2 * f - 1, 2 * f] : [f];
    let cur = "cover";
    const starting = visible.find((p) => { const pg = S.pages[p]; return pg?.section && S.sectionStart[pg.section] === p; });
    if (starting != null) cur = S.pages[starting].section!;
    else {
      for (const p of visible.slice().reverse()) {
        const pg = S.pages[p];
        if (pg?.section) { cur = pg.section; break; }
        if (pg?.contents) cur = "contents";
      }
    }
    tabs.querySelectorAll("button").forEach((b) => {
      const on = b.dataset.key === cur;
      b.setAttribute("aria-current", String(on));
      if (on) {
        const t = b as HTMLElement;
        tabs.scrollTo({ left: t.offsetLeft - tabs.clientWidth / 2 + t.clientWidth / 2, behavior: "smooth" });
      }
    });
  }

  function buildTabs() {
    const list = [
      { key: "cover", t: L.cover, zh: "", p: 0 },
      { key: "contents", t: L.contents, zh: "", p: 1 },
      ...menu.map((s) => ({ key: s.id, t: s.title.replace(/^The /, ""), zh: s.zh.replace(/（.*）/, ""), p: S.sectionStart[s.id] })),
    ];
    tabs.innerHTML = list
      .map((t) => `<button type="button" data-key="${t.key}" data-goto="${t.p}">${t.t}${t.zh ? `<span class="zh">${t.zh}</span>` : ""}</button>`)
      .join("");
  }

  function anchor(): { item?: string; key?: string } | null {
    if (!S.pages.length) return null;
    const p = S.mode === "spread" ? Math.min(2 * S.flipped, S.pages.length - 1) : S.flipped;
    const pg = S.pages[p];
    return pg.items ? { item: pg.items[0] } : { key: pg.key };
  }
  function findAnchor(a: { item?: string; key?: string } | null) {
    if (!a) return 0;
    const i = S.pages.findIndex((pg) => (a.item ? (pg.items || []).includes(a.item) : pg.key === a.key));
    return i < 0 ? 0 : i;
  }
  function layout(target?: { section?: string; page?: number }) {
    const a = anchor();
    computeSize(); paginate(); buildLeaves(); buildTabs();
    S.flipped = 0;
    updateZ();
    let p = findAnchor(a);
    if (target?.section && S.sectionStart[target.section] != null) p = S.sectionStart[target.section];
    setFlipped(pageToFlip(p), false);
    renderUI();
  }

  /* ---------------- input ---------------- */
  const onClick = (e: MouseEvent) => {
    if (suppressClick) { suppressClick = false; e.preventDefault(); e.stopPropagation(); return; }
    const g = (e.target as HTMLElement).closest<HTMLElement>("[data-goto]");
    if (g && root.contains(g)) goPage(Number(g.dataset.goto));
  };
  const onKey = (e: KeyboardEvent) => {
    if (root.classList.contains("as-list")) return;
    const tag = (e.target as HTMLElement).tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { next(); e.preventDefault(); }
    if (e.key === "ArrowLeft" || e.key === "PageUp") { prev(); e.preventDefault(); }
    if (e.key === "Home") setFlipped(0);
    if (e.key === "End") setFlipped(maxFlip());
  };

  type Drag = { x0: number; y0: number; t0: number; id: number; decided: boolean; dir?: number; leaf?: Leaf | null; amt?: number };
  let drag: Drag | null = null;
  const onDown = (e: PointerEvent) => {
    if ((e.target as HTMLElement).closest(".nav-arrow")) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    drag = { x0: e.clientX, y0: e.clientY, t0: performance.now(), id: e.pointerId, decided: false };
  };
  const onMove = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x0;
    const dy = e.clientY - drag.y0;
    if (!drag.decided) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy)) { if (Math.abs(dy) > 12) drag = null; return; }
      drag.decided = true;
      suppressClick = true;
      drag.dir = dx < 0 ? 1 : -1;
      const i = drag.dir > 0 ? S.flipped : S.flipped - 1;
      if ((drag.dir > 0 && S.flipped >= maxFlip()) || i < 0) { drag.leaf = null; return; }
      drag.leaf = S.leaves[i];
      drag.leaf.classList.add("dragging");
      drag.leaf.style.zIndex = String(++zTop);
      try { stage.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      dismissHint();
    }
    if (!drag.leaf) return;
    const span = S.pw * (S.mode === "spread" ? 1.4 : 1);
    const amt = Math.max(0, Math.min(1, Math.abs(dx) / span));
    const flippedAmt = drag.dir! > 0 ? (dx < 0 ? amt : 0) : dx > 0 ? 1 - amt : 1;
    drag.amt = flippedAmt;
    drag.leaf.style.setProperty("--p", String(flippedAmt));
    drag.leaf.style.transform = `perspective(2200px) rotateY(${-180 * flippedAmt}deg)`;
    sideAt(drag.leaf, flippedAmt > 0.5, 0);
  };
  const onUp = (e: PointerEvent) => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    if (!d.decided) {
      if (e.type === "pointercancel") return;
      const t = e.target as HTMLElement;
      if (t.closest("button, a")) return; // let the click through
      const r = book.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) return;
      const x = (e.clientX - r.left) / r.width;
      if (x > (S.mode === "spread" ? 0.5 : 0.4)) next(); else prev();
      return;
    }
    window.setTimeout(() => (suppressClick = false), 50);
    if (!d.leaf) return;
    const v = (e.clientX - d.x0) / (performance.now() - d.t0);
    const fling = Math.abs(v) > 0.45 && Math.sign(v) === -d.dir!;
    const commit = d.dir! > 0 ? d.amt! > 0.35 || fling : d.amt! < 0.65 || fling;
    const leaf = d.leaf;
    leaf.classList.add("turning");
    leaf.classList.remove("dragging");
    leaf.style.transform = "";
    leaf.style.removeProperty("--p");
    const toFlipped = d.dir! > 0 ? commit : !commit;
    leaf.classList.toggle("flipped", toFlipped);
    // finish the face swap exactly when the release animation crosses 90°
    const from = d.amt!, to = toFlipped ? 1 : 0;
    if ((from - 0.5) * (to - 0.5) < 0) sideAt(leaf, toFlipped, easeInv((0.5 - from) / (to - from)) * DUR);
    else sideAt(leaf, toFlipped, 0);
    if (commit) S.flipped += d.dir!;
    settle(leaf);
    renderUI();
  };
  const onDragStart = (e: Event) => e.preventDefault();
  const onPrev = (e: Event) => { e.stopPropagation(); prev(); };
  const onNext = (e: Event) => { e.stopPropagation(); next(); };
  function dismissHint() { hint.classList.add("gone"); }

  let rt = 0;
  let lastW = window.innerWidth;
  let lastH = window.innerHeight;
  const onResize = () => {
    window.clearTimeout(rt);
    rt = window.setTimeout(() => {
      const w = window.innerWidth, h = window.innerHeight;
      if (Math.abs(w - lastW) > 30 || Math.abs(h - lastH) > 80) { lastW = w; lastH = h; layout(); }
    }, 200);
  };

  root.addEventListener("click", onClick);
  document.addEventListener("keydown", onKey);
  stage.addEventListener("pointerdown", onDown);
  stage.addEventListener("pointermove", onMove);
  stage.addEventListener("pointerup", onUp);
  stage.addEventListener("pointercancel", onUp);
  stage.addEventListener("dragstart", onDragStart);
  prevBtn.addEventListener("click", onPrev);
  nextBtn.addEventListener("click", onNext);
  window.addEventListener("resize", onResize);
  const onHash = () => { const id = window.location.hash.slice(1); const p = S.sectionStart[id]; if (p != null) goPage(p); };
  window.addEventListener("hashchange", onHash);

  return {
    layout,
    goSection: (id: string) => { const p = S.sectionStart[id]; if (p != null) goPage(p); },
    destroy() {
      root.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
      stage.removeEventListener("pointerdown", onDown);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerup", onUp);
      stage.removeEventListener("pointercancel", onUp);
      stage.removeEventListener("dragstart", onDragStart);
      prevBtn.removeEventListener("click", onPrev);
      nextBtn.removeEventListener("click", onNext);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("hashchange", onHash);
      S.leaves.forEach((l) => { window.clearTimeout(l._t); window.clearTimeout(l._s); });
    },
  };
}
