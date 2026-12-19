import { cn } from "@/lib/format";

const capabilities = [
  "Web Applications",
  "Mobile",
  "Business Systems",
  "Platforms",
  "Automation",
  "Infrastructure",
];

function Row({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      aria-hidden={duplicate || undefined}
      className={cn(
        "flex shrink-0 items-center whitespace-nowrap motion-reduce:w-full motion-reduce:flex-wrap",
        duplicate && "motion-reduce:hidden",
      )}
    >
      {capabilities.map((item) => (
        <span key={item} className="flex items-center">
          <span className="px-5 font-serif text-lg font-light tracking-[-0.01em] text-ink-700 sm:px-7 sm:text-xl">
            {item}
          </span>
          <span aria-hidden className="size-1.5 rotate-45 bg-brand-500/70" />
        </span>
      ))}
    </div>
  );
}

export function CapabilityMarquee({ className }: { className?: string }) {
  return (
    <div className={cn("relative overflow-hidden border-t border-ink-200/80 bg-paper/60", className)}>
      <div className="flex overflow-hidden py-5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="flex w-max animate-marquee items-center hover:[animation-play-state:paused] motion-reduce:w-full">
          <Row />
          <Row duplicate />
        </div>
      </div>
    </div>
  );
}
