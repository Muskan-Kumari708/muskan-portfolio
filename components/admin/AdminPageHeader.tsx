export function AdminPageHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <header className="mb-7">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-blue-700 dark:text-blue-300">
        Demo editor
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      <p className="mt-3 max-w-3xl leading-7 text-slate-600 dark:text-slate-300">
        {description}
      </p>
    </header>
  );
}

export function DemoSaveActions({
  status,
  onSave,
  onReset,
}: {
  status: string;
  onSave: () => void;
  onReset: () => void;
}) {
  return (
    <div className="mt-6 flex flex-col gap-3 border-t border-slate-200 pt-5 dark:border-slate-800 sm:flex-row sm:items-center sm:justify-between">
      <p aria-live="polite" className="min-h-6 text-sm text-slate-600 dark:text-slate-300" role="status">
        {status}
      </p>
      <div className="flex flex-wrap gap-3">
        <button
          className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-300 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          onClick={onReset}
          type="button"
        >
          Restore demo values
        </button>
        <button
          className="inline-flex min-h-11 items-center justify-center rounded-xl bg-blue-600 px-5 text-sm font-semibold text-white hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          onClick={onSave}
          type="button"
        >
          Save in this browser
        </button>
      </div>
    </div>
  );
}

export function DemoLoading() {
  return (
    <p aria-live="polite" className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300" role="status">
      Loading browser demo data…
    </p>
  );
}
