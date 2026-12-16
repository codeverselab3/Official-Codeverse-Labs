import { cn } from "@/lib/format";

type SectionHeadingProps = {
  index?: string;
  eyebrow: string;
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
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p className={cn("eyebrow flex items-center gap-3", align === "center" && "justify-center", dark && "text-brand-300")}>
        {index ? <span className="text-ink-400">{index}</span> : null}
        {index ? <span aria-hidden className={cn("h-px w-6", dark ? "bg-ink-600" : "bg-ink-300")} /> : null}
        {eyebrow}
      </p>
      <h2
        className={cn(
          "mt-3 text-2xl leading-[1.18] font-bold tracking-tight text-balance sm:text-[2rem]",
          dark ? "text-white" : "text-ink-900",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className={cn("mt-3 text-base leading-relaxed text-pretty sm:text-[17px]", dark ? "text-ink-300" : "text-ink-600")}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
