import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { PageHero } from "@/components/layout/page-hero";
import { leadOptions } from "@/config/site";
import { env, isSupabaseConfigured } from "@/lib/env";
import { getSiteCopy } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { isServerMailerConfigured } from "@/lib/mailer";
import { buildEmailOrderUrl, buildWhatsappOrderUrl } from "@/lib/order";

export const metadata: Metadata = {
  title: "Contact & Start a Project",
  description:
    "Send a website, mobile app, or custom system request to Codeverse Labs via the form, WhatsApp, or email.",
};

function validService(value?: string): string {
  return leadOptions.service.some((opt) => opt.value === value) ? (value as string) : "web";
}

export default async function KontakPage({
  searchParams,
}: {
  searchParams: Promise<{ layanan?: string }>;
}) {
  const [{ layanan }, locale] = await Promise.all([searchParams, getServerLocale()]);
  const copy = getSiteCopy(locale);
  const service = validService(layanan);
  const waUrl = buildWhatsappOrderUrl(env.contactWhatsapp, { service }, locale);
  const mailUrl = buildEmailOrderUrl(env.contactEmail, { service }, locale);
  const mailerReady = isServerMailerConfigured();

  return (
    <>
      <PageHero
        eyebrow={copy.kontakPage.eyebrow}
        title={copy.kontakPage.title}
        description={copy.kontakPage.description}
      >
        {waUrl || mailUrl ? (
          <div className="mt-7 flex flex-wrap gap-3">
            {waUrl ? (
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 px-5 text-sm font-semibold text-white shadow-[0_10px_24px_-12px_rgb(107_47_98/0.7)] transition-all hover:-translate-y-0.5"
              >
                <MessageCircle className="size-4" aria-hidden />
                {copy.kontakPage.orderWhatsapp}
              </a>
            ) : null}
            {mailUrl ? (
              <a
                href={mailUrl}
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-ink-200 bg-white/85 px-5 text-sm font-semibold text-ink-900 backdrop-blur transition-colors hover:border-ink-300 hover:bg-white"
              >
                <Mail className="size-4 text-brand-600" aria-hidden />
                {copy.kontakPage.orderEmail}
              </a>
            ) : null}
          </div>
        ) : null}
      </PageHero>

      <section className="py-14 sm:py-16">
        <div className="container-page grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <ContactForm
              defaultService={service}
              supabaseReady={isSupabaseConfigured}
              contactEmail={env.contactEmail}
              contactWhatsapp={env.contactWhatsapp}
            />
          </div>

          <aside className="min-w-0 space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-ink-200 bg-white p-6">
              <h2 className="font-mono text-xs font-semibold tracking-[0.14em] text-ink-500 uppercase">
                {copy.kontakPage.nextStepsTitle}
              </h2>
              <ol className="mt-4 space-y-4 text-sm text-ink-700">
                {copy.kontakPage.nextSteps.map((step, idx) => (
                  <li key={step} className="flex gap-3">
                    <span className="font-mono text-xs font-bold text-brand-600">0{idx + 1}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="space-y-4 rounded-2xl border border-ink-200 bg-white p-6 text-sm text-ink-700">
              <h2 className="font-mono text-xs font-semibold tracking-[0.14em] text-ink-500 uppercase">
                {copy.kontakPage.studioInfoTitle}
              </h2>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden />
                <span>{copy.site.hours}</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden />
                <span>{copy.site.locationRemote}</span>
              </div>
              {mailUrl ? (
                <a href={mailUrl} className="flex items-center gap-3 font-medium text-brand-600 hover:text-brand-700">
                  <Mail className="size-4 shrink-0" aria-hidden />
                  <span className="break-all">{env.contactEmail}</span>
                </a>
              ) : null}
              {waUrl ? (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 font-medium text-brand-600 hover:text-brand-700"
                >
                  <MessageCircle className="size-4 shrink-0" aria-hidden />
                  {copy.kontakPage.orderWhatsapp}
                </a>
              ) : null}
              <div className="flex items-start gap-3 border-t border-ink-100 pt-4 text-xs text-ink-500">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-ink-400" aria-hidden />
                <span>
                  {mailerReady ? copy.kontakPage.securityMailerReady : copy.kontakPage.securitySupabaseOnly}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
