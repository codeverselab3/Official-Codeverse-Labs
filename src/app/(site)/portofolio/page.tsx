import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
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
  title: "Our Work",
  description:
    "Case studies of web apps, Android & PWA mobile apps, custom business systems, and AI projects built by Codeverse Labs.",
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
      <PageHero
        eyebrow={copy.portofolioPage.eyebrow}
        title={copy.portofolioPage.title}
        description={copy.portofolioPage.description}
      >
        <nav aria-label={copy.portofolioPage.filterAria} className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.key;
            return (
              <Link
                key={cat.label}
                href={cat.key ? `/portofolio?kategori=${cat.key}` : "/portofolio"}
                aria-current={isSelected ? "page" : undefined}
                className={cn(
                  "inline-flex h-10 items-center rounded-full border px-4 text-sm font-semibold transition-all",
                  isSelected
                    ? "border-brand-600 bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-[0_10px_20px_-12px_rgb(107_47_98/0.8)]"
                    : "border-ink-200 bg-white/80 text-ink-700 backdrop-blur hover:border-brand-300 hover:text-brand-700",
                )}
              >
                {cat.label}
              </Link>
            );
          })}
        </nav>
      </PageHero>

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
