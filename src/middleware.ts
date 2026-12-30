import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  PROTECTED_ROUTES,
  AUTH_ROUTES,
  REDIRECTS,
} from "@/features/auth/constants";

function isProtectedPath(pathname: string): boolean {
  return PROTECTED_ROUTES.some(
    (p) => pathname === p || pathname.startsWith(p + "/"),
  );
}

function isAuthPath(pathname: string): boolean {
  return AUTH_ROUTES.some(
    (p) => pathname === p || pathname.startsWith(p + "/"),
  );
}

export function middleware(request: NextRequest) {
  const rawPathname = request.nextUrl.pathname;
  let pathname: string;

  try {
    pathname = decodeURIComponent(rawPathname);
  } catch {
    pathname = rawPathname;
  }

  const isLoggedIn =
    request.cookies.get("guono_logged_in")?.value === "1";

  // Protected routes: redirect to home if not logged in
  if (isProtectedPath(pathname) && !isLoggedIn) {
    const url = request.nextUrl.clone();
    url.pathname = REDIRECTS.unauthenticated;
    return NextResponse.redirect(url);
  }

  // Auth routes: redirect to search if already logged in
  if (isAuthPath(pathname) && isLoggedIn) {
    const url = request.nextUrl.clone();
    url.pathname = REDIRECTS.authenticated;
    return NextResponse.redirect(url);
  }

  // Logged-in users cannot access /home or /uwevwi; redirect to /search
  if (
    isLoggedIn &&
    (pathname === "/home" ||
      pathname === "/uwevwi" ||
      rawPathname === "/home" ||
      rawPathname === "/uwevwi")
  ) {
    const url = request.nextUrl.clone();
    url.pathname = REDIRECTS.authenticated;
    return NextResponse.redirect(url);
  }

  // Localized URLs are the source of truth for page language. Do not redirect
  // them from a cookie: crawlers and first-time visitors have no language
  // cookie, and redirecting English URLs to Urhobo ones hides the English page.
  return NextResponse.next();
}

export const config = {
  matcher: [
    "/",
    "/home",
    "/uwevwi",
    "/about",
    "/kpahe",
    "/donate",
    "/siobonu",
    "/encyclopedia",
    "/oberiare",
    "/dashboard/:path*",
    "/search/:path*",
    "/settings/:path*",
    "/sports/:path*",
    "/history/:path*",
    "/signin",
    "/signup",
    "/verify-otp",
    "/forgot-password",
  ],
};
