import type { Metadata } from "next";
import { ArrowUpRight, CheckCircle2, Database, Globe, Layers, MessageCircle, Smartphone } from "lucide-react";
import { CtaBanner } from "@/components/sections/cta-banner";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { faqs, processSteps, services, type ServiceKey } from "@/config/site";
import { env } from "@/lib/env";
import { buildWhatsappOrderUrl } from "@/lib/order";

export const metadata: Metadata = {
  title: "Layanan",
  description:
    "Jasa pembuatan website, web app, aplikasi mobile Android & PWA, sistem bisnis custom, dan UI/UX design di Codeverse Labs.",
};

const serviceIcons: Record<ServiceKey, typeof Globe> = {
  web: Globe,
  mobile: Smartphone,
  system: Database,
  uiux: Layers,
};

export default function LayananPage() {
  return (
    <>
      <section className="border-b border-ink-200 bg-blueprint py-12 sm:py-16">
        <div className="container-page max-w-3xl">
          <p className="eyebrow">Layanan</p>
          <h1 className="mt-3 text-3xl leading-[1.12] font-extrabold tracking-tight text-ink-900 text-balance sm:text-4xl lg:text-[2.75rem]">
            Solusi perangkat lunak yang disesuaikan dengan alur bisnis Anda.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-600 sm:text-lg">
            Kami tidak memaksakan satu template untuk semua klien. Setiap layanan dirancang agar mudah dirawat,
            aman di level database, dan cepat digunakan tim maupun pelanggan Anda.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="container-page space-y-8">
          {services.map((service, idx) => {
            const Icon = serviceIcons[service.key];
            return (
              <article
                id={service.key}
                key={service.key}
                className="scroll-mt-24 grid gap-8 rounded-2xl border border-ink-200 bg-white p-7 sm:p-10 lg:grid-cols-12"
              >
                <div className="min-w-0 lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="font-mono text-xs text-ink-400">LAYANAN 0{idx + 1}</span>
                  </div>
                  <h2 className="mt-5 text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">{service.title}</h2>
                  <p className="mt-3 text-base leading-relaxed text-ink-600">{service.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    <ButtonLink href={`/kontak?layanan=${service.key}`} size="md">
                      Order {service.title}
                      <ArrowUpRight className="size-4" aria-hidden />
                    </ButtonLink>
                    {env.contactWhatsapp ? (
                      <a
                        href={buildWhatsappOrderUrl(env.contactWhatsapp, { service: service.key })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-2 rounded-lg border border-ink-200 bg-white px-4 text-sm font-semibold text-ink-900 transition-colors hover:border-ink-300 hover:bg-ink-50"
                      >
                        <MessageCircle className="size-4 text-brand-600" aria-hidden />
                        Order via WA
                      </a>
                    ) : null}
                  </div>
                </div>

                <div className="flex min-w-0 flex-col justify-between gap-6 border-t border-ink-100 pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                  <div>
                    <h3 className="font-mono text-xs font-semibold tracking-[0.14em] text-ink-500 uppercase">
                      Cakupan Pekerjaan
                    </h3>
                    <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 rounded-xl border border-ink-100 bg-canvas p-3.5 text-sm font-medium text-ink-800"
                        >
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-mono text-xs font-semibold tracking-[0.14em] text-ink-500 uppercase">
                      Teknologi Utama
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {service.stack.map((tech) => (
                        <Badge key={tech} mono>
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-t border-ink-200 bg-white py-14 sm:py-16">
        <div className="container-page">
          <SectionHeading
            index="01"
            eyebrow="Alur Eksekusi"
            title="Empat fase dari diskusi pertama sampai serah terima."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, idx) => (
              <div key={step.title} className="rounded-2xl border border-ink-200 bg-canvas p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-brand-600">FASE 0{idx + 1}</span>
                  <Badge mono>{step.duration}</Badge>
                </div>
                <h3 className="mt-4 text-lg font-bold text-ink-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink-200 py-14 sm:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <SectionHeading
              index="02"
              eyebrow="Tanya Jawab"
              title="Hal yang paling sering ditanyakan klien."
              description="Masih ada pertanyaan teknis atau komersial yang belum terjawab di sini? Kirim pesan lewat halaman kontak."
            />
          </div>
          <div className="min-w-0 lg:col-span-7">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
