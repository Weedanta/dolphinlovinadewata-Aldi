import { NextResponse, type NextRequest } from "next/server";
import { locales, matchLocale } from "@/lib/i18n";

/**
 * Middleware was renamed to Proxy in Next.js 16. This one only does one job:
 * send a visitor who lands on a path with no locale to the right prefix, so
 * every page below has a guaranteed locale segment to read.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );
  if (hasLocale) return NextResponse.next();

  const cookieLocale = request.cookies.get("locale")?.value;
  const locale =
    cookieLocale && locales.includes(cookieLocale as (typeof locales)[number])
      ? cookieLocale
      : matchLocale(request.headers.get("accept-language"));

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  /*
    Everything except Next internals, the API surface, and static files.

    A literal dot is written as a character class rather than as an escape,
    because this pattern lives in a string and a lone backslash does not
    survive the literal. It did not: the last alternative was reaching the
    regex as `.*..*`, which matches every path of one character or more, so the
    lookahead failed everywhere except on "/" itself. The proxy ran on the bare
    root and nowhere else, and a visitor typing the site with a path but no
    locale, /links off a printed card, got a 404 instead of a redirect.
  */
  matcher: ["/((?!_next|api|favicon[.]ico|photos|brand|.*[.].*).*)"],
};
