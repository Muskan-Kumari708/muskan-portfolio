import type { ChangeEvent, InputHTMLAttributes } from "react";

interface FormFieldProps {
  id: string;
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  type?: InputHTMLAttributes<HTMLInputElement>["type"];
  multiline?: boolean;
  maxLength?: number;
  required?: boolean;
}

const controlClassName =
  "min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white";

export function FormField({
  id,
  label,
  value,
  onChange,
  type = "text",
  multiline = false,
  maxLength,
  required = false,
}: FormFieldProps) {
  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    onChange(event.target.value);
  }

  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-slate-800 dark:text-slate-100" htmlFor={id}>
        {label}
      </label>
      {multiline ? (
        <textarea
          className={`${controlClassName} min-h-28 resize-y leading-relaxed`}
          id={id}
          maxLength={maxLength}
          onChange={handleChange}
          required={required}
          value={value}
        />
      ) : (
        <input
          className={controlClassName}
          id={id}
          maxLength={maxLength}
          onChange={handleChange}
          required={required}
          type={type}
          value={value}
        />
      )}
    </div>
  );
}
