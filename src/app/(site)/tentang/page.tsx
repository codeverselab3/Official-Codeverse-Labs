import type { Metadata } from "next";
import { ArrowUpRight, Shield, Terminal, Users } from "lucide-react";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { getSiteCopy } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Mengenal cara kerja, prinsip engineering, dan standar kualitas Codeverse Labs dalam membangun website, aplikasi mobile, dan sistem custom.",
};

const stackGroups = [
  {
    name: "Web & Frontend",
    items: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS"],
  },
  {
    name: "Backend & Database",
    items: ["Supabase", "PostgreSQL + RLS", "Node.js", "REST & Server Actions"],
  },
  {
    name: "Mobile & Offline",
    items: ["Android SDK (Java/Kotlin)", "PWA", "IndexedDB", "Google ML Kit"],
  },
];

const pillarIcons = [Terminal, Shield, Users] as const;

export default async function TentangPage() {
  const locale = await getServerLocale();
  const copy = getSiteCopy(locale);

  return (
    <>
      <section className="border-b border-ink-200 bg-blueprint py-12 sm:py-16">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-8">
            <p className="eyebrow">{copy.tentangPage.eyebrow}</p>
            <h1 className="mt-3 text-3xl leading-[1.12] font-extrabold tracking-tight text-ink-900 text-balance sm:text-4xl lg:text-[2.75rem]">
              {copy.tentangPage.title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-600 sm:text-lg">
              {copy.tentangPage.description}
            </p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <ButtonLink href="/kontak" size="lg">
              {copy.tentangPage.scheduleCall}
              <ArrowUpRight className="size-4" aria-hidden />
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="container-page grid gap-6 md:grid-cols-3">
          {copy.tentangPage.pillars.map((pillar, idx) => {
            const Icon = pillarIcons[idx] ?? Terminal;
            return (
              <div key={pillar.title} className="rounded-2xl border border-ink-200 bg-white p-7">
                <Icon className="size-6 text-brand-600" aria-hidden />
                <h2 className="mt-4 text-lg font-bold text-ink-900">{pillar.title}</h2>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-600">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-ink-200 bg-white py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            index="01"
            eyebrow={copy.tentangPage.principlesEyebrow}
            title={copy.tentangPage.principlesTitle}
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {copy.principles.map((item, idx) => (
              <div key={item.title} className="rounded-2xl border border-ink-200 bg-canvas p-7">
                <span className="font-mono text-xs font-semibold text-brand-600">0{idx + 1}</span>
                <h3 className="mt-3 text-xl font-bold text-ink-900">{item.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-ink-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink-200 py-16 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <SectionHeading
              index="02"
              eyebrow={copy.tentangPage.stackEyebrow}
              title={copy.tentangPage.stackTitle}
              description={copy.tentangPage.stackDescription}
            />
          </div>
          <div className="min-w-0 space-y-4 lg:col-span-7">
            {stackGroups.map((group) => (
              <div key={group.name} className="rounded-2xl border border-ink-200 bg-white p-6">
                <h3 className="font-mono text-xs font-semibold tracking-[0.14em] text-ink-500 uppercase">
                  {group.name}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <Badge key={tech} mono>
                      {tech}
                    </Badge>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-ink-200 bg-white py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading index="03" eyebrow={copy.tentangPage.stagesEyebrow} title={copy.tentangPage.stagesTitle} />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {copy.processSteps.map((step, idx) => (
              <div key={step.title} className="rounded-2xl border border-ink-200 bg-canvas p-6">
                <span className="font-mono text-xs font-semibold text-brand-600">0{idx + 1}</span>
                <h3 className="mt-3 text-lg font-bold text-ink-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner locale={locale} />
    </>
  );
}
