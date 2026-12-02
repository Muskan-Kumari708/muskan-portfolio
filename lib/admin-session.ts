import { jwtVerify, SignJWT } from "jose";

export const ADMIN_SESSION_COOKIE = "admin_session";
export const ADMIN_SESSION_TTL_SECONDS = 8 * 60 * 60;

const SESSION_ISSUER = "muskan-portfolio";
const SESSION_AUDIENCE = "muskan-portfolio-admin";

function secretKey(secret: string): Uint8Array {
  return new TextEncoder().encode(secret);
}

export async function createAdminSessionToken(
  username: string,
  secret: string,
): Promise<string> {
  return new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(SESSION_ISSUER)
    .setAudience(SESSION_AUDIENCE)
    .setSubject(username)
    .setIssuedAt()
    .setExpirationTime(`${ADMIN_SESSION_TTL_SECONDS}s`)
    .sign(secretKey(secret));
}

export async function isValidAdminSession(
  token: string | undefined,
  secret: string | undefined,
  expectedUsername: string | undefined,
): Promise<boolean> {
  if (!token || !secret || secret.length < 32 || !expectedUsername) return false;

  try {
    const { payload } = await jwtVerify(token, secretKey(secret), {
      algorithms: ["HS256"],
      issuer: SESSION_ISSUER,
      audience: SESSION_AUDIENCE,
    });
    return payload.sub === expectedUsername;
  } catch {
    return false;
  }
}
