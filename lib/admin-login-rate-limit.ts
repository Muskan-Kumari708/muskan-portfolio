const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;

interface AttemptWindow {
  count: number;
  resetAt: number;
}

const attemptsByIp = new Map<string, AttemptWindow>();

export function getLoginAttemptIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const forwardedIp = forwardedFor?.split(",")[0]?.trim();
  return forwardedIp || request.headers.get("x-real-ip")?.trim() || "unknown";
}

export function recordLoginAttempt(ip: string, now = Date.now()): boolean {
  for (const [key, window] of attemptsByIp) {
    if (window.resetAt <= now) attemptsByIp.delete(key);
  }

  const current = attemptsByIp.get(ip);
  if (current && current.resetAt > now && current.count >= MAX_ATTEMPTS) {
    return false;
  }

  if (!current || current.resetAt <= now) {
    attemptsByIp.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    attemptsByIp.set(ip, { count: current.count + 1, resetAt: current.resetAt });
  }

  return true;
}

export function clearLoginAttempts(ip: string): void {
  attemptsByIp.delete(ip);
}
