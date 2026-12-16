import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { services, site } from "@/config/site";
import { env } from "@/lib/env";
import { cn } from "@/lib/format";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink-950 text-ink-300">
      <div className="container-page grid gap-10 py-14 md:grid-cols-12">
        <div className="min-w-0 md:col-span-4">
          <Logo inverted />
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-ink-400">{site.description}</p>
        </div>

        <FooterColumn title="Layanan" className="md:col-span-3">
          {services.map((service) => (
            <FooterLink key={service.key} href={`/layanan#${service.key}`}>
              {service.title}
            </FooterLink>
          ))}
        </FooterColumn>

        <FooterColumn title="Perusahaan" className="md:col-span-2">
          <FooterLink href="/portofolio">Portofolio</FooterLink>
          <FooterLink href="/tentang">Tentang kami</FooterLink>
          <FooterLink href="/blog">Blog</FooterLink>
          <FooterLink href="/kontak">Kontak</FooterLink>
        </FooterColumn>

        <FooterColumn title="Hubungi" className="md:col-span-3">
          {env.contactEmail ? (
            <a href={`mailto:${env.contactEmail}`} className="flex items-center gap-2.5 break-all hover:text-white">
              <Mail className="size-4 shrink-0 text-ink-500" aria-hidden />
              <span>{env.contactEmail}</span>
            </a>
          ) : null}
          {env.contactWhatsapp ? (
            <a
              href={`https://wa.me/${env.contactWhatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2.5 hover:text-white"
            >
              <MessageCircle className="size-4 shrink-0 text-ink-500" aria-hidden />
              WhatsApp
            </a>
          ) : null}
          <p className="flex items-center gap-2.5">
            <MapPin className="size-4 shrink-0 text-ink-500" aria-hidden />
            {site.location}
          </p>
          <p className="text-ink-400">{site.hours}</p>
          <Link
            href="/kontak"
            className="mt-1 inline-flex w-fit items-center gap-1.5 font-semibold text-brand-300 transition-colors hover:text-white"
          >
            Mulai konsultasi
            <ArrowUpRight className="size-4" aria-hidden />
          </Link>
        </FooterColumn>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-6 text-sm text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Codeverse Labs. Hak cipta dilindungi.</p>
          <p className="font-mono text-xs tracking-wide">Dibangun dengan Next.js & Supabase</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, className, children }: { title: string; className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("min-w-0", className)}>
      <h2 className="font-mono text-xs font-medium tracking-[0.14em] text-ink-500 uppercase">{title}</h2>
      <div className="mt-5 flex flex-col gap-3 text-[15px]">{children}</div>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="w-fit transition-colors hover:text-white">
      {children}
    </Link>
  );
}
