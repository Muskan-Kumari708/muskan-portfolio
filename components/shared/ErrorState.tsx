interface ErrorStateProps {
  title?: string;
  description: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = "Something went wrong",
  description,
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      aria-live="polite"
      className="rounded-2xl border border-rose-200 bg-rose-50 p-6 dark:border-rose-900 dark:bg-rose-950/40"
      role="alert"
    >
      <h3 className="font-semibold leading-tight text-rose-950 dark:text-rose-100">{title}</h3>
      <p className="mt-2 text-sm leading-normal text-rose-800 dark:text-rose-200">
        {description}
      </p>
      {onRetry ? (
        <button
          className="mt-4 min-h-11 rounded-lg bg-rose-900 px-4 text-sm font-semibold text-white hover:bg-rose-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700"
          onClick={onRetry}
          type="button"
        >
          Try again
        </button>
      ) : null}
    </div>
  );
}
