"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Enter your email and password, then try again.");
      return;
    }

    setSubmitting(true);
    const supabase = createSupabaseBrowserClient();
    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    if (authError) {
      setSubmitting(false);
      setError("Invalid email or password.");
      return;
    }

    const { data: adminRow, error: adminError } = await supabase
      .from("admin_users")
      .select("user_id")
      .eq("user_id", data.user.id)
      .maybeSingle();

    if (adminError || !adminRow) {
      await supabase.auth.signOut();
      setSubmitting(false);
      setError("This account does not have admin access.");
      return;
    }

    setSubmitting(false);
    router.refresh();
    router.replace("/admin/dashboard");
  }

  return (
    <form className="mt-8 space-y-5" noValidate onSubmit={submit}>
      <div>
        <label
          className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-100"
          htmlFor="admin-email"
        >
          Email
        </label>
        <input
          autoComplete="email"
          className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          id="admin-email"
          maxLength={100}
          onChange={(event) => setEmail(event.target.value)}
          required
          suppressHydrationWarning
          type="email"
          value={email}
        />
      </div>

      <div>
        <label
          className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-100"
          htmlFor="admin-password"
        >
          Password
        </label>
        <input
          autoComplete="current-password"
          className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white"
          id="admin-password"
          maxLength={256}
          onChange={(event) => setPassword(event.target.value)}
          required
          suppressHydrationWarning
          type="password"
          value={password}
        />
      </div>

      <div aria-live="polite" className="min-h-6" role="status">
        {error ? <p className="text-sm leading-normal text-rose-700 dark:text-rose-300">{error}</p> : null}
      </div>

      <button
        className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-wait disabled:opacity-70"
        disabled={submitting}
        suppressHydrationWarning
        type="submit"
      >
        {submitting ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
