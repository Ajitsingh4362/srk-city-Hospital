import { NextResponse, type NextRequest } from "next/server";

const locales = ["hi", "en"];

/** Sends visitors without a language prefix to the English site. */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (locales.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;

  request.nextUrl.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: ["/((?!_next|api|admin|patient-login|patient-dashboard|images|icon|favicon|robots.txt|sitemap.xml|.*\\..*).*)"],
};
