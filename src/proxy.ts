import { NextResponse, type NextRequest } from "next/server";

const LOCALES = ["en", "zh-hant"];

/** Pick zh-hant for Chinese-preferring browsers, English otherwise. */
function preferred(req: NextRequest) {
  const accept = (req.headers.get("accept-language") || "").toLowerCase();
  const first = accept.split(",").map((s) => s.trim().split(";")[0]).find(Boolean) || "";
  return first.startsWith("zh") ? "zh-hant" : "en";
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const has = LOCALES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`));
  if (has) return;
  const url = req.nextUrl.clone();
  url.pathname = `/${preferred(req)}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // skip Next internals, metadata files and anything with a file extension
  matcher: ["/((?!_next|api|brand|images|favicon|icon|apple-icon|opengraph-image|robots.txt|sitemap.xml|.*\\.[\\w]+$).*)"],
};
