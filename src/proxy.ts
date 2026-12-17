import { NextResponse, type NextRequest } from "next/server";

const locales = ["hi", "en"];

/** Sends visitors without a language prefix to Hindi (or English if their browser prefers it). */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;

  const accept = request.headers.get("accept-language") ?? "";
  const prefersEnglish = /^en/i.test(accept) && !/hi/i.test(accept);
  request.nextUrl.pathname = `/${prefersEnglish ? "en" : "hi"}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: ["/((?!_next|api|admin|patient-login|patient-dashboard|images|icon|favicon|robots.txt|sitemap.xml|.*\\..*).*)"],
};
