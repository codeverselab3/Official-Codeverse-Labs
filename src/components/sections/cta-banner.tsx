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
    <section className="relative overflow-hidden border-t border-ink-200 bg-ink-950 py-16 text-white sm:py-24">
      <div aria-hidden className="absolute inset-0 bg-blueprint-dark opacity-70" />
      <div
        aria-hidden
        className="animate-pulse-soft absolute -top-36 left-1/3 size-[440px] rounded-full bg-brand-600/30 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -right-24 -bottom-44 size-[420px] rounded-full bg-accent-600/25 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-400/60 to-transparent"
      />

      <div className="container-page relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="eyebrow flex items-center gap-3 text-brand-300">
            <span aria-hidden className="h-px w-6 bg-brand-400/60" />
            {eyebrow ?? copy.eyebrow}
          </p>
          <h2 className="mt-5 font-serif text-[clamp(2rem,4.4vw,3.6rem)] leading-[1.04] font-light tracking-[-0.03em] text-balance">
            {title ?? copy.title}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-300 text-pretty">
            {description ?? copy.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {waUrl ? (
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-6 text-base font-semibold text-ink-900 shadow-[0_18px_40px_-18px_rgb(255_255_255/0.5)] transition-all hover:-translate-y-0.5 hover:bg-brand-50"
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
              className="inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 text-base font-semibold text-white backdrop-blur transition-colors hover:border-white/30 hover:bg-white/10"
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
