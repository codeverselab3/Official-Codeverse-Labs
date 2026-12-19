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
        "rounded-[22%] object-cover",
        inverted && "ring-1 ring-white/25",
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
