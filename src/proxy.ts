import { NextResponse, type NextRequest } from "next/server";

/**
 * Each couple's invitation lives on its own subdomain:
 *   essential-lisu.crownandsealstudio.com/  →  shows /essential-lisu
 * Anything else (localhost, the vercel.app address) uses the path as is,
 * so /essential-lisu also works for testing.
 * Add each couple's subdomain to this project's domains in Vercel.
 */
const DOMAIN = "crownandsealstudio.com";

export function proxy(request: NextRequest) {
  const host = (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  if (!host.endsWith(`.${DOMAIN}`)) return NextResponse.next();
  const slug = host.slice(0, -(DOMAIN.length + 1));
  if (!/^[a-z0-9-]+$/.test(slug) || slug === "www") return NextResponse.next();

  const { pathname } = request.nextUrl;
  // Already under the couple's path (e.g. its link-preview picture): leave it.
  if (pathname === `/${slug}` || pathname.startsWith(`/${slug}/`)) return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = `/${slug}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Not for the site's own files, the couples' photos and music, or anything with a file extension.
  matcher: ["/((?!_next/|couples/|.*\\.[a-zA-Z0-9]+$).*)"],
};
