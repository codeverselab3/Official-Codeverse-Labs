import type { Metadata } from "next";
import { ArrowUpRight, Shield, Terminal, Users } from "lucide-react";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { principles, processSteps } from "@/config/site";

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

export default function TentangPage() {
  return (
    <>
      <section className="border-b border-ink-200 bg-blueprint py-12 sm:py-16">
        <div className="container-page grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-8">
            <p className="eyebrow">Tentang Codeverse Labs</p>
            <h1 className="mt-3 text-3xl leading-[1.12] font-extrabold tracking-tight text-ink-900 text-balance sm:text-4xl lg:text-[2.75rem]">
              Studio engineering yang fokus pada ketahanan sistem, bukan sekadar tampilan demo.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-ink-600 sm:text-lg">
              Kami membantu bisnis, instansi, dan pendiri produk mengubah alur kerja manual menjadi perangkat lunak
              yang cepat dipakai, aman datanya, dan mudah diserahkan ke tim internal Anda.
            </p>
          </div>
          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <ButtonLink href="/kontak" size="lg">
              Jadwalkan diskusi
              <ArrowUpRight className="size-4" aria-hidden />
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="container-page grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-ink-200 bg-white p-7">
            <Terminal className="size-6 text-brand-600" aria-hidden />
            <h2 className="mt-4 text-lg font-bold text-ink-900">Arsitektur yang bisa diaudit</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
              Kami memilih teknologi yang matang dan terdokumentasi baik agar tim Anda tidak terikat vendor.
            </p>
          </div>
          <div className="rounded-2xl border border-ink-200 bg-white p-7">
            <Shield className="size-6 text-brand-600" aria-hidden />
            <h2 className="mt-4 text-lg font-bold text-ink-900">Pertahanan di lapisan data</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
              Validasi server, Row Level Security PostgreSQL, dan transaksi atomik diterapkan sejak migrasi pertama.
            </p>
          </div>
          <div className="rounded-2xl border border-ink-200 bg-white p-7">
            <Users className="size-6 text-brand-600" aria-hidden />
            <h2 className="mt-4 text-lg font-bold text-ink-900">Komunikasi langsung &amp; jujur</h2>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-600">
              Anda berbicara langsung dengan orang yang merancang dan menulis kodenya—tanpa lapisan birokrasi.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-ink-200 bg-white py-16 sm:py-20">
        <div className="container-page">
          <SectionHeading
            index="01"
            eyebrow="Prinsip Kerja"
            title="Empat standar yang kami pegang di setiap kontrak."
          />
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {principles.map((item, idx) => (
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
              eyebrow="Pilihan Teknologi"
              title="Stack yang teruji untuk kecepatan dan perawatan jangka panjang."
              description="Kami menghindari teknologi eksperimental untuk sistem inti bisnis Anda, sehingga aplikasi tetap stabil bertahun-tahun ke depan."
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
          <SectionHeading index="03" eyebrow="Tahapan" title="Alur pengerjaan standar." />
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step, idx) => (
              <div key={step.title} className="rounded-2xl border border-ink-200 bg-canvas p-6">
                <span className="font-mono text-xs font-semibold text-brand-600">0{idx + 1}</span>
                <h3 className="mt-3 text-lg font-bold text-ink-900">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner />
    </>
  );
}
