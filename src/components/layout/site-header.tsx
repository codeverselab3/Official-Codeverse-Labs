"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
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
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;

    const panel = panelRef.current;
    const menuButton = menuButtonRef.current;
    const focusables = () =>
      Array.from(
        panel?.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])') ?? [],
      );

    focusables()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
      menuButton?.focus();
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
        scrolled || open
          ? "border-b border-ink-200/80 bg-canvas/90 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="container-page flex h-[72px] items-center justify-between gap-6">
        <Link
          href="/"
          className="shrink-0 rounded-sm"
          aria-label={copy.header.homeAria}
          onClick={() => setOpen(false)}
        >
          <Logo />
        </Link>

        <nav aria-label={copy.header.mainNavAria} className="hidden items-center gap-6 lg:flex xl:gap-8">
          {copy.site.nav.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group relative py-2 text-[13px] font-medium tracking-tight transition-colors duration-300",
                  active ? "text-ink-950" : "text-ink-600 hover:text-ink-950",
                )}
              >
                {item.label}
                <span
                  aria-hidden
                  className={cn(
                    "absolute bottom-0 left-0 h-px bg-ink-950 transition-all duration-300",
                    active ? "w-full" : "w-0 group-hover:w-full",
                  )}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LanguageSwitcher />
          <ButtonLink href="/kontak" size="sm">
            {copy.header.cta}
            <ArrowUpRight className="size-3.5" aria-hidden />
          </ButtonLink>
        </div>

        <div className="flex items-center gap-1.5 lg:hidden">
          <LanguageSwitcher compact />
          <button
            ref={menuButtonRef}
            type="button"
            className="-mr-2 inline-flex size-11 items-center justify-center rounded-full text-ink-900 hover:bg-ink-100"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? copy.header.closeMenu : copy.header.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        ref={panelRef}
        hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label={copy.header.mobileNavAria}
        className="fixed inset-x-0 top-[72px] bottom-0 z-40 overflow-y-auto border-t border-ink-200 bg-canvas lg:hidden"
      >
        <nav aria-label={copy.header.mobileNavAria} className="container-page flex min-h-full flex-col justify-between py-8">
          <div className="flex flex-col">
            {copy.site.nav.map((item, index) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group flex items-baseline justify-between gap-4 border-b border-ink-200/70 py-4",
                    active ? "text-brand-800" : "text-ink-900",
                  )}
                >
                  <span className="font-serif text-[clamp(1.9rem,8vw,2.6rem)] leading-none font-light tracking-[-0.02em]">
                    {item.label}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-ink-400">
                    0{index + 1}
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-10 space-y-4">
            <ButtonLink href="/kontak" size="lg" className="w-full" onClick={() => setOpen(false)}>
              {copy.header.cta}
              <ArrowUpRight className="size-4" aria-hidden />
            </ButtonLink>
            <p className="text-center font-mono text-[10px] tracking-[0.18em] text-ink-400 uppercase">
              Codeverse Labs · Indonesia
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
