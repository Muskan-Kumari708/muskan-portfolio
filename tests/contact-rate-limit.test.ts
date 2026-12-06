import { describe, expect, it } from "vitest";
import {
  consumeContactAttempt,
  getContactRequestIp,
} from "../lib/contact-rate-limit";

describe("contact rate limit", () => {
  it("allows five attempts and blocks the sixth for the same IP", () => {
    const ip = `contact-limit-${crypto.randomUUID()}`;
    const now = 1_000_000;

    for (let attempt = 0; attempt < 5; attempt += 1) {
      expect(consumeContactAttempt(ip, now)).toEqual({
        allowed: true,
        retryAfterSeconds: 0,
      });
    }

    expect(consumeContactAttempt(ip, now)).toEqual({
      allowed: false,
      retryAfterSeconds: 900,
    });
  });

  it("tracks separate IPs independently", () => {
    const firstIp = `contact-first-${crypto.randomUUID()}`;
    const secondIp = `contact-second-${crypto.randomUUID()}`;

    for (let attempt = 0; attempt < 5; attempt += 1) {
      consumeContactAttempt(firstIp, 2_000_000);
    }

    expect(consumeContactAttempt(firstIp, 2_000_000).allowed).toBe(false);
    expect(consumeContactAttempt(secondIp, 2_000_000).allowed).toBe(true);
  });

  it("starts a new window after 15 minutes", () => {
    const ip = `contact-reset-${crypto.randomUUID()}`;
    const now = 3_000_000;

    for (let attempt = 0; attempt < 5; attempt += 1) {
      consumeContactAttempt(ip, now);
    }

    expect(consumeContactAttempt(ip, now + 15 * 60 * 1000).allowed).toBe(true);
  });

  it("uses the real IP header and falls back to the forwarded IP", () => {
    const realIpRequest = new Request("http://localhost/api/contact", {
      headers: { "x-real-ip": "192.0.2.4", "x-forwarded-for": "192.0.2.5" },
    });
    const forwardedIpRequest = new Request("http://localhost/api/contact", {
      headers: { "x-forwarded-for": "192.0.2.6, 192.0.2.7" },
    });

    expect(getContactRequestIp(realIpRequest)).toBe("192.0.2.4");
    expect(getContactRequestIp(forwardedIpRequest)).toBe("192.0.2.6");
  });
});
