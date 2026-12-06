// Shows a friendly page when a requested route does not exist.
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-5 py-20">
      <div className="max-w-lg text-center">
        <p className="text-sm font-bold uppercase tracking-[0.22em] text-blue-600">404</p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight tracking-tight text-slate-950 dark:text-white">
          This page isn’t here
        </h1>
        <p className="mt-4 leading-relaxed text-slate-600 dark:text-slate-300">
          The address may have changed or the page may have moved. Head back to the portfolio to keep exploring.
        </p>
        <Link
          className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-blue-600 px-6 text-sm font-semibold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          href="/"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
