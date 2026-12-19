import { cn } from "@/lib/format";

type SectionHeadingProps = {
  index?: string;
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const dark = tone === "dark";

  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "eyebrow flex items-center gap-3",
            align === "center" && "justify-center",
            dark && "text-brand-200",
          )}
        >
          {index ? <span className="text-ink-500">{index}</span> : null}
          <span aria-hidden className={cn("h-px w-7", dark ? "bg-brand-300/50" : "bg-ink-300")} />
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-serif text-[clamp(2rem,4vw,3.35rem)] leading-[1.06] font-light tracking-[-0.025em]",
          eyebrow && "mt-6",
          dark ? "text-canvas" : "text-ink-950",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 max-w-xl text-[15px] leading-relaxed sm:text-base",
            align === "center" && "mx-auto",
            dark ? "text-ink-300" : "text-ink-600",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
