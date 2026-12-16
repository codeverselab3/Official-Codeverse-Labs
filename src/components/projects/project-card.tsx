import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectCover } from "@/components/projects/project-cover";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/format";
import { DEFAULT_LOCALE, getSiteCopy, type Locale } from "@/lib/i18n";
import type { ProjectSummary } from "@/lib/types";

export function ProjectCard({
  project,
  wide = false,
  locale = DEFAULT_LOCALE,
}: {
  project: ProjectSummary;
  wide?: boolean;
  locale?: Locale;
}) {
  const copy = getSiteCopy(locale);

  return (
    <article
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl border border-ink-200 bg-white transition-[border-color,box-shadow] duration-200 hover:border-ink-300 hover:shadow-[0_10px_30px_rgb(10_26_58/0.06)]",
        wide && "md:col-span-2 md:grid md:grid-cols-12",
      )}
    >
      <Link
        href={`/portofolio/${project.slug}`}
        className={cn(
          "block min-w-0 overflow-hidden",
          wide ? "aspect-[16/10] w-full md:col-span-6 md:aspect-auto md:min-h-[280px]" : "aspect-[16/9] w-full",
        )}
      >
        <ProjectCover
          coverUrl={project.cover_url}
          title={project.title}
          category={project.category}
          stack={project.stack}
          className="h-full w-full transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </Link>

      <div className={cn("flex min-w-0 flex-1 flex-col p-5 sm:p-6", wide && "justify-between md:col-span-6 md:p-8")}>
        <div>
          <div className="flex items-center justify-between gap-2">
            <Badge tone="brand">{copy.categories[project.category]}</Badge>
            {project.year ? <span className="shrink-0 font-mono text-xs text-ink-500">{project.year}</span> : null}
          </div>

          <h3 className={cn("mt-3.5 font-bold tracking-tight text-ink-900", wide ? "text-2xl" : "text-xl")}>
            <Link href={`/portofolio/${project.slug}`} className="transition-colors group-hover:text-brand-600">
              {project.title}
            </Link>
          </h3>

          {project.client ? <p className="mt-1 truncate text-xs font-medium text-ink-500">{project.client}</p> : null}

          <p className="mt-2.5 line-clamp-3 text-[15px] leading-relaxed text-ink-600">{project.summary}</p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink-100 pt-4">
          <span className="truncate font-mono text-xs text-ink-500">{project.stack.slice(0, 3).join(" · ")}</span>
          <Link
            href={`/portofolio/${project.slug}`}
            className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700"
          >
            {copy.portofolioPage.caseStudyLink}
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
