import type { ComponentProps } from "react";
import { cn } from "@/lib/format";

const controlBase =
  "w-full rounded-lg border bg-white px-3.5 py-2.5 text-[15px] text-ink-900 placeholder:text-ink-400 transition-colors " +
  "focus:border-brand-600 focus:outline-2 focus:outline-offset-0 focus:outline-brand-600/20 " +
  "disabled:cursor-not-allowed disabled:bg-ink-50 disabled:text-ink-500";

export function Field({
  label,
  htmlFor,
  required,
  hint,
  error,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label htmlFor={htmlFor} className="block text-sm font-semibold text-ink-800">
        {label}
        {required ? <span className="ml-1 text-brand-600" aria-hidden>*</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${htmlFor}-error`} role="alert" className="text-xs font-medium text-danger-600">
          {error}
        </p>
      ) : hint ? (
        <p id={`${htmlFor}-hint`} className="text-xs text-ink-500">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function Input({
  hasError,
  className,
  ...props
}: ComponentProps<"input"> & { hasError?: boolean }) {
  return (
    <input
      aria-invalid={hasError || undefined}
      className={cn(
        controlBase,
        "h-11",
        hasError ? "border-danger-600 focus:border-danger-600 focus:outline-danger-600/20" : "border-ink-200 hover:border-ink-300",
        className,
      )}
      {...props}
    />
  );
}

export function Select({
  hasError,
  className,
  ...props
}: ComponentProps<"select"> & { hasError?: boolean }) {
  return (
    <div className="relative">
      <select
        aria-invalid={hasError || undefined}
        className={cn(
          controlBase,
          "h-11 appearance-none [-webkit-appearance:none] [-moz-appearance:none] bg-none truncate pr-10",
          hasError ? "border-danger-600 focus:border-danger-600 focus:outline-danger-600/20" : "border-ink-200 hover:border-ink-300",
          className,
        )}
        {...props}
      />
      <svg
        viewBox="0 0 20 20"
        fill="none"
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-ink-500"
      >
        <path d="M6 8l4 4 4-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function Textarea({
  hasError,
  className,
  ...props
}: ComponentProps<"textarea"> & { hasError?: boolean }) {
  return (
    <textarea
      aria-invalid={hasError || undefined}
      className={cn(
        controlBase,
        "min-h-28 resize-y leading-relaxed",
        hasError ? "border-danger-600 focus:border-danger-600 focus:outline-danger-600/20" : "border-ink-200 hover:border-ink-300",
        className,
      )}
      {...props}
    />
  );
}
