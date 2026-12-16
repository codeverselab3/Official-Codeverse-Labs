import { CoverImage } from "@/components/ui/cover-image";
import type { ProjectCategory } from "@/lib/types";
import { cn } from "@/lib/format";

const categoryAccent: Record<ProjectCategory, { bg: string; stroke: string; badge: string }> = {
  web: { bg: "bg-ink-950", stroke: "#4d93ff", badge: "WEB ARCHITECTURE" },
  mobile: { bg: "bg-[#081b38]", stroke: "#25A4FF", badge: "MOBILE & OFFLINE" },
  system: { bg: "bg-[#0a1730]", stroke: "#34d399", badge: "ATOMIC SYSTEM" },
  ai: { bg: "bg-[#0c142c]", stroke: "#84b6ff", badge: "AI & MODELING" },
};

export function ProjectCover({
  coverUrl,
  title,
  category,
  stack = [],
  showStack = false,
  className,
  priority = false,
}: {
  coverUrl: string | null;
  title: string;
  category: ProjectCategory;
  stack?: string[];
  showStack?: boolean;
  className?: string;
  priority?: boolean;
}) {
  if (coverUrl) {
    return (
      <div className={cn("relative overflow-hidden bg-ink-100", className)}>
        <CoverImage
          src={coverUrl}
          alt={title}
          fill
          priority={priority}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
    );
  }

  const theme = categoryAccent[category];

  return (
    <div className={cn("relative overflow-hidden bg-blueprint-dark text-white select-none", theme.bg, className)}>
      <div className="absolute inset-0 flex flex-col justify-between p-5 sm:p-6">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] tracking-[0.16em] text-ink-300 uppercase">{theme.badge}</span>
          <span className="flex items-center gap-1.5" aria-hidden>
            <span className="size-1.5 rounded-full bg-white/25" />
            <span className="size-1.5 rounded-full bg-white/25" />
            <span className="size-1.5 rounded-full bg-brand-400" />
          </span>
        </div>

        {/* Diagram skematis SVG unik per kategori */}
        <svg viewBox="0 0 360 120" className="my-auto h-28 w-full opacity-95" aria-hidden>
          {category === "web" ? (
            <g fill="none" stroke={theme.stroke} strokeWidth="1.5">
              <rect x="8" y="14" width="344" height="92" rx="8" strokeOpacity="0.35" />
              <line x1="8" y1="34" x2="352" y2="34" strokeOpacity="0.25" />
              <polyline points="28,88 78,68 122,74 174,48 228,58 282,38 332,44" strokeWidth="2.2" />
              <rect x="28" y="42" width="64" height="12" rx="3" strokeOpacity="0.3" />
              <circle cx="282" cy="38" r="3.5" fill={theme.stroke} />
            </g>
          ) : null}
          {category === "mobile" ? (
            <g fill="none" stroke={theme.stroke} strokeWidth="1.5">
              <rect x="134" y="8" width="92" height="104" rx="12" strokeOpacity="0.65" />
              <line x1="164" y1="18" x2="196" y2="18" strokeOpacity="0.4" />
              <rect x="148" y="30" width="64" height="24" rx="4" strokeOpacity="0.35" />
              <rect x="148" y="62" width="28" height="28" rx="4" strokeOpacity="0.35" />
              <rect x="184" y="62" width="28" height="28" rx="4" fill={theme.stroke} fillOpacity="0.18" />
              <path d="M40 60 H116 M244 60 H320" strokeDasharray="4 4" strokeOpacity="0.35" />
            </g>
          ) : null}
          {category === "system" ? (
            <g fill="none" stroke={theme.stroke} strokeWidth="1.5">
              <rect x="18" y="34" width="84" height="52" rx="6" strokeOpacity="0.55" />
              <rect x="138" y="18" width="84" height="36" rx="6" strokeOpacity="0.7" />
              <rect x="138" y="66" width="84" height="36" rx="6" strokeOpacity="0.45" />
              <rect x="258" y="34" width="84" height="52" rx="6" fill={theme.stroke} fillOpacity="0.14" />
              <path d="M102 60 H120 L138 36 M120 60 L138 84 M222 36 L240 60 H258 M222 84 L240 60" strokeOpacity="0.6" />
            </g>
          ) : null}
          {category === "ai" ? (
            <g fill="none" stroke={theme.stroke} strokeWidth="1.5">
              <circle cx="56" cy="34" r="10" strokeOpacity="0.55" />
              <circle cx="56" cy="86" r="10" strokeOpacity="0.55" />
              <circle cx="180" cy="24" r="10" strokeOpacity="0.7" />
              <circle cx="180" cy="60" r="12" fill={theme.stroke} fillOpacity="0.2" />
              <circle cx="180" cy="96" r="10" strokeOpacity="0.7" />
              <circle cx="304" cy="60" r="14" strokeOpacity="0.85" />
              <path
                d="M66 34 L168 24 M66 34 L168 60 M66 86 L168 60 M66 86 L168 96 M192 24 L290 60 M192 60 L290 60 M192 96 L290 60"
                strokeOpacity="0.32"
              />
            </g>
          ) : null}
        </svg>

        {showStack && stack.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {stack.slice(0, 3).map((item) => (
              <span
                key={item}
                className="rounded border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-ink-200"
              >
                {item}
              </span>
            ))}
          </div>
        ) : (
          <span className="font-mono text-[10px] tracking-[0.12em] text-ink-400/80 uppercase">
            {title}
          </span>
        )}
      </div>
    </div>
  );
}
