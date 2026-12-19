"use client";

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
        "inline-flex items-center gap-0.5 rounded-full p-0.5 transition-opacity",
        isPending && "opacity-70",
        className,
      )}
    >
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
              "inline-flex cursor-pointer items-center gap-1.5 rounded-full font-mono text-[10px] font-bold tracking-[0.12em] transition-all duration-200",
              compact ? "h-8 px-2.5" : "h-7 px-2.5",
              active
                ? "bg-ink-950 text-canvas"
                : "text-ink-500 hover:bg-ink-100 hover:text-ink-900",
            )}
          >
            <Flag className={active ? "ring-canvas/30" : undefined} />
            <span>{code}</span>
          </button>
        );
      })}
    </div>
  );
}
