import { AdminLogoutButton } from "@/components/admin/AdminLogoutButton";

export default function AdminDashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50 px-5 py-12 text-slate-950 dark:bg-slate-950 dark:text-white sm:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-blue-700 dark:text-blue-300">
              Muskan Kumari Portfolio
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
              Admin dashboard
            </h1>
          </div>
          <AdminLogoutButton />
        </header>

        <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <h2 className="text-xl font-semibold">Admin area</h2>
          <p className="mt-3 max-w-2xl leading-7 text-slate-600 dark:text-slate-300">
            Your admin session is active. Admin tools will be added in the next stage.
          </p>
        </section>
      </div>
    </main>
  );
}
