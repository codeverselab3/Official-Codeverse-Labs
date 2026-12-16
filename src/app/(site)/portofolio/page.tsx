import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/projects/project-card";
import { CtaBanner } from "@/components/sections/cta-banner";
import { SupabaseNotice } from "@/components/sections/supabase-notice";
import { isSupabaseConfigured } from "@/lib/env";
import { cn } from "@/lib/format";
import { getSiteCopy } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { getProjects } from "@/lib/queries";
import type { ProjectCategory } from "@/lib/types";

export const metadata: Metadata = {
  title: "Portofolio",
  description:
    "Kumpulan studi kasus web app, aplikasi mobile Android & PWA, sistem bisnis custom, dan AI yang dikembangkan oleh Codeverse Labs.",
};

function parseCategory(value?: string): ProjectCategory | undefined {
  if (value === "web" || value === "mobile" || value === "system" || value === "ai") return value;
  return undefined;
}

export default async function PortofolioPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string }>;
}) {
  const [{ kategori }, locale] = await Promise.all([searchParams, getServerLocale()]);
  const copy = getSiteCopy(locale);
  const activeCategory = parseCategory(kategori);
  const projects = await getProjects(activeCategory);

  const categories: { key?: ProjectCategory; label: string }[] = [
    { label: copy.portofolioPage.allLabel },
    { key: "web", label: copy.categories.web },
    { key: "mobile", label: copy.categories.mobile },
    { key: "system", label: copy.categories.system },
    { key: "ai", label: copy.categories.ai },
  ];

  return (
    <>
      <section className="border-b border-ink-200 bg-blueprint py-12 sm:py-16">
        <div className="container-page">
          <div className="max-w-3xl">
            <p className="eyebrow">{copy.portofolioPage.eyebrow}</p>
            <h1 className="mt-3 text-3xl leading-[1.12] font-extrabold tracking-tight text-ink-900 text-balance sm:text-4xl lg:text-[2.75rem]">
              {copy.portofolioPage.title}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-600 sm:text-lg">{copy.portofolioPage.description}</p>
          </div>

          <nav aria-label={copy.portofolioPage.filterAria} className="mt-8 flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isSelected = activeCategory === cat.key;
              return (
                <Link
                  key={cat.label}
                  href={cat.key ? `/portofolio?kategori=${cat.key}` : "/portofolio"}
                  aria-current={isSelected ? "page" : undefined}
                  className={cn(
                    "inline-flex h-10 items-center rounded-lg border px-4 text-sm font-semibold transition-colors",
                    isSelected
                      ? "border-brand-600 bg-brand-600 text-white"
                      : "border-ink-200 bg-white text-ink-700 hover:border-ink-300 hover:text-ink-900",
                  )}
                >
                  {cat.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="container-page">
          {!isSupabaseConfigured ? (
            <SupabaseNotice context={copy.portofolioPage.eyebrow} locale={locale} />
          ) : projects.length === 0 ? (
            <div className="rounded-2xl border border-ink-200 bg-white p-10 text-center">
              <p className="text-lg font-bold text-ink-900">
                {activeCategory
                  ? copy.portofolioPage.emptyCategory(copy.categories[activeCategory])
                  : copy.portofolioPage.emptyAll}
              </p>
              <p className="mt-2 text-sm text-ink-600">
                {activeCategory ? copy.portofolioPage.emptyCategoryHint : copy.portofolioPage.emptyAllHint}
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  locale={locale}
                  wide={idx === 0 && projects.length >= 3 && projects.length % 2 === 1}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBanner locale={locale} />
    </>
  );
}
