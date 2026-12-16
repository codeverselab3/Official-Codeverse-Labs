import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/projects/project-card";
import { CtaBanner } from "@/components/sections/cta-banner";
import { SupabaseNotice } from "@/components/sections/supabase-notice";
import { categoryLabels } from "@/config/site";
import { isSupabaseConfigured } from "@/lib/env";
import { cn } from "@/lib/format";
import { getProjects } from "@/lib/queries";
import type { ProjectCategory } from "@/lib/types";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Portofolio",
  description:
    "Kumpulan studi kasus web app, aplikasi mobile Android & PWA, sistem bisnis custom, dan AI yang dikembangkan oleh Codeverse Labs.",
};

const categories: { key?: ProjectCategory; label: string }[] = [
  { label: "Semua" },
  { key: "web", label: categoryLabels.web },
  { key: "mobile", label: categoryLabels.mobile },
  { key: "system", label: categoryLabels.system },
  { key: "ai", label: categoryLabels.ai },
];

function parseCategory(value?: string): ProjectCategory | undefined {
  if (value === "web" || value === "mobile" || value === "system" || value === "ai") return value;
  return undefined;
}

export default async function PortofolioPage({
  searchParams,
}: {
  searchParams: Promise<{ kategori?: string }>;
}) {
  const { kategori } = await searchParams;
  const activeCategory = parseCategory(kategori);
  const projects = await getProjects(activeCategory);

  return (
    <>
      <section className="border-b border-ink-200 bg-blueprint py-12 sm:py-16">
        <div className="container-page">
          <div className="max-w-3xl">
            <p className="eyebrow">Portofolio</p>
            <h1 className="mt-3 text-3xl leading-[1.12] font-extrabold tracking-tight text-ink-900 text-balance sm:text-4xl lg:text-[2.75rem]">
              Karya nyata dan studi kasus teknis.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-ink-600 sm:text-lg">
              Setiap project mendokumentasikan masalah yang dihadapi, keputusan arsitektur yang diambil, serta hasil
              yang terukur.
            </p>
          </div>

          <nav aria-label="Filter kategori portofolio" className="mt-8 flex flex-wrap gap-2">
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
            <SupabaseNotice context="Daftar Portofolio" />
          ) : projects.length === 0 ? (
            <div className="rounded-2xl border border-ink-200 bg-white p-10 text-center">
              <p className="text-lg font-bold text-ink-900">
                {activeCategory
                  ? `Belum ada studi kasus di kategori ${categoryLabels[activeCategory]}.`
                  : "Belum ada studi kasus yang dipublikasikan."}
              </p>
              <p className="mt-2 text-sm text-ink-600">
                {activeCategory
                  ? "Coba pilih kategori lain atau tambahkan project melalui panel admin."
                  : "Tambahkan project melalui dashboard admin atau jalankan supabase/seed.sql."}
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project, idx) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  wide={idx === 0 && projects.length >= 3 && projects.length % 2 === 1}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
