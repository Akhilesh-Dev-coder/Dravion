/**
 * proxy.ts — Dravion authentication proxy (renamed from middleware.ts)
 *
 * Next.js 16 renames the "middleware" file convention to "proxy".
 * The exported function must be named `proxy` (not `middleware`).
 * Run `npx @next/codemod@canary middleware-to-proxy .` to automate this.
 *
 * Docs: node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md
 */
import { withAuth, type NextRequestWithAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";
import type { NextFetchEvent, NextRequest } from "next/server";

const authProxy = withAuth(
  function proxy(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    // Strict role-based authorization for the admin portal
    if (path.startsWith("/admin") && token?.role !== "admin") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export function proxy(req: NextRequest, event: NextFetchEvent) {
  const path = req.nextUrl.pathname;

  // Forward pathname so /study/layout.tsx can keep /study/admin accessible when Study is hidden
  if (path === "/study" || path.startsWith("/study/")) {
    const requestHeaders = new Headers(req.headers);
    requestHeaders.set("x-pathname", path);
    return NextResponse.next({
      request: {
        headers: requestHeaders,
      },
    });
  }

  return authProxy(req as NextRequestWithAuth, event);
}

// Protected routes that require being logged in (+ pathname forwarding for /study)
export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*", "/study", "/study/:path*"],
};
