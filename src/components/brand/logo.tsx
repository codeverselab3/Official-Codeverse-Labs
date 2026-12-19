import Image from "next/image";
import { cn } from "@/lib/format";

/** Logo resmi Codeverse Labs: mark "C" heksagonal putih pada bidang ungu. */
export function LogoMark({
  className,
  title,
  inverted = false,
}: {
  className?: string;
  title?: string;
  inverted?: boolean;
}) {
  return (
    <Image
      src="/logo.png"
      alt={title ?? ""}
      aria-hidden={title ? undefined : true}
      width={160}
      height={160}
      className={cn(
        "rounded-[24%] object-cover ring-1 ring-ink-900/10",
        inverted && "ring-white/25",
        className,
      )}
    />
  );
}

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="size-9 shrink-0" inverted={inverted} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-serif text-[19px] font-medium tracking-[-0.01em]",
            inverted ? "text-canvas" : "text-ink-950",
          )}
        >
          Codeverse
        </span>
        <span
          className={cn(
            "mt-1 font-mono text-[8px] font-medium tracking-[0.44em] uppercase",
            inverted ? "text-ink-300" : "text-ink-500",
          )}
        >
          Labs
        </span>
      </span>
    </span>
  );
}
