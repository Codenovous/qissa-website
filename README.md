# Qissa 藏梵軒 — website

Next.js 16 (App Router, Cache Components) · TypeScript · plain CSS · deployed on Vercel.
Bilingual: English (`/en`) and Traditional Chinese (`/zh-hant`). `/` redirects by browser language.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
npm run lint
```

## Where things live

| What | File |
|---|---|
| Menu (dishes, prices, EN + 中文) | `src/content/menu.ts` |
| Address, hours, phone, WhatsApp, booking link, map | `src/content/site.ts` |
| Photos (which image goes where) | `src/content/photos.ts` + files in `public/images/` |
| UI text EN / 中文 | `src/dictionaries/en.ts`, `src/dictionaries/zh-hant.ts` |
| Colour theme (maroon ⇄ lapis) | `src/content/theme.ts` → `ACTIVE_THEME` (shared tokens in `src/app/globals.css`) |
| Flip-book engine | `src/lib/flipbook.ts` (+ `src/components/FlipBook.tsx`, `flipbook.css`) |

Pages: home, menu, story, reservations, private-dining, gallery, contact, privacy.

## Filling in client details
Everything still missing is `null` in `src/content/site.ts` / `photos.ts`.
- Local dev and Vercel **preview** deployments show an orange `needed: …` tag in its place.
- **Production** shows "Coming soon / 即將公佈" instead.
- Set `NEXT_PUBLIC_SHOW_PLACEHOLDERS=1` to force the tags on.

Setting `whatsapp` and/or `email` turns on the Private Dining enquiry buttons (no backend needed).
Setting `hours`, `addressParts`, `geo` and `phone` also feeds the Restaurant JSON-LD for Google.

## SEO
- Every page is statically prerendered, with a per-page title and description, canonical, hreflang (en / zh-Hant / x-default) and OG image.
- `/sitemap.xml` and `/robots.txt`. Vercel previews are `noindex`.
- JSON-LD: `Restaurant` (layout) and `Menu` → `MenuSection` → `MenuItem` with MOP prices (menu page).
- The menu page server-renders the full menu as semantic HTML (also the "List" view and no-JS fallback). The flip-book paginates it in the browser.

## Deploy (Vercel)
Import the repo and add the domain **qissamacau.com** (plus `www.qissamacau.com` redirecting to it) in Vercel → Settings → Domains. Canonical URLs, hreflang, the sitemap and JSON-LD already point to `https://qissamacau.com` (`SITE_ORIGIN` in `src/content/site.ts`).
