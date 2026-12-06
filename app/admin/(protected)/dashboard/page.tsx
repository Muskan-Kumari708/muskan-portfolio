export default function AdminDashboardPage() {
  return (
    <section>
      <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">Admin dashboard</h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-slate-600 dark:text-slate-300">
        Manage portfolio content stored in Supabase. Changes update the public website.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[
          ["Profile", "Edit contact and introduction details."],
          ["Projects", "Create, update and remove project entries."],
          ["Skills", "Organize skill groups and items."],
          ["Education", "Edit study history and dates."],
          ["Achievements", "Update achievement text."],
          ["Messages", "Review and manage real contact messages."],
          ["Settings", "Edit sample site metadata and availability."],
        ].map(([title, description]) => (
          <article
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            key={title}
          >
            <h2 className="font-semibold leading-tight">{title}</h2>
            <p className="mt-2 text-sm leading-normal text-slate-600 dark:text-slate-300">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
