import type { Metadata } from "next";
import { ArrowUpRight, CheckCircle2, Database, Globe, Layers, MessageCircle, Smartphone } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { CtaBanner } from "@/components/sections/cta-banner";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import type { ServiceKey } from "@/config/site";
import { env } from "@/lib/env";
import { getSiteCopy } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { buildWhatsappOrderUrl } from "@/lib/order";

export const metadata: Metadata = {
  title: "Yang Kami Bangun",
  description:
    "Jasa pembuatan website, web app, aplikasi mobile Android & PWA, sistem bisnis custom, dan UI/UX design di Codeverse Labs.",
};

const serviceIcons: Record<ServiceKey, typeof Globe> = {
  web: Globe,
  mobile: Smartphone,
  system: Database,
  uiux: Layers,
};

export default async function LayananPage() {
  const locale = await getServerLocale();
  const copy = getSiteCopy(locale);

  return (
    <>
      <PageHero
        eyebrow={copy.layananPage.eyebrow}
        title={copy.layananPage.title}
        description={copy.layananPage.description}
      >
        <div className="mt-8 flex flex-wrap gap-2">
          {copy.services.map((service) => (
            <a
              key={service.key}
              href={`#${service.key}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-ink-200 bg-white/80 px-4 text-sm font-semibold text-ink-700 backdrop-blur transition-colors hover:border-brand-300 hover:text-brand-700"
            >
              {service.title}
            </a>
          ))}
        </div>
      </PageHero>

      <section className="py-14 sm:py-16">
        <div className="container-page space-y-8">
          {copy.services.map((service, idx) => {
            const Icon = serviceIcons[service.key];
            return (
              <article
                id={service.key}
                key={service.key}
                className="card-lift scroll-mt-24 grid gap-8 rounded-2xl border border-ink-200 bg-white p-7 hover:border-brand-200 sm:p-10 lg:grid-cols-12"
              >
                <div className="min-w-0 lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-[0_10px_24px_-10px_rgb(132_61_121/0.75)]">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="font-mono text-xs text-ink-400">
                      {copy.layananPage.serviceTagPrefix} 0{idx + 1}
                    </span>
                  </div>
                  <h2 className="mt-5 text-2xl font-bold tracking-tight text-ink-900 sm:text-3xl">{service.title}</h2>
                  <p className="mt-3 text-base leading-relaxed text-ink-600">{service.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2.5">
                    <ButtonLink href={`/kontak?layanan=${service.key}`} size="md">
                      {copy.layananPage.orderPrefix} {service.title}
                      <ArrowUpRight className="size-4" aria-hidden />
                    </ButtonLink>
                    {env.contactWhatsapp ? (
                      <a
                        href={buildWhatsappOrderUrl(env.contactWhatsapp, { service: service.key }, locale)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-11 items-center gap-2 rounded-lg border border-ink-200 bg-white px-4 text-sm font-semibold text-ink-900 transition-colors hover:border-ink-300 hover:bg-ink-50"
                      >
                        <MessageCircle className="size-4 text-brand-600" aria-hidden />
                        {copy.layananPage.orderWaShort}
                      </a>
                    ) : null}
                  </div>
                </div>

                <div className="flex min-w-0 flex-col justify-between gap-6 border-t border-ink-100 pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                  <div>
                    <h3 className="font-mono text-xs font-semibold tracking-[0.14em] text-ink-500 uppercase">
                      {copy.layananPage.scopeTitle}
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
                      {copy.layananPage.stackTitle}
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
            eyebrow={copy.layananPage.flowEyebrow}
            title={copy.layananPage.flowTitle}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {copy.processSteps.map((step, idx) => (
              <div key={step.title} className="rounded-2xl border border-ink-200 bg-canvas p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-brand-600">
                    {copy.layananPage.phasePrefix} 0{idx + 1}
                  </span>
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
              eyebrow={copy.layananPage.faqEyebrow}
              title={copy.layananPage.faqTitle}
              description={copy.layananPage.faqDescription}
            />
          </div>
          <div className="min-w-0 lg:col-span-7">
            <FaqAccordion items={copy.faqs} />
          </div>
        </div>
      </section>

      <CtaBanner locale={locale} />
    </>
  );
}
