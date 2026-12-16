import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/forms/contact-form";
import { leadOptions, site } from "@/config/site";
import { env, isSupabaseConfigured } from "@/lib/env";
import { isServerMailerConfigured } from "@/lib/mailer";
import { buildEmailOrderUrl, buildWhatsappOrderUrl } from "@/lib/order";

export const metadata: Metadata = {
  title: "Kontak & Order Project",
  description:
    "Kirim permintaan pembuatan website, aplikasi mobile, atau sistem custom ke Codeverse Labs lewat formulir, WhatsApp, atau Email.",
};

function validService(value?: string): string {
  return leadOptions.service.some((opt) => opt.value === value) ? (value as string) : "web";
}

export default async function KontakPage({
  searchParams,
}: {
  searchParams: Promise<{ layanan?: string }>;
}) {
  const { layanan } = await searchParams;
  const service = validService(layanan);
  const waUrl = buildWhatsappOrderUrl(env.contactWhatsapp, { service });
  const mailUrl = buildEmailOrderUrl(env.contactEmail, { service });
  const mailerReady = isServerMailerConfigured();

  return (
    <>
      <section className="border-b border-ink-200 bg-blueprint py-12 sm:py-16">
        <div className="container-page max-w-3xl">
          <p className="eyebrow">Kontak &amp; Order</p>
          <h1 className="mt-3 text-3xl leading-[1.12] font-extrabold tracking-tight text-ink-900 text-balance sm:text-4xl lg:text-[2.75rem]">
            Ceritakan project yang ingin Anda bangun.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-600 sm:text-lg">
            Isi formulir di bawah ini, atau langsung order lewat WhatsApp dan Email. Kami akan mempelajari kebutuhan
            Anda dan membalas dengan opsi pendekatan beserta estimasi awal.
          </p>

          {waUrl || mailUrl ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {waUrl ? (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-lg bg-brand-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
                >
                  <MessageCircle className="size-4" aria-hidden />
                  Order via WhatsApp
                </a>
              ) : null}
              {mailUrl ? (
                <a
                  href={mailUrl}
                  className="inline-flex h-11 items-center gap-2 rounded-lg border border-ink-200 bg-white px-5 text-sm font-semibold text-ink-900 transition-colors hover:border-ink-300 hover:bg-ink-50"
                >
                  <Mail className="size-4 text-brand-600" aria-hidden />
                  Order via Email
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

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
                Setelah Anda Mengirim
              </h2>
              <ol className="mt-4 space-y-4 text-sm text-ink-700">
                <li className="flex gap-3">
                  <span className="font-mono text-xs font-bold text-brand-600">01</span>
                  <span>Kami membaca pengajuan Anda dan menyiapkan pertanyaan teknis yang relevan (maks. 1×24 jam kerja).</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs font-bold text-brand-600">02</span>
                  <span>Sesi diskusi singkat 20–30 menit untuk menyamakan alur kerja dan prioritas fitur rilis pertama.</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-mono text-xs font-bold text-brand-600">03</span>
                  <span>Proposal tertulis berisi modul, linimasa, serta rincian biaya yang transparan.</span>
                </li>
              </ol>
            </div>

            <div className="space-y-4 rounded-2xl border border-ink-200 bg-white p-6 text-sm text-ink-700">
              <h2 className="font-mono text-xs font-semibold tracking-[0.14em] text-ink-500 uppercase">
                Informasi Studio
              </h2>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden />
                <span>{site.hours}</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-600" aria-hidden />
                <span>{site.location} (bekerja secara remote &amp; kolaboratif)</span>
              </div>
              {mailUrl ? (
                <a href={mailUrl} className="flex items-center gap-3 font-medium text-brand-600 hover:text-brand-700">
                  <Mail className="size-4 shrink-0" aria-hidden />
                  {env.contactEmail}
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
                  Order via WhatsApp
                </a>
              ) : null}
              <div className="flex items-start gap-3 border-t border-ink-100 pt-4 text-xs text-ink-500">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-ink-400" aria-hidden />
                <span>
                  {mailerReady
                    ? "Permintaan disimpan ke Supabase dan langsung dikirim ke email resmi studio."
                    : "Formulir dilindungi validasi server & Row Level Security Supabase."}
                </span>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
