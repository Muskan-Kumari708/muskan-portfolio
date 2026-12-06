"use client";

import { useEffect } from "react";
import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-white px-5 text-slate-950 dark:bg-slate-950 dark:text-white">
        <main className="max-w-lg text-center">
          <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-600">Portfolio</p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight">Something went wrong</h1>
          <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
            The site hit an unexpected problem. Please try again.
          </p>
          <button
            className="mt-8 min-h-12 rounded-full bg-blue-600 px-6 text-sm font-semibold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            onClick={reset}
            type="button"
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
