import { createHash, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_TTL_SECONDS,
  createAdminSessionToken,
} from "@/lib/admin-session";
import {
  clearLoginAttempts,
  getLoginAttemptIp,
  recordLoginAttempt,
} from "@/lib/admin-login-rate-limit";
import { adminLoginSchema } from "@/lib/validation";

const adminEnvironmentSchema = z.object({
  ADMIN_USERNAME: z.string().min(1).max(100),
  ADMIN_PASSWORD: z.string().min(1).max(256),
  ADMIN_SESSION_SECRET: z.string().min(32),
});

const MAX_BODY_BYTES = 4_000;

function genericError(message: string, status: number) {
  return NextResponse.json(
    { success: false, error: message },
    { status, headers: { "Cache-Control": "no-store" } },
  );
}

function isSameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return false;

  try {
    return new URL(origin).origin === new URL(request.url).origin;
  } catch {
    return false;
  }
}

function matchesSecret(candidate: string, expected: string): boolean {
  const candidateHash = createHash("sha256").update(candidate, "utf8").digest();
  const expectedHash = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(candidateHash, expectedHash);
}

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return genericError("Invalid request. Please refresh the page and try again.", 403);
  }

  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return genericError("Invalid request.", 415);
  }

  const config = adminEnvironmentSchema.safeParse(process.env);
  if (!config.success) {
    return genericError("Admin login is temporarily unavailable.", 503);
  }

  const ip = getLoginAttemptIp(request);
  if (!recordLoginAttempt(ip)) {
    return genericError("Too many login attempts. Please try again later.", 429);
  }

  const declaredLength = request.headers.get("content-length");
  if (declaredLength && Number(declaredLength) > MAX_BODY_BYTES) {
    return genericError("Invalid request.", 413);
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return genericError("Invalid request.", 400);
  }

  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return genericError("Invalid request.", 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return genericError("Invalid request.", 400);
  }

  const credentials = adminLoginSchema.safeParse(body);
  if (!credentials.success) {
    return genericError("Invalid username or password.", 400);
  }

  const usernameMatches = matchesSecret(
    credentials.data.username,
    config.data.ADMIN_USERNAME,
  );
  const passwordMatches = matchesSecret(
    credentials.data.password,
    config.data.ADMIN_PASSWORD,
  );

  if (!usernameMatches || !passwordMatches) {
    return genericError("Invalid username or password.", 401);
  }

  clearLoginAttempts(ip);
  const token = await createAdminSessionToken(
    config.data.ADMIN_USERNAME,
    config.data.ADMIN_SESSION_SECRET,
  );
  const response = NextResponse.json(
    { success: true, data: null },
    { headers: { "Cache-Control": "no-store" } },
  );
  response.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ADMIN_SESSION_TTL_SECONDS,
  });
  return response;
}
