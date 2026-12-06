import { describe, expect, it } from "vitest";
import { contactSchema } from "../lib/validation";

const validMessage = {
  name: "Muskan Kumari",
  email: "muskan@example.com",
  message: "I would like to discuss a project opportunity.",
  website: "",
};

describe("contactSchema", () => {
  it("accepts valid contact details and trims whitespace", () => {
    const result = contactSchema.safeParse({
      ...validMessage,
      name: "  Muskan Kumari  ",
      message: "  I would like to discuss a project opportunity.  ",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe("Muskan Kumari");
      expect(result.data.message).toBe("I would like to discuss a project opportunity.");
    }
  });

  it("rejects a short name, invalid email, and short message", () => {
    const result = contactSchema.safeParse({
      ...validMessage,
      name: "M",
      email: "not-an-email",
      message: "Too short",
    });

    expect(result.success).toBe(false);
  });

  it("rejects a filled honeypot field", () => {
    const result = contactSchema.safeParse({
      ...validMessage,
      website: "bot-filled-this",
    });

    expect(result.success).toBe(false);
  });
});
