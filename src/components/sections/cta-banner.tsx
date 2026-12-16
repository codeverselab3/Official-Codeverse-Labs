import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { env } from "@/lib/env";
import { DEFAULT_LOCALE, getSiteCopy, type Locale } from "@/lib/i18n";
import { buildEmailOrderUrl, buildWhatsappOrderUrl } from "@/lib/order";

export function CtaBanner({
  locale = DEFAULT_LOCALE,
  eyebrow,
  title,
  description,
}: {
  locale?: Locale;
  eyebrow?: string;
  title?: string;
  description?: string;
}) {
  const copy = getSiteCopy(locale).ctaBanner;
  const waUrl = buildWhatsappOrderUrl(env.contactWhatsapp, undefined, locale);
  const mailUrl = buildEmailOrderUrl(env.contactEmail, undefined, locale);

  return (
    <section className="border-t border-ink-200 bg-ink-950 bg-blueprint-dark py-16 text-white sm:py-20">
      <div className="container-page flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="eyebrow text-brand-300">{eyebrow ?? copy.eyebrow}</p>
          <h2 className="mt-4 text-3xl leading-[1.15] font-bold tracking-tight text-balance sm:text-4xl">
            {title ?? copy.title}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink-300 text-pretty">{description ?? copy.description}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          {waUrl ? (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-6 text-base font-semibold text-ink-900 transition-colors hover:bg-brand-50"
            >
              <MessageCircle className="size-4 text-brand-600" aria-hidden />
              {copy.whatsapp}
            </a>
          ) : (
            <ButtonLink href="/kontak" variant="inverted" size="lg">
              {copy.discuss}
              <ArrowUpRight className="size-4" aria-hidden />
            </ButtonLink>
          )}
          {mailUrl ? (
            <a
              href={mailUrl}
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg border border-white/20 px-6 text-base font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Mail className="size-4" aria-hidden />
              {copy.email}
            </a>
          ) : (
            <ButtonLink
              href="/portofolio"
              variant="ghost"
              size="lg"
              className="border border-white/15 text-white hover:bg-white/10 hover:text-white"
            >
              {copy.portfolio}
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}
