import { cn } from "@/lib/format";

/**
 * Header halaman publik yang seragam: latar warm mesh, hairline, dan
 * tipografi editorial yang konsisten di seluruh halaman.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  aside,
  children,
  className,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  aside?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("relative overflow-hidden border-b border-ink-200 bg-mesh", className)}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-blueprint opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-0 size-[420px] rounded-full bg-brand-200/30 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-48 left-1/4 size-[360px] rounded-full bg-accent-200/30 blur-3xl"
      />

      <div className="container-page relative py-14 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-8">
            <p className="eyebrow flex items-center gap-3">
              <span aria-hidden className="h-px w-7 bg-ink-300" />
              {eyebrow}
            </p>
            <h1 className="mt-6 max-w-4xl font-serif text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.02] font-light tracking-[-0.03em] text-ink-950">
              {title}
            </h1>
            {description ? (
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-600 sm:text-lg">
                {description}
              </p>
            ) : null}
            {children}
          </div>
          {aside ? <div className="min-w-0 lg:col-span-4">{aside}</div> : null}
        </div>
      </div>
    </section>
  );
}
