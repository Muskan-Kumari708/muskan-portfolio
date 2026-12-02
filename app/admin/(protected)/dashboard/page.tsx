export default function AdminDashboardPage() {
  return (
    <section>
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Admin dashboard</h1>
      <p className="mt-3 max-w-2xl leading-7 text-slate-600 dark:text-slate-300">
        Edit sample portfolio content in this browser. These demo changes do not update the public website.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[
          ["Profile", "Edit contact and introduction details."],
          ["Projects", "Try editing project descriptions and links."],
          ["Skills", "Organize skill groups and items."],
          ["Education", "Edit study history and dates."],
          ["Achievements", "Update achievement text."],
          ["Messages", "See where real contact messages are delivered."],
          ["Settings", "Edit sample site metadata and availability."],
        ].map(([title, description]) => (
          <article
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            key={title}
          >
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
              {description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
