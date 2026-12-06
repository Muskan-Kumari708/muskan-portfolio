import { randomBytes } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";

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
    ...(process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
      ? [new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).origin]
      : []),
  ];
  const imageSources = [
    "'self'",
    "data:",
    "blob:",
    ...(process.env.NEXT_PUBLIC_SUPABASE_URL?.trim()
      ? [new URL(process.env.NEXT_PUBLIC_SUPABASE_URL).origin]
      : []),
  ];
  const contentSecurityPolicy = [
    "default-src 'self'",
    `script-src ${scriptSources.join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src ${imageSources.join(" ")}`,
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
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
    const key =
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

    if (!url || !key) {
      const response = NextResponse.redirect(new URL("/admin/login", request.url));
      response.headers.set("Content-Security-Policy", contentSecurityPolicy);
      response.headers.set("Cache-Control", "no-store");
      return response;
    }

    const response = NextResponse.next({ request: { headers: requestHeaders } });
    const supabase = createServerClient(url, key, {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          for (const { name, value, options } of cookiesToSet) {
            response.cookies.set(name, value, options);
          }
        },
      },
    });

    const { data: userData, error: userError } = await supabase.auth.getUser();
    if (userError || !userData.user) {
      const redirectResponse = NextResponse.redirect(new URL("/admin/login", request.url));
      redirectResponse.headers.set("Content-Security-Policy", contentSecurityPolicy);
      redirectResponse.headers.set("Cache-Control", "no-store");
      return redirectResponse;
    }

    const { data: adminRow } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", userData.user.id)
      .maybeSingle();
    if (!adminRow) {
      const redirectResponse = NextResponse.redirect(new URL("/admin/login", request.url));
      redirectResponse.headers.set("Content-Security-Policy", contentSecurityPolicy);
      redirectResponse.headers.set("Cache-Control", "no-store");
      return redirectResponse;
    }

    response.headers.set("Content-Security-Policy", contentSecurityPolicy);
    return response;
  }

  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", contentSecurityPolicy);
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
