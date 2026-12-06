const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const MAX_TRACKED_IPS = 10_000;

interface AttemptWindow {
  count: number;
  resetAt: number;
}

const contactAttemptsByIp = new Map<string, AttemptWindow>();

export function getContactRequestIp(request: Request): string {
  const realIp = request.headers.get("x-real-ip")?.trim();
  const forwardedIp = request.headers
    .get("x-forwarded-for")
    ?.split(",")[0]
    ?.trim();
  const ip = realIp || forwardedIp || "unknown";

  return ip.slice(0, 128);
}

export function consumeContactAttempt(ip: string, now = Date.now()) {
  for (const [trackedIp, window] of contactAttemptsByIp) {
    if (window.resetAt <= now) contactAttemptsByIp.delete(trackedIp);
  }

  const current = contactAttemptsByIp.get(ip);
  if (current && current.resetAt > now && current.count >= MAX_ATTEMPTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((current.resetAt - now) / 1000)),
    };
  }

  if (!current || current.resetAt <= now) {
    if (contactAttemptsByIp.size >= MAX_TRACKED_IPS) {
      const oldestIp = contactAttemptsByIp.keys().next().value;
      if (oldestIp) contactAttemptsByIp.delete(oldestIp);
    }
    contactAttemptsByIp.set(ip, { count: 1, resetAt: now + WINDOW_MS });
  } else {
    contactAttemptsByIp.set(ip, { count: current.count + 1, resetAt: current.resetAt });
  }

  return { allowed: true, retryAfterSeconds: 0 };
}
