import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { LocaleProvider } from "@/components/providers/locale-provider";
import { getSiteCopy } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const locale = await getServerLocale();
  const copy = getSiteCopy(locale);

  return (
    <LocaleProvider initialLocale={locale}>
      <noscript>
        <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <a
        href="#konten"
        className="fixed top-3 left-3 z-50 -translate-y-24 rounded-lg bg-ink-950 px-4 py-2.5 text-sm font-semibold text-canvas transition-transform duration-200 focus:translate-y-0"
      >
        {copy.skipToContent}
      </a>
      <SiteHeader />
      <main id="konten">{children}</main>
      <SiteFooter locale={locale} />
    </LocaleProvider>
  );
}
