import { beforeEach, describe, expect, it, vi } from "vitest";

const authState = vi.hoisted(() => ({
  user: null as { id: string } | null,
  adminRow: null as { user_id: string } | null,
  authError: false,
  adminQueryError: false,
}));

vi.mock("@supabase/ssr", () => ({
  createServerClient: () => ({
    auth: {
      getUser: async () => ({
        data: { user: authState.user },
        error: authState.authError ? new Error("Auth lookup failed") : null,
      }),
    },
    from: () => ({
      select: () => ({
        eq: () => ({
          maybeSingle: async () => ({
            data: authState.adminRow,
            error: authState.adminQueryError
              ? new Error("Admin lookup failed")
              : null,
          }),
        }),
      }),
    }),
  }),
}));

import { NextRequest } from "next/server";
import { proxy } from "../proxy";

const protectedPaths = ["/admin/dashboard", "/admin/messages"];

describe("admin route authorization in proxy", () => {
  beforeEach(() => {
    authState.user = null;
    authState.adminRow = null;
    authState.authError = false;
    authState.adminQueryError = false;
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://portfolio.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "public-test-key");
  });

  it.each(protectedPaths)("redirects logged-out users from %s", async (path) => {
    const response = await proxy(
      new NextRequest(`https://portfolio.example${path}`),
    );

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe(
      "https://portfolio.example/admin/login",
    );
  });

  it.each(protectedPaths)(
    "denies an authenticated user without an admin_users row for %s",
    async (path) => {
      authState.user = { id: "authenticated-non-admin" };

      const response = await proxy(
        new NextRequest(`https://portfolio.example${path}`),
      );

      expect(response.status).toBe(307);
      expect(response.headers.get("location")).toBe(
        "https://portfolio.example/admin/login",
      );
    },
  );

  it.each(protectedPaths)("allows an authenticated admin to access %s", async (path) => {
    authState.user = { id: "authenticated-admin" };
    authState.adminRow = { user_id: "authenticated-admin" };

    const response = await proxy(
      new NextRequest(`https://portfolio.example${path}`),
    );

    expect(response.status).toBe(200);
  });

  it("denies access when admin membership cannot be verified", async () => {
    authState.user = { id: "authenticated-user" };
    authState.adminQueryError = true;

    const response = await proxy(
      new NextRequest("https://portfolio.example/admin/dashboard"),
    );

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe(
      "https://portfolio.example/admin/login",
    );
  });

  it("denies access when authentication cannot be verified", async () => {
    authState.user = { id: "authenticated-user" };
    authState.authError = true;

    const response = await proxy(
      new NextRequest("https://portfolio.example/admin/messages"),
    );

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe(
      "https://portfolio.example/admin/login",
    );
  });
});
