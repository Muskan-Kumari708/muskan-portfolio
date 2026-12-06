import Link from "next/link";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-12 text-slate-950 dark:bg-slate-950 dark:text-white sm:px-8">
      <div className="w-full max-w-md">
        <header className="mb-6 flex items-center justify-between">
          <Link
            className="inline-flex min-h-11 items-center gap-3 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            href="/"
          >
            <span className="flex size-11 items-center justify-center rounded-2xl bg-blue-600 text-sm font-bold text-white shadow-md shadow-blue-600/20">
              MK
            </span>
            <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
              Portfolio Admin
            </span>
          </Link>
          <ThemeToggle />
        </header>

        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-700 dark:text-blue-300">
            Private area
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight">Sign in</h1>
          <p className="mt-3 text-sm leading-normal text-slate-600 dark:text-slate-300">
            Enter your admin credentials to continue.
          </p>
          <AdminLoginForm />
        </section>
      </div>
    </main>
  );
}
