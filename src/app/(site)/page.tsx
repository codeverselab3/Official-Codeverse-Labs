import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Database, Globe, Layers, Mail, MessageCircle, Smartphone } from "lucide-react";
import { PostCard } from "@/components/blog/post-card";
import { ProjectCard } from "@/components/projects/project-card";
import { CtaBanner } from "@/components/sections/cta-banner";
import { SupabaseNotice } from "@/components/sections/supabase-notice";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { principles, processSteps, services, type ServiceKey } from "@/config/site";
import { env, isSupabaseConfigured } from "@/lib/env";
import { buildEmailOrderUrl, buildWhatsappOrderUrl } from "@/lib/order";
import { getFeaturedProjects, getPosts } from "@/lib/queries";

export const revalidate = 60;

const serviceIcons: Record<ServiceKey, typeof Globe> = {
  web: Globe,
  mobile: Smartphone,
  system: Database,
  uiux: Layers,
};

export default async function HomePage() {
  const [featuredProjects, recentPosts] = await Promise.all([getFeaturedProjects(4), getPosts(3)]);
  const waUrl = buildWhatsappOrderUrl(env.contactWhatsapp);
  const mailUrl = buildEmailOrderUrl(env.contactEmail);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink-200 bg-blueprint py-14 sm:py-20 lg:py-24">
        <div className="container-page">
          <div className="mx-auto max-w-3xl text-center animate-rise">
            <h1 className="text-3xl leading-[1.08] font-extrabold tracking-tight text-ink-900 text-balance sm:text-5xl lg:text-[3.35rem]">
              Perangkat lunak custom yang cepat, aman, dan siap tumbuh bersama bisnis Anda.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-ink-600 text-pretty sm:text-lg">
              Codeverse Labs merancang dan membangun website profesional, aplikasi Android &amp; PWA, serta sistem
              operasional internal dengan arsitektur bersih dan source code sepenuhnya milik Anda.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {waUrl ? (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 text-base font-semibold text-white shadow-[0_1px_0_rgb(255_255_255/0.15)_inset,0_1px_2px_rgb(10_26_58/0.2)] transition-colors hover:bg-brand-700"
                >
                  <MessageCircle className="size-4" aria-hidden />
                  Order via WhatsApp
                </a>
              ) : (
                <ButtonLink href="/kontak" size="lg">
                  Order / Diskusikan project
                  <ArrowUpRight className="size-4" aria-hidden />
                </ButtonLink>
              )}

              {mailUrl ? (
                <a
                  href={mailUrl}
                  className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg border border-ink-200 bg-white px-6 text-base font-semibold text-ink-900 transition-colors hover:border-ink-300 hover:bg-ink-50"
                >
                  <Mail className="size-4 text-brand-600" aria-hidden />
                  Order via Email
                </a>
              ) : (
                <ButtonLink href="/kontak#form-order" variant="secondary" size="lg">
                  Order via Formulir
                </ButtonLink>
              )}

              <ButtonLink href="/portofolio" variant="ghost" size="lg">
                Lihat portofolio
                <ArrowUpRight className="size-4" aria-hidden />
              </ButtonLink>
            </div>
          </div>

          <dl className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-4 rounded-2xl border border-ink-200/90 bg-white/90 p-6 sm:grid-cols-3 sm:gap-6">
            <div>
              <dt className="font-mono text-xs text-ink-500 uppercase">Kepemilikan</dt>
              <dd className="mt-1 text-base font-bold text-ink-900">100% milik klien</dd>
            </div>
            <div className="border-t border-ink-100 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
              <dt className="font-mono text-xs text-ink-500 uppercase">Siklus kerja</dt>
              <dd className="mt-1 text-base font-bold text-ink-900">Sprint 2 mingguan</dd>
            </div>
            <div className="border-t border-ink-100 pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
              <dt className="font-mono text-xs text-ink-500 uppercase">Arsitektur inti</dt>
              <dd className="mt-1 text-base font-bold text-ink-900">Next.js · Supabase</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 01 Layanan */}
      <section className="py-14 sm:py-20">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              index="01"
              eyebrow="Layanan"
              title="Empat kapabilitas inti dari konsep hingga rilis."
              description="Setiap project ditangani dengan cakupan yang terukur—mulai dari company profile hingga sistem operasional dengan transaksi database atomik."
            />
            <Link
              href="/layanan"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              Rincian semua layanan
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {services.map((service, index) => {
              const Icon = serviceIcons[service.key];
              return (
                <article
                  key={service.key}
                  className="flex flex-col justify-between rounded-2xl border border-ink-200 bg-white p-6 transition-[border-color,box-shadow] duration-200 hover:border-ink-300 hover:shadow-[0_10px_30px_rgb(10_26_58/0.05)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                        <Icon className="size-5" aria-hidden />
                      </span>
                      <span className="font-mono text-xs text-ink-400">0{index + 1}</span>
                    </div>

                    <h3 className="mt-5 text-xl font-bold tracking-tight text-ink-900">{service.title}</h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-ink-600">{service.summary}</p>

                    <ul className="mt-5 space-y-2 border-t border-ink-100 pt-5 text-sm text-ink-700">
                      {service.deliverables.map((item) => (
                        <li key={item} className="flex items-center gap-2.5">
                          <CheckCircle2 className="size-4 shrink-0 text-brand-600" aria-hidden />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-ink-100 pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {service.stack.slice(0, 3).map((tech) => (
                        <Badge key={tech} mono>
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <Link
                      href={`/layanan#${service.key}`}
                      className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700"
                    >
                      Detail
                      <ArrowUpRight className="size-4" aria-hidden />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 02 Portofolio */}
      <section className="border-t border-ink-200 bg-white py-14 sm:py-20">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              index="02"
              eyebrow="Portofolio"
              title="Studi kasus yang pernah kami bangun."
              description="Produk web, aplikasi Android, sistem inventaris perusahaan, hingga platform analisis data—dikelola langsung lewat Supabase."
            />
            <Link
              href="/portofolio"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              Semua studi kasus
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>

          <div className="mt-10">
            {!isSupabaseConfigured ? (
              <SupabaseNotice context="Portofolio Pilihan" />
            ) : featuredProjects.length === 0 ? (
              <div className="rounded-2xl border border-ink-200 bg-canvas p-8 text-center">
                <p className="text-base font-semibold text-ink-900">Belum ada studi kasus unggulan yang dipublikasikan.</p>
                <p className="mt-1 text-sm text-ink-600">
                  Tambahkan atau tandai project sebagai unggulan melalui panel admin atau jalankan{" "}
                  <code className="font-mono text-xs">supabase/seed.sql</code>.
                </p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2">
                {featuredProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 03 Proses & Prinsip */}
      <section className="border-t border-ink-200 py-14 sm:py-20">
        <div className="container-page">
          <SectionHeading
            index="03"
            eyebrow="Cara kerja"
            title="Proses terstruktur tanpa kejutan di tengah jalan."
            description="Dari pemetaan masalah hingga serah terima kode, setiap tahap punya luaran yang jelas dan dapat Anda uji langsung."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, idx) => (
              <div key={step.title} className="rounded-2xl border border-ink-200 bg-white p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-brand-600">0{idx + 1}</span>
                  <Badge mono>{step.duration}</Badge>
                </div>
                <h3 className="mt-4 text-lg font-bold text-ink-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-6 rounded-2xl border border-ink-200 bg-white p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-4">
            {principles.map((item) => (
              <div key={item.title} className="space-y-2">
                <h3 className="text-base font-bold text-ink-900">{item.title}</h3>
                <p className="text-sm leading-relaxed text-ink-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 Blog */}
      <section className="border-t border-ink-200 bg-white py-14 sm:py-20">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              index="04"
              eyebrow="Catatan & Artikel"
              title="Tulisan seputar arsitektur, produk, dan perencanaan."
              description="Panduan praktis bagi pemilik bisnis dan tim teknis sebelum memulai proyek perangkat lunak."
            />
            <Link
              href="/blog"
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
            >
              Semua artikel
              <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </div>

          <div className="mt-10">
            {!isSupabaseConfigured ? (
              <SupabaseNotice context="Artikel Blog" />
            ) : recentPosts.length === 0 ? (
              <div className="rounded-2xl border border-ink-200 bg-canvas p-8 text-center">
                <p className="text-base font-semibold text-ink-900">Belum ada artikel yang diterbitkan.</p>
                <p className="mt-1 text-sm text-ink-600">
                  Publikasikan artikel pertama melalui dashboard admin.
                </p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-3">
                {recentPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
