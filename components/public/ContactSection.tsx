"use client";

import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";
import { apiFetch } from "@/lib/api-client";
import { contactSchema } from "@/lib/validation";
import type { Profile } from "@/types/portfolio";
import { SafeExternalLink } from "@/components/public/SafeExternalLink";
import { SectionHeading } from "@/components/public/SectionHeading";

interface ContactSectionProps {
  profile: Profile;
}

type ContactValues = {
  name: string;
  email: string;
  message: string;
  website: string;
};

const emptyValues: ContactValues = { name: "", email: "", message: "", website: "" };

export function ContactSection({ profile }: ContactSectionProps) {
  const [values, setValues] = useState<ContactValues>(emptyValues);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  function updateField(field: keyof ContactValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
    if (status !== "idle") {
      setStatus("idle");
      setStatusMessage("");
    }
  }

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const result = contactSchema.safeParse(values);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors({
        name: fieldErrors.name?.[0] ?? "",
        email: fieldErrors.email?.[0] ?? "",
        message: fieldErrors.message?.[0] ?? "",
        website: "",
      });
      setStatus("error");
      setStatusMessage("Please check the highlighted fields and try again.");
      return;
    }

    setErrors({});
    setStatus("sending");
    setStatusMessage("");
    const response = await apiFetch<unknown>("/api/contact", {
      method: "POST",
      body: result.data,
      admin: false,
    });

    if (response.success) {
      setValues(emptyValues);
      setStatus("success");
      setStatusMessage("Thanks for reaching out. Your message has been sent.");
      return;
    }

    setStatus("error");
    setStatusMessage(response.error);
  }

  const phoneHref = profile.phone.replace(/[^\d+]/g, "");

  return (
    <section className="bg-white py-8 sm:py-16 dark:bg-slate-950" id="contact">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Get in touch"
          title="Have a project or opportunity in mind?"
          description="Send a note and I’ll get back to you as soon as I can."
        />
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-8">
          <aside className="rounded-3xl bg-slate-950 p-5 text-white shadow-sm transition duration-300 hover:scale-[1.01] hover:shadow-xl sm:p-6 dark:bg-slate-900">
            <h3 className="text-xl font-semibold leading-tight">Contact details</h3>
            <p className="mt-3 text-justify text-sm font-light leading-normal text-slate-300">
              You can reach me directly using the details below or send a message with the form.
            </p>
            <ul className="mt-6 space-y-4">
              <li className="flex items-start gap-3">
                <Mail aria-hidden="true" className="mt-0.5 shrink-0 text-blue-300" size={18} />
                <a className="break-all text-sm text-slate-200 hover:text-white" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone aria-hidden="true" className="mt-0.5 shrink-0 text-blue-300" size={18} />
                <a className="text-sm text-slate-200 hover:text-white" href={`tel:${phoneHref}`}>
                  {profile.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 shrink-0 text-blue-300" size={18} />
                <span className="text-sm text-slate-200">{profile.location}</span>
              </li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-700 pt-5">
              {profile.linkedinUrl.startsWith("https://") ? (
                <SafeExternalLink
                  aria-label="LinkedIn profile"
                  className="inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  href={profile.linkedinUrl}
                >
                  <Linkedin aria-hidden="true" size={18} />
                </SafeExternalLink>
              ) : null}
              {profile.githubUrl.startsWith("https://") ? (
                <SafeExternalLink
                  aria-label="GitHub profile"
                  className="inline-flex size-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  href={profile.githubUrl}
                >
                  <Github aria-hidden="true" size={18} />
                </SafeExternalLink>
              ) : null}
            </div>
          </aside>

          <form
            className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:scale-[1.005] hover:shadow-lg sm:p-6 dark:border-slate-800 dark:bg-slate-900"
            noValidate
            onSubmit={submitContact}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-100" htmlFor="contact-name">
                  Name
                </label>
                <input
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  aria-invalid={Boolean(errors.name)}
                  autoComplete="name"
                  className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 aria-invalid:border-rose-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  id="contact-name"
                  maxLength={80}
                  onChange={(event) => updateField("name", event.target.value)}
                  placeholder="Your name"
                  suppressHydrationWarning
                  value={values.name}
                />
                {errors.name ? <p className="mt-1.5 text-sm text-rose-700 dark:text-rose-300" id="contact-name-error">{errors.name}</p> : null}
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-100" htmlFor="contact-email">
                  Email
                </label>
                <input
                  aria-describedby={errors.email ? "contact-email-error" : undefined}
                  aria-invalid={Boolean(errors.email)}
                  autoComplete="email"
                  className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 aria-invalid:border-rose-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                  id="contact-email"
                  maxLength={254}
                  onChange={(event) => updateField("email", event.target.value)}
                  placeholder="you@example.com"
                  suppressHydrationWarning
                  type="email"
                  value={values.email}
                />
                {errors.email ? <p className="mt-1.5 text-sm text-rose-700 dark:text-rose-300" id="contact-email-error">{errors.email}</p> : null}
              </div>
            </div>
            <div className="mt-5">
              <div className="mb-2 flex items-center justify-between gap-3">
                <label className="text-sm font-semibold text-slate-800 dark:text-slate-100" htmlFor="contact-message">
                  Message
                </label>
                <span className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
                  {values.message.length}/2000
                </span>
              </div>
              <textarea
                aria-describedby={errors.message ? "contact-message-error" : "contact-message-count"}
                aria-invalid={Boolean(errors.message)}
                className="min-h-40 w-full resize-y rounded-xl border border-slate-300 bg-white px-4 py-3 text-base leading-relaxed text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 aria-invalid:border-rose-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
                id="contact-message"
                maxLength={2000}
                onChange={(event) => updateField("message", event.target.value)}
                placeholder="Tell me a little about what you have in mind..."
                value={values.message}
              />
              <span className="sr-only" id="contact-message-count">Maximum 2,000 characters.</span>
              {errors.message ? <p className="mt-1.5 text-sm text-rose-700 dark:text-rose-300" id="contact-message-error">{errors.message}</p> : null}
            </div>

            <div aria-hidden="true" className="sr-only">
              <label htmlFor="contact-website">Leave this field empty</label>
              <input
                autoComplete="off"
                id="contact-website"
                name="website"
                onChange={(event) => updateField("website", event.target.value)}
                tabIndex={-1}
                value={values.website}
              />
            </div>

            <div aria-live="polite" className="mt-5 min-h-6" role="status">
              {statusMessage ? (
                <p className={`text-sm leading-normal ${status === "success" ? "text-emerald-700 dark:text-emerald-300" : "text-rose-700 dark:text-rose-300"}`}>
                  {statusMessage}
                </p>
              ) : null}
            </div>
            <button
              className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
              disabled={status === "sending"}
              suppressHydrationWarning
              type="submit"
            >
              {status === "sending" ? (
                <>
                  <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Sending…
                </>
              ) : (
                "Send Message"
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
