"use client";

import { Globe } from "lucide-react";
import { useLocale } from "@/components/providers/locale-provider";
import { getSiteCopy, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/format";

function IndonesiaFlag({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 12" aria-hidden className={cn("h-3 w-[18px] shrink-0 rounded-[2px] ring-1 ring-ink-900/15", className)}>
      <rect width="18" height="6" fill="#E11D2E" />
      <rect y="6" width="18" height="6" fill="#FFFFFF" />
    </svg>
  );
}

function EnglishFlag({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 18 12" aria-hidden className={cn("h-3 w-[18px] shrink-0 rounded-[2px] ring-1 ring-ink-900/15", className)}>
      <rect width="18" height="12" fill="#012169" />
      <path d="M0 0L18 12M18 0L0 12" stroke="#FFFFFF" strokeWidth="2.2" />
      <path d="M0 0L18 12M18 0L0 12" stroke="#C8102E" strokeWidth="1.1" />
      <path d="M9 0V12M0 6H18" stroke="#FFFFFF" strokeWidth="3.4" />
      <path d="M9 0V12M0 6H18" stroke="#C8102E" strokeWidth="1.8" />
    </svg>
  );
}

const options: { value: Locale; code: string; label: string; Flag: typeof IndonesiaFlag }[] = [
  { value: "id", code: "ID", label: "Bahasa Indonesia", Flag: IndonesiaFlag },
  { value: "en", code: "EN", label: "English", Flag: EnglishFlag },
];

export function LanguageSwitcher({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const { locale, isPending, setLocale } = useLocale();
  const copy = getSiteCopy(locale);

  return (
    <div
      role="group"
      aria-label={copy.header.languageAria}
      className={cn(
        "inline-flex items-center rounded-full border border-ink-200 bg-white p-0.5 shadow-[0_1px_2px_rgb(10_26_58/0.04)]",
        isPending && "opacity-80",
        className,
      )}
    >
      {!compact ? (
        <span
          aria-hidden
          className="flex size-7 items-center justify-center rounded-full text-brand-600"
        >
          <Globe className="size-3.5" strokeWidth={2.1} />
        </span>
      ) : null}

      <div className="flex items-center gap-0.5">
        {options.map(({ value, code, label, Flag }) => {
          const active = locale === value;
          return (
            <button
              key={value}
              type="button"
              aria-label={label}
              aria-pressed={active}
              onClick={() => setLocale(value)}
              className={cn(
                "inline-flex cursor-pointer items-center gap-1.5 rounded-full font-mono text-[11px] font-bold tracking-wider transition-all duration-150",
                compact ? "h-8 px-2.5" : "h-7 px-2.5",
                active
                  ? "bg-brand-600 text-white shadow-[0_1px_3px_rgb(17_89_235/0.35)]"
                  : "text-ink-600 hover:bg-ink-100/80 hover:text-ink-900",
              )}
            >
              <Flag className={active ? "ring-white/35" : undefined} />
              <span>{code}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
