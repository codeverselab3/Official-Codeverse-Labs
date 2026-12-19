import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectCover } from "@/components/projects/project-cover";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { getSiteCopy } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { getAdjacentProjects, getProjectBySlug } from "@/lib/queries";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Studi Kasus Tidak Ditemukan" };

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} · Codeverse Labs`,
      description: project.summary,
      ...(project.cover_url ? { images: [{ url: project.cover_url }] } : {}),
    },
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const [{ slug }, locale] = await Promise.all([params, getServerLocale()]);
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const copy = getSiteCopy(locale);
  const related = await getAdjacentProjects(project.slug, 2);

  return (
    <>
      <article className="py-12 sm:py-16">
        <div className="container-page">
          <Link
            href="/portofolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-ink-600 transition-colors hover:text-ink-900"
          >
            <ArrowLeft className="size-4" aria-hidden />
            {copy.portofolioPage.backToPortfolio}
          </Link>

          <header className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge tone="brand">{copy.categories[project.category]}</Badge>
                {project.year ? <Badge mono>{project.year}</Badge> : null}
                {project.client ? <span className="text-sm font-medium text-ink-600">{project.client}</span> : null}
              </div>

              <h1 className="mt-4 font-serif text-3xl leading-[1.1] font-light tracking-[-0.03em] text-ink-950 sm:text-5xl">
                {project.title}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-ink-600">{project.summary}</p>
            </div>

            <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
              {project.live_url ? (
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-ink-200 bg-white px-5 text-[15px] font-semibold text-ink-900 transition-colors hover:border-ink-300 hover:bg-ink-50"
                >
                  {copy.portofolioPage.visitApp}
                  <ExternalLink className="size-4" aria-hidden />
                </a>
              ) : null}
              <ButtonLink href={`/kontak?layanan=${project.category === "ai" ? "system" : project.category}`}>
                {copy.portofolioPage.buildSimilar}
                <ArrowUpRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>
          </header>

          <div className="mt-10 overflow-hidden rounded-2xl border border-ink-200">
            <ProjectCover
              coverUrl={project.cover_url}
              title={project.title}
              category={project.category}
              stack={project.stack}
              priority
              className="aspect-[16/9] max-h-[460px] w-full"
            />
          </div>

          {project.results.length > 0 ? (
            <dl className="mt-10 grid gap-4 sm:grid-cols-3">
              {project.results.map((item, idx) => (
                <div key={`${item.label}-${idx}`} className="card-lift rounded-2xl border border-ink-200 bg-white p-6 hover:border-brand-200">
                  <dt className="font-mono text-xs tracking-wide text-ink-500 uppercase">{item.label}</dt>
                  <dd className="mt-2 font-serif text-2xl font-light tracking-tight text-brand-800 sm:text-3xl">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            <div className="min-w-0 space-y-8 lg:col-span-8">
              {project.challenge ? (
                <section className="rounded-2xl border border-ink-200 bg-white p-7 sm:p-8">
                  <h2 className="font-mono text-xs font-semibold tracking-[0.14em] text-brand-600 uppercase">
                    {copy.portofolioPage.challengeTitle}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed whitespace-pre-line text-ink-700">{project.challenge}</p>
                </section>
              ) : null}

              {project.solution ? (
                <section className="rounded-2xl border border-ink-200 bg-white p-7 sm:p-8">
                  <h2 className="font-mono text-xs font-semibold tracking-[0.14em] text-brand-600 uppercase">
                    {copy.portofolioPage.solutionTitle}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed whitespace-pre-line text-ink-700">{project.solution}</p>
                </section>
              ) : null}
            </div>

            <aside className="min-w-0 lg:col-span-4">
              <div className="rounded-2xl border border-ink-200 bg-white p-6">
                <h2 className="font-mono text-xs font-semibold tracking-[0.14em] text-ink-500 uppercase">
                  {copy.portofolioPage.stackTitle}
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <Badge key={tech} mono>
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </article>

      {related.length > 0 ? (
        <section className="border-t border-ink-200 bg-white py-16 sm:py-20">
          <div className="container-page">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-2xl font-bold tracking-tight text-ink-900">{copy.portofolioPage.moreStudies}</h2>
              <Link href="/portofolio" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
                {copy.portofolioPage.viewAll}
              </Link>
            </div>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {related.map((item) => (
                <ProjectCard key={item.id} project={item} locale={locale} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBanner locale={locale} />
    </>
  );
}
