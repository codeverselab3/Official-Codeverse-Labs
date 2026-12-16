import { ArrowLeft } from "lucide-react";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="container-page flex min-h-[60vh] flex-col items-start justify-center py-20">
        <p className="eyebrow">404 · Halaman tidak ditemukan</p>
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-ink-900 sm:text-5xl">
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
      </main>
      <SiteFooter />
    </>
  );
}
