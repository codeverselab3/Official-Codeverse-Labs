import { cn } from "@/lib/format";

type BadgeTone = "neutral" | "brand" | "success" | "warning" | "danger" | "dark";

const tones: Record<BadgeTone, string> = {
  neutral: "border-ink-300 bg-transparent text-ink-600",
  brand: "border-brand-300 bg-brand-50 text-brand-800",
  success: "border-success-600/25 bg-success-50 text-success-600",
  warning: "border-warning-600/25 bg-warning-50 text-warning-600",
  danger: "border-danger-600/25 bg-danger-50 text-danger-600",
  dark: "border-white/20 bg-white/5 text-ink-100",
};

export function Badge({
  children,
  tone = "neutral",
  mono = false,
  className,
}: {
  children: React.ReactNode;
  tone?: BadgeTone;
  mono?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide",
        mono && "font-mono uppercase",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
