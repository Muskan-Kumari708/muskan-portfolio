import { beforeEach, describe, expect, it, vi } from "vitest";

const mocks = vi.hoisted(() => ({
  insertMessage: vi.fn(),
  sendEmail: vi.fn(),
  createSupabaseServerClient: vi.fn(),
  events: [] as string[],
}));

vi.mock("@/lib/supabase/server", () => ({
  createSupabaseServerClient: mocks.createSupabaseServerClient,
}));

vi.mock("@/lib/contact-rate-limit", () => ({
  consumeContactAttempt: () => ({ allowed: true, retryAfterSeconds: 0 }),
  getContactRequestIp: () => "contact-api-test",
}));

vi.mock("resend", () => ({
  Resend: vi.fn(() => ({
    emails: { send: mocks.sendEmail },
  })),
}));

import { POST } from "../app/api/contact/route";

const validContact = {
  name: "Muskan Kumari",
  email: "muskan@example.com",
  message: "I would like to discuss a project opportunity.",
  website: "",
};

function contactRequest(body: unknown) {
  return new Request("http://localhost:3000/api/contact", {
    method: "POST",
    headers: {
      origin: "http://localhost:3000",
      "content-type": "application/json",
    },
    body: JSON.stringify(body),
  });
}

describe("contact API persistence and email", () => {
  beforeEach(() => {
    mocks.events.length = 0;
    mocks.insertMessage.mockImplementation(async () => {
      mocks.events.push("save");
      return { error: null };
    });
    mocks.sendEmail.mockImplementation(async () => {
      mocks.events.push("email");
      return { error: null };
    });
    mocks.createSupabaseServerClient.mockReturnValue({
      from: () => ({ insert: mocks.insertMessage }),
    });
    vi.stubEnv("RESEND_API_KEY", "test-resend-key");
    vi.stubEnv("CONTACT_NOTIFY_EMAIL", "owner@example.com");
  });

  it("sends the email only after saving the contact message", async () => {
    const response = await POST(contactRequest(validContact));

    expect(response.status).toBe(200);
    expect(mocks.insertMessage).toHaveBeenCalledWith({
      name: validContact.name,
      email: validContact.email,
      message: validContact.message,
      read: false,
    });
    expect(mocks.sendEmail).toHaveBeenCalledOnce();
    expect(mocks.events).toEqual(["save", "email"]);
  });

  it("returns 502 and does not send email when saving fails", async () => {
    mocks.insertMessage.mockImplementation(async () => {
      mocks.events.push("save");
      return { error: new Error("database write failed") };
    });
    const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});

    const response = await POST(contactRequest(validContact));

    expect(response.status).toBe(502);
    expect(mocks.insertMessage).toHaveBeenCalledOnce();
    expect(mocks.sendEmail).not.toHaveBeenCalled();
    expect(mocks.events).toEqual(["save"]);
    consoleError.mockRestore();
  });

  it("does not save or send email when the honeypot is filled", async () => {
    const response = await POST(
      contactRequest({ ...validContact, website: "bot-filled-this" }),
    );

    expect(response.status).toBe(400);
    expect(mocks.insertMessage).not.toHaveBeenCalled();
    expect(mocks.sendEmail).not.toHaveBeenCalled();
  });
});
