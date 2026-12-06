interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
      <h3 className="font-semibold leading-tight text-slate-900 dark:text-white">{title}</h3>
      <p className="mt-2 text-sm leading-normal text-slate-600 dark:text-slate-300">
        {description}
      </p>
    </div>
  );
}
