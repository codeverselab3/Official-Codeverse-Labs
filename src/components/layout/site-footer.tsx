import Link from "next/link";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { env } from "@/lib/env";
import { DEFAULT_LOCALE, getSiteCopy, type Locale } from "@/lib/i18n";

export function SiteFooter({ locale = DEFAULT_LOCALE }: { locale?: Locale }) {
  const year = new Date().getFullYear();
  const copy = getSiteCopy(locale);

  return (
    <footer className="border-t border-ink-200 bg-canvas">
      <div className="container-page py-14 sm:py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-ink-600">
              {locale === "en"
                ? "Independent technology company building digital products, custom solutions, and research-driven technology."
                : "Perusahaan teknologi independen yang membangun produk digital, solusi custom, dan teknologi berbasis riset."}
            </p>
          </div>

          <nav aria-label={copy.footer.companyTitle} className="md:col-span-3">
            <h2 className="eyebrow">{copy.footer.companyTitle}</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {copy.site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-ink-700 transition-colors hover:text-ink-950">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/blog" className="text-ink-700 transition-colors hover:text-ink-950">
                  {copy.footer.blog}
                </Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="eyebrow">{copy.footer.contactTitle}</h2>
            <ul className="mt-5 space-y-3.5 text-sm text-ink-700">
              {env.contactEmail ? (
                <li>
                  <a
                    href={`mailto:${env.contactEmail}`}
                    className="inline-flex items-center gap-2.5 break-all transition-colors hover:text-ink-950"
                  >
                    <Mail className="size-4 shrink-0 text-ink-400" aria-hidden />
                    {env.contactEmail}
                  </a>
                </li>
              ) : null}
              {env.contactWhatsapp ? (
                <li>
                  <a
                    href={`https://wa.me/${env.contactWhatsapp}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 transition-colors hover:text-ink-950"
                  >
                    <MessageCircle className="size-4 shrink-0 text-ink-400" aria-hidden />
                    WhatsApp
                  </a>
                </li>
              ) : null}
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="size-4 shrink-0 text-ink-400" aria-hidden />
                {copy.site.location}
              </li>
              <li className="pl-[26px] text-ink-500">{copy.site.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-ink-200 pt-6 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {copy.site.name}. {copy.footer.rights}
          </p>
          <p className="font-mono text-[10px] tracking-[0.18em] uppercase">
            {locale === "en" ? "Independent Technology Company" : "Perusahaan Teknologi Independen"}
          </p>
        </div>

        <div aria-hidden className="mt-10 overflow-hidden">
          <p className="font-serif text-[clamp(3rem,11.5vw,9.5rem)] leading-[0.78] font-light tracking-[-0.045em] text-ink-200 select-none">
            Codeverse Labs
          </p>
        </div>
      </div>
    </footer>
  );
}
