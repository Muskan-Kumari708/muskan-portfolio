import { randomBytes } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_SESSION_COOKIE, isValidAdminSession } from "@/lib/admin-session";

export async function proxy(request: NextRequest) {
  const nonce = randomBytes(16).toString("base64");
  const isDevelopment = process.env.NODE_ENV !== "production";
  const scriptSources = [
    "'self'",
    `'nonce-${nonce}'`,
    "'strict-dynamic'",
    ...(isDevelopment ? ["'unsafe-eval'"] : []),
  ];
  const connectionSources = [
    "'self'",
    ...(isDevelopment ? ["ws:", "wss:"] : []),
  ];
  const contentSecurityPolicy = [
    "default-src 'self'",
    `script-src ${scriptSources.join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    `connect-src ${connectionSources.join(" ")}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonce);
  requestHeaders.set("Content-Security-Policy", contentSecurityPolicy);

  const path = request.nextUrl.pathname;
  const isAdminPath = path === "/admin" || path.startsWith("/admin/");
  if (isAdminPath && path !== "/admin/login") {
    const session = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
    const validSession = await isValidAdminSession(
      session,
      process.env.ADMIN_SESSION_SECRET,
      process.env.ADMIN_USERNAME,
    );

    if (!validSession) {
      const response = NextResponse.redirect(new URL("/admin/login", request.url));
      response.headers.set("Content-Security-Policy", contentSecurityPolicy);
      response.headers.set("Cache-Control", "no-store");
      return response;
    }
  }

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", contentSecurityPolicy);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
