import { useId } from "react";
import { cn } from "@/lib/format";

/** Simbol heksagonal "C" dengan glyph </> — digambar ulang sebagai vektor presisi dari logo resmi Codeverse Labs. */
export function LogoMark({
  className,
  title,
  inverted = false,
}: {
  className?: string;
  title?: string;
  inverted?: boolean;
}) {
  const id = useId();
  const topGrad = `${id}-top`;
  const bottomGrad = `${id}-bottom`;
  const foldShadow = `${id}-fold`;

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id={topGrad} x1="0.18" y1="0.06" x2="0.88" y2="0.45">
          <stop offset="0" stopColor="#2DB3FF" />
          <stop offset="0.55" stopColor="#1B85FA" />
          <stop offset="1" stopColor="#136DF2" />
        </linearGradient>
        <linearGradient id={bottomGrad} x1="0.15" y1="0.3" x2="0.88" y2="0.9">
          <stop offset="0" stopColor="#1B83FA" />
          <stop offset="0.55" stopColor="#1361EB" />
          <stop offset="1" stopColor="#1443D1" />
        </linearGradient>
        <linearGradient id={foldShadow} x1="0" y1="0" x2="1" y2="0.35">
          <stop offset="0" stopColor="#092B96" stopOpacity="0.58" />
          <stop offset="1" stopColor="#092B96" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Bayangan lipatan halus di sisi kiri */}
      <path
        fill={`url(#${foldShadow})`}
        d="M9.2 39.5 C16.5 36.2 24.2 34.8 30.8 35.8 L30.8 65.8 C22.5 64 14.5 59.8 9.2 54 Z"
      />

      {/* Glyph </> di dalam heksagon tengah */}
      <g
        fill="none"
        stroke={inverted ? "#FFFFFF" : "#1872F0"}
        strokeWidth="5.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M44.2 42.5 L36.5 50 L44.2 57.5" />
        <path d="M54.2 40.5 L48.8 59.5" />
        <path d="M59.2 42.5 L66.9 50 L59.2 57.5" />
      </g>
    </svg>
  );
}

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="size-9 shrink-0" inverted={inverted} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[17px] font-extrabold tracking-[0.06em]",
            inverted ? "text-white" : "text-ink-900",
          )}
        >
          CODEVERSE
        </span>
        <span
          className={cn(
            "mt-1 flex items-center gap-1.5 text-[9px] font-semibold tracking-[0.42em]",
            inverted ? "text-ink-300" : "text-ink-600",
          )}
        >
          <span aria-hidden className={cn("h-px w-3", inverted ? "bg-ink-500" : "bg-ink-400")} />
          LABS
          <span aria-hidden className={cn("-ml-1.5 h-px w-3", inverted ? "bg-ink-500" : "bg-ink-400")} />
        </span>
      </span>
    </span>
  );
}
