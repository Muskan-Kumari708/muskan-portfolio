"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api-client";

export function AdminLogoutButton() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function logout() {
    setSubmitting(true);
    setError("");
    const response = await apiFetch<null>("/api/admin/logout", {
      method: "POST",
    });

    if (!response.success) {
      setSubmitting(false);
      setError("Unable to log out right now. Please try again.");
      return;
    }

    router.replace("/admin/login");
  }

  return (
    <div className="text-right">
      <button
        className="inline-flex min-h-11 items-center justify-center rounded-full border border-slate-300 px-5 text-sm font-semibold text-slate-700 transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-wait disabled:opacity-70 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-900"
        disabled={submitting}
        onClick={logout}
        type="button"
      >
        {submitting ? "Signing out…" : "Log out"}
      </button>
      {error ? <p className="mt-2 text-xs text-rose-700 dark:text-rose-300">{error}</p> : null}
    </div>
  );
}
