import { Resend } from "resend";
import { z } from "zod";
import { contactSchema } from "@/lib/validation";
import { consumeContactAttempt, getContactRequestIp } from "@/lib/contact-rate-limit";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const MAX_BODY_BYTES = 12_000;
const notifyEmailSchema = z.email();

function jsonResponse(
  body: { success: boolean; data?: null; error?: string; fieldErrors?: Record<string, string[]> },
  status: number,
  extraHeaders: Record<string, string> = {},
) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...extraHeaders },
  });
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    switch (character) {
      case "&":
        return "&amp;";
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case '"':
        return "&quot;";
      case "'":
        return "&#39;";
      default:
        return character;
    }
  });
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

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return jsonResponse(
      { success: false, error: "Invalid request. Please refresh the page and try again." },
      403,
    );
  }

  if (request.headers.get("content-type")?.split(";")[0].trim() !== "application/json") {
    return jsonResponse({ success: false, error: "Invalid request format." }, 415);
  }

  const declaredLength = request.headers.get("content-length");
  if (declaredLength && Number(declaredLength) > MAX_BODY_BYTES) {
    return jsonResponse({ success: false, error: "The message is too large." }, 413);
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse({ success: false, error: "Invalid request body." }, 400);
  }

  if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
    return jsonResponse({ success: false, error: "The message is too large." }, 413);
  }

  let body: unknown;
  try {
    body = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ success: false, error: "Invalid request body." }, 400);
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "form");
      fieldErrors[field] ??= [];
      fieldErrors[field].push(issue.message);
    }
    return jsonResponse(
      {
        success: false,
        error: "Please check the form fields and try again.",
        fieldErrors,
      },
      400,
    );
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const notifyEmail = process.env.CONTACT_NOTIFY_EMAIL?.trim();
  const parsedNotifyEmail = notifyEmailSchema.safeParse(notifyEmail);
  if (!apiKey || !parsedNotifyEmail.success) {
    return jsonResponse(
      {
        success: false,
        error: "The contact form is temporarily unavailable. Please use the email link on this page.",
      },
      503,
    );
  }

  const rateLimit = consumeContactAttempt(getContactRequestIp(request));
  if (!rateLimit.allowed) {
    return jsonResponse(
      {
        success: false,
        error: "Too many messages have been sent. Please wait a while and try again.",
      },
      429,
      { "Retry-After": String(rateLimit.retryAfterSeconds) },
    );
  }

  const { name, email, message } = parsed.data;
  const recipientEmail = parsedNotifyEmail.data;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");

  const supabase = createSupabaseServerClient();
  if (!supabase) {
    return jsonResponse(
      { success: false, error: "The contact form is temporarily unavailable. Please try the email link instead." },
      503,
    );
  }

  const { error: insertError } = await supabase.from("messages").insert({
    name,
    email,
    message,
    read: false,
  });
  if (insertError) {
    console.error("Contact message storage failed:", insertError);
    return jsonResponse(
      { success: false, error: "The message could not be saved right now. Please try again later." },
      502,
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Muskan Kumari Portfolio <onboarding@resend.dev>",
      to: recipientEmail,
      replyTo: email,
      subject: "New portfolio contact message",
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      html: `<p><strong>Name:</strong> ${safeName}</p><p><strong>Email:</strong> ${safeEmail}</p><p><strong>Message:</strong><br>${safeMessage}</p>`,
    });

    if (error) {
      // CHANGED: asli error terminal mein print hoga
      console.error("Contact email delivery failed:", error);
      return jsonResponse(
        {
          success: false,
          error: "The message could not be sent right now. Please try again later or use the email link on this page.",
        },
        502,
      );
    }
  } catch (err) {
    // CHANGED: (err) add kiya aur print kiya
    console.error("Contact email delivery failed:", err);
    return jsonResponse(
      {
        success: false,
        error: "The message could not be sent right now. Please try again later or use the email link on this page.",
      },
      502,
    );
  }

  return jsonResponse({ success: true, data: null }, 200);
}
