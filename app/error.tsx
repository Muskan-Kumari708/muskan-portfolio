// Shows a recoverable fallback for errors in this route segment.
"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Portfolio page error:", error);
  }, [error]);

  return (
    <main className="flex min-h-[70vh] items-center justify-center px-5 py-20">
      <div className="max-w-lg text-center">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-600">Something went wrong</p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-slate-950 dark:text-white">
          The page couldn’t load
        </h1>
        <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
          Please try again. If the problem continues, come back in a little while.
        </p>
        <button
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-blue-600 px-6 text-sm font-semibold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          onClick={reset}
          type="button"
        >
          Try again
        </button>
      </div>
    </main>
  );
}
