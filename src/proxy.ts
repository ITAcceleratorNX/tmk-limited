import { NextResponse, type NextRequest } from "next/server";

/**
 * URL scheme: Russian has no prefix (/about), Kazakh and English are /kz/about and /en/about.
 * Internally every page lives under app/[locale]/, so unprefixed paths are rewritten to /ru/…
 * Legacy suffix URLs (/about/ru, /workflow/en, …) are redirected in next.config.ts before this runs.
 */
export function proxy(request: NextRequest) {
  const unauthorized = checkBasicAuth(request);
  if (unauthorized) return unauthorized;

  const { pathname } = request.nextUrl;

  // /ru/... is never public: one permanent hop to the unprefixed URL.
  if (pathname === "/ru" || pathname.startsWith("/ru/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }

  if (/^\/(kz|en)(\/|$)/.test(pathname)) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = `/ru${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

/**
 * Optional Basic Auth for the staging copy (STAGING_BASIC_AUTH="login:password").
 * nginx Basic Auth is the primary protection; this is a fallback so the copy is never public by accident.
 */
function checkBasicAuth(request: NextRequest) {
  const expected = process.env.STAGING_BASIC_AUTH;
  if (!expected) return null;

  const header = request.headers.get("authorization") ?? "";
  if (header.startsWith("Basic ")) {
    try {
      if (atob(header.slice(6)) === expected) return null;
    } catch {
      // malformed header → 401 below
    }
  }

  return new NextResponse("Authentication required", {
    status: 401,
    headers: {
      "WWW-Authenticate": 'Basic realm="TMK Limited staging", charset="UTF-8"',
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}

export const config = {
  // Skip Next internals, API routes, static files (anything with an extension) and metadata routes.
  matcher: ["/((?!_next/|api/|images/|fonts/|favicon|opengraph-image|.*\\..*).*)"],
};
