"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { useLocale } from "@/components/providers/locale-provider";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/format";
import { getSiteCopy } from "@/lib/i18n";

export function SiteHeader() {
  const pathname = usePathname();
  const { locale } = useLocale();
  const copy = getSiteCopy(locale);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b bg-canvas/95 transition-[border-color,box-shadow] duration-200",
        scrolled ? "border-ink-200 shadow-[0_1px_12px_rgb(10_26_58/0.05)]" : "border-transparent",
      )}
    >
      <div className="container-page flex h-[68px] items-center justify-between gap-4 sm:gap-6">
        <Link href="/" className="shrink-0 rounded-md" aria-label={copy.header.homeAria} onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <nav aria-label={copy.header.mainNavAria} className="hidden items-center gap-1 md:flex">
          {copy.site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "relative rounded-md px-3.5 py-2 text-[15px] font-medium transition-colors",
                isActive(item.href) ? "text-ink-900" : "text-ink-600 hover:text-ink-900",
              )}
            >
              {item.label}
              {isActive(item.href) ? (
                <span aria-hidden className="absolute inset-x-3.5 -bottom-[13px] h-0.5 rounded-full bg-brand-600" />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <LanguageSwitcher />
          <ButtonLink href="/kontak" size="sm">
            {copy.header.cta}
            <ArrowUpRight className="size-4" aria-hidden />
          </ButtonLink>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher compact />
          <button
            type="button"
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-lg text-ink-900 hover:bg-ink-100"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? copy.header.closeMenu : copy.header.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-6" aria-hidden /> : <Menu className="size-6" aria-hidden />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        hidden={!open}
        className="fixed inset-x-0 top-[68px] bottom-0 z-40 overflow-y-auto border-t border-ink-200 bg-canvas md:hidden"
      >
        <nav aria-label={copy.header.mobileNavAria} className="container-page flex flex-col py-4">
          {[
            { href: "/", label: copy.header.homeLabel },
            ...copy.site.nav,
            { href: "/kontak", label: copy.header.contactLabel },
          ].map((item) => {
            const active = item.href === "/" ? pathname === "/" : isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-14 items-center justify-between border-b border-ink-100 text-xl font-semibold",
                  active ? "text-brand-600" : "text-ink-900",
                )}
              >
                {item.label}
                <ArrowUpRight className="size-5 text-ink-400" aria-hidden />
              </Link>
            );
          })}

          <div className="mt-6 flex items-center justify-between rounded-xl border border-ink-200 bg-white px-4 py-3">
            <span className="text-sm font-semibold text-ink-700">
              {locale === "en" ? "Language" : "Bahasa"}
            </span>
            <LanguageSwitcher />
          </div>

          <ButtonLink href="/kontak" size="lg" className="mt-5 w-full" onClick={() => setOpen(false)}>
            {copy.header.cta}
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
