import Link from "next/link";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { ProjectCover } from "@/components/projects/project-cover";
import { Reveal } from "@/components/sections/reveal";
import { SignatureSculpture } from "@/components/sections/signature-sculpture";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { getHomeCopy } from "@/config/home";
import { env, isSupabaseConfigured } from "@/lib/env";
import { cn } from "@/lib/format";
import { getSiteCopy } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { getProjects } from "@/lib/queries";

/** Menyorot bagian bertanda *miring* pada copy. */
function RichText({ text, accent = "text-brand-800" }: { text: string; accent?: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/g).map((part, index) =>
        part.startsWith("*") && part.endsWith("*") ? (
          <em key={index} className={cn("italic", accent)}>
            {part.slice(1, -1)}
          </em>
        ) : (
          <span key={index}>{part}</span>
        ),
      )}
    </>
  );
}

const capabilities = [
  "Web Applications",
  "Mobile",
  "Business Systems",
  "Platforms",
  "Automation",
  "Infrastructure",
];

export default async function HomePage() {
  const [locale, projects] = await Promise.all([getServerLocale(), getProjects()]);
  const copy = getSiteCopy(locale);
  const home = getHomeCopy(locale);
  const work = projects.slice(0, 4);
  const waUrl = env.contactWhatsapp ? `https://wa.me/${env.contactWhatsapp}` : "";

  return (
    <>
      {/* ---------------------------------------------------------------- */}
      {/* Hero                                                             */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative overflow-hidden border-b border-ink-200">
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-blueprint opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]" />
        <div aria-hidden className="pointer-events-none absolute -top-24 right-0 size-[520px] rounded-full bg-brand-200/25 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute bottom-0 left-1/4 size-[420px] rounded-full bg-accent-200/25 blur-3xl" />

        <div className="container-page relative grid items-center gap-10 pt-12 pb-14 sm:pt-16 lg:grid-cols-12 lg:gap-6 lg:pt-20 lg:pb-24">
          <div className="relative z-10 lg:col-span-7">
            <p className="eyebrow flex items-center gap-3">
              <span aria-hidden className="size-1.5 rounded-full bg-brand-700" />
              {home.hero.label}
            </p>

            <h1 className="mt-8 font-serif text-[clamp(2.9rem,7.2vw,6.2rem)] leading-[0.98] font-light tracking-[-0.04em] text-ink-950">
              <RichText text={home.hero.title} />
            </h1>

            <p className="mt-7 max-w-lg text-base leading-relaxed text-ink-600 sm:text-lg">
              {home.hero.description}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink href="/layanan" size="lg">
                {home.hero.ctaPrimary}
                <ArrowDownRight className="size-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/kontak" variant="secondary" size="lg">
                {home.hero.ctaSecondary}
                <ArrowUpRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <SignatureSculpture className="max-w-[440px] lg:max-w-none" />
          </div>
        </div>

        <div className="relative border-t border-ink-200/80">
          <div className="container-page flex flex-wrap items-center gap-x-6 gap-y-2 py-4 font-mono text-[10px] tracking-[0.16em] text-ink-500 uppercase">
            {capabilities.map((item, index) => (
              <span key={item} className="flex items-center gap-6">
                {index > 0 ? <span aria-hidden className="hidden size-1 rounded-full bg-ink-300 sm:block" /> : null}
                {item}
              </span>
            ))}
            <span className="ml-auto hidden text-ink-400 sm:block">Indonesia</span>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Perspective                                                      */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-b border-ink-200 py-20 sm:py-28">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="eyebrow flex items-center gap-3">
              <span aria-hidden className="h-px w-7 bg-ink-300" />
              {home.perspective.eyebrow}
            </p>
          </div>
          <div className="lg:col-span-9">
            <Reveal>
              <h2 className="max-w-4xl font-serif text-[clamp(2.2rem,5vw,4.4rem)] leading-[1.02] font-light tracking-[-0.03em] text-ink-950">
                <RichText text={home.perspective.title} />
              </h2>
            </Reveal>
            <Reveal delay={120}>
              <div className="mt-12 grid max-w-3xl gap-8 sm:grid-cols-2">
                <p className="text-base leading-relaxed text-ink-600">{home.perspective.description}</p>
                <p className="border-l border-ink-300 pl-5 text-sm leading-relaxed text-ink-500">
                  {home.perspective.note}
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* What We Build                                                    */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-b border-ink-200 py-20 sm:py-28">
        <div className="container-page">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow={home.build.eyebrow}
              title={home.build.title}
              description={home.build.description}
            />
          </div>

          <div className="mt-14 border-t border-ink-200">
            {home.build.items.map((item, index) => (
              <Reveal key={item.number} delay={index * 90}>
                <article className="group grid gap-6 border-b border-ink-200 py-10 transition-colors duration-500 hover:bg-paper/70 md:grid-cols-12 md:items-center md:gap-8 md:px-2">
                  <div className="font-mono text-[11px] tracking-[0.18em] text-ink-400 md:col-span-1">
                    {item.number}
                  </div>

                  <div className="md:col-span-4">
                    <h3 className="font-serif text-3xl leading-tight font-light tracking-[-0.02em] text-ink-950 sm:text-4xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm font-medium text-brand-800">{item.tagline}</p>
                  </div>

                  <div className="md:col-span-4">
                    <p className="max-w-sm text-sm leading-relaxed text-ink-600">{item.description}</p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <Badge key={tag} mono>
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex md:col-span-3 md:justify-end">
                    <BuildMotif variant={index} />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Selected Work                                                    */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-b border-ink-200 bg-paper py-20 sm:py-28">
        <div className="container-page">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow={home.work.eyebrow}
              title={home.work.title}
              description={home.work.description}
            />
            <Link
              href="/portofolio"
              className="group inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-ink-900"
            >
              {home.work.allLink}
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>

          <div className="mt-14">
            {!isSupabaseConfigured ? (
              <EmptyWork title={home.work.emptyTitle} hint={home.work.emptyHint} />
            ) : work.length === 0 ? (
              <EmptyWork title={home.work.emptyTitle} hint={home.work.emptyHint} />
            ) : (
              <div className="border-t border-ink-200">
                {work.map((project, index) => (
                  <Reveal key={project.id} delay={index * 70}>
                    <Link
                      href={`/portofolio/${project.slug}`}
                      className="group grid items-center gap-6 border-b border-ink-200 py-8 transition-colors duration-500 hover:bg-canvas md:grid-cols-12 md:gap-8"
                    >
                      <span className="font-mono text-[11px] tracking-[0.18em] text-ink-400 md:col-span-1">
                        0{index + 1}
                      </span>

                      <div className="md:col-span-3">
                        <div className="aspect-[16/10] overflow-hidden rounded-sm border border-ink-200 bg-ink-100">
                          <ProjectCover
                            coverUrl={project.cover_url}
                            title={project.title}
                            category={project.category}
                            stack={project.stack}
                            className="h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.05]"
                          />
                        </div>
                      </div>

                      <div className="md:col-span-6">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <Badge tone="brand" mono>
                            {copy.categories[project.category]}
                          </Badge>
                          {project.year ? (
                            <span className="font-mono text-[11px] text-ink-400">{project.year}</span>
                          ) : null}
                        </div>
                        <h3 className="mt-3 font-serif text-3xl leading-tight font-light tracking-[-0.02em] text-ink-950 transition-colors duration-300 group-hover:text-brand-800 sm:text-[2.1rem]">
                          {project.title}
                        </h3>
                        <p className="mt-2 line-clamp-2 max-w-xl text-sm leading-relaxed text-ink-600">
                          {project.summary}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-4 md:col-span-2 md:justify-end">
                        <span className="font-mono text-[10px] tracking-[0.16em] text-ink-400 uppercase md:hidden">
                          {home.work.detailLink}
                        </span>
                        <span className="inline-flex size-11 items-center justify-center rounded-full border border-ink-300 text-ink-900 transition-all duration-300 group-hover:border-ink-950 group-hover:bg-ink-950 group-hover:text-canvas">
                          <ArrowUpRight className="size-4" aria-hidden />
                        </span>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* How We Work                                                      */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-b border-ink-200 py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow={home.process.eyebrow}
            title={home.process.title}
            description={home.process.description}
          />

          <div className="mt-14 grid border-t border-ink-200 sm:grid-cols-2 lg:grid-cols-4">
            {home.process.steps.map((step, index) => (
              <Reveal
                key={step.title}
                delay={index * 80}
                className="border-b border-ink-200 last:border-b-0 sm:border-r sm:last:border-r-0 lg:border-b-0"
              >
                <div className="group h-full px-1 py-8 sm:px-5">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[11px] tracking-[0.18em] text-ink-400">0{index + 1}</span>
                    <span aria-hidden className="h-px w-8 bg-ink-200 transition-all duration-500 group-hover:w-12 group-hover:bg-brand-600" />
                  </div>
                  <h3 className="mt-8 font-serif text-2xl font-light tracking-[-0.01em] text-ink-950">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 max-w-[15rem] text-sm leading-relaxed text-ink-600">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Principles                                                       */}
      {/* ---------------------------------------------------------------- */}
      <section className="border-b border-ink-200 py-20 sm:py-28">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow={home.principles.eyebrow} title={home.principles.title} />
          </div>

          <div className="lg:col-span-8">
            {home.principles.items.map((item, index) => (
              <Reveal key={item.title} delay={index * 60}>
                <div className="grid gap-3 border-t border-ink-200 py-7 md:grid-cols-12 md:gap-6">
                  <span className="font-mono text-[11px] tracking-[0.18em] text-ink-400 md:col-span-1">
                    0{index + 1}
                  </span>
                  <h3 className="font-serif text-xl leading-snug font-light text-ink-950 md:col-span-4">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-600 md:col-span-7">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------------------------------------------------------- */}
      {/* Contact                                                          */}
      {/* ---------------------------------------------------------------- */}
      <section className="relative overflow-hidden bg-ink-950 py-20 text-canvas sm:py-28">
        <div aria-hidden className="absolute inset-0 bg-blueprint-dark opacity-50" />
        <div aria-hidden className="absolute -top-40 right-1/4 size-[520px] rounded-full bg-brand-700/25 blur-3xl" />
        <div aria-hidden className="absolute -bottom-52 left-0 size-[420px] rounded-full bg-accent-700/15 blur-3xl" />

        <div className="container-page relative">
          <p className="eyebrow flex items-center gap-3 text-brand-200">
            <span aria-hidden className="h-px w-7 bg-brand-300/50" />
            {home.contact.eyebrow}
          </p>
          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-end">
            <h2 className="font-serif text-[clamp(2.6rem,6vw,5rem)] leading-[0.98] font-light tracking-[-0.035em] lg:col-span-8">
              <RichText text={home.contact.title} accent="text-accent-300" />
            </h2>
            <div className="lg:col-span-4">
              <p className="max-w-md text-sm leading-relaxed text-ink-300 sm:text-base">
                {home.contact.description}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ButtonLink href="/kontak" variant="inverted" size="lg">
                  {home.contact.cta}
                  <ArrowUpRight className="size-4" aria-hidden />
                </ButtonLink>
                {waUrl ? (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold text-canvas transition-colors hover:border-white/40 hover:bg-white/5"
                  >
                    <MessageCircle className="size-4" aria-hidden />
                    WhatsApp
                  </a>
                ) : null}
              </div>
              {env.contactEmail ? (
                <a
                  href={`mailto:${env.contactEmail}`}
                  className="mt-6 inline-flex items-center gap-2 text-sm text-ink-300 transition-colors hover:text-canvas"
                >
                  <Mail className="size-4" aria-hidden />
                  {env.contactEmail}
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function EmptyWork({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="flex flex-col items-start gap-3 border-y border-ink-200 py-16">
      <span className="font-mono text-[11px] tracking-[0.18em] text-ink-400">[ 00 ]</span>
      <p className="font-serif text-3xl font-light tracking-[-0.02em] text-ink-900">{title}</p>
      <p className="max-w-md text-sm leading-relaxed text-ink-500">{hint}</p>
    </div>
  );
}

/** Motif abstrak berbeda untuk tiap area: produk, solusi, riset. */
function BuildMotif({ variant }: { variant: number }) {
  if (variant === 0) {
    return (
      <div aria-hidden className="relative h-28 w-36">
        {[0, 1, 2].map((layer) => (
          <div
            key={layer}
            className="absolute inset-x-4 h-16 rounded-sm border border-ink-300/80 bg-[linear-gradient(140deg,rgb(251_248_242/0.9),rgb(223_195_212/0.45))] shadow-[0_18px_30px_-24px_rgb(31_15_27/0.5)]"
            style={{
              top: `${18 + layer * 14}px`,
              transform: `skewY(-8deg) translateX(${layer * 6}px)`,
              opacity: 1 - layer * 0.18,
            }}
          />
        ))}
        <span className="absolute top-3 right-2 size-2 rounded-full bg-accent-500" />
      </div>
    );
  }

  if (variant === 1) {
    const filled = new Set([0, 1, 4, 5, 7, 8, 11]);
    return (
      <div aria-hidden className="grid h-28 w-36 grid-cols-4 gap-1.5">
        {Array.from({ length: 16 }).map((_, index) => (
          <span
            key={index}
            className={cn(
              "rounded-[2px] border transition-colors",
              filled.has(index)
                ? "border-brand-700/40 bg-brand-700/85"
                : "border-ink-300/70 bg-transparent",
            )}
          />
        ))}
      </div>
    );
  }

  return (
    <div aria-hidden className="relative size-28">
      <span className="absolute inset-0 rounded-full border border-ink-300" />
      <span className="absolute inset-4 rounded-full border border-dashed border-brand-400/70" />
      <span className="absolute inset-9 rounded-full border border-accent-400/80" />
      <span className="absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-800" />
      <span className="absolute top-1 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-accent-500" />
      <span className="absolute right-2 bottom-6 size-1 rounded-full bg-brand-500" />
    </div>
  );
}
