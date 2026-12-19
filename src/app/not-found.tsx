import { ArrowLeft } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { LocaleProvider } from "@/components/providers/locale-provider";
import { ButtonLink } from "@/components/ui/button";
import { getServerLocale } from "@/lib/i18n-server";

export default async function NotFound() {
  const locale = await getServerLocale();
  return (
    <>
      <main className="relative overflow-hidden bg-mesh">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-blueprint opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 right-0 size-[380px] rounded-full bg-brand-200/45 blur-3xl"
        />
        <div className="container-page relative flex min-h-[60vh] flex-col items-start justify-center py-20">
          <p className="eyebrow flex items-center gap-3">
            <span aria-hidden className="h-px w-6 bg-brand-400" />
            404 · Halaman tidak ditemukan
          </p>
          <h1 className="mt-4 max-w-2xl font-serif text-4xl font-light tracking-[-0.03em] text-ink-950 sm:text-5xl">
            Alamat yang Anda tuju tidak tersedia.
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-600">
            Halaman mungkin telah dipindahkan, belum dipublikasikan, atau tautan yang Anda buka keliru.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/">
              <ArrowLeft className="size-4" aria-hidden />
              Kembali ke beranda
            </ButtonLink>
            <ButtonLink href="/portofolio" variant="secondary">
              Lihat portofolio
            </ButtonLink>
          </div>
        </div>
      </main>
      <LocaleProvider initialLocale={locale}>
        <SiteFooter locale={locale} />
      </LocaleProvider>
    </>
  );
}
