"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, FileSpreadsheet, Inbox, LogOut, Menu, X } from "lucide-react";
import { signOutAction } from "@/app/admin/login/actions";
import { Logo } from "@/components/brand/logo";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/format";
import { createBrowserSupabaseClient } from "@/lib/supabase/browser";

export function AdminShell({
  userEmail,
  newLeadCount,
  children,
}: {
  userEmail: string;
  newLeadCount: number;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const supabase = createBrowserSupabaseClient();
    supabase.auth.startAutoRefresh();
    return () => {
      supabase.auth.stopAutoRefresh();
    };
  }, []);

  const navItems = [
    { href: "/admin", label: "Orderan Client", icon: Inbox, badge: newLeadCount > 0 ? newLeadCount : undefined, exact: true },
  ];

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-5">
      <div>
        <div className="flex items-center justify-between gap-2 pb-6">
          <Link href="/admin" className="rounded-md" onClick={() => setDrawerOpen(false)}>
            <Logo />
          </Link>
          <Badge tone="brand" mono>
            ADMIN
          </Badge>
        </div>

        <nav aria-label="Menu Admin" className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-11 items-center justify-between rounded-xl px-3.5 text-sm font-semibold transition-colors",
                  active
                    ? "bg-brand-50 text-brand-700"
                    : "text-ink-600 hover:bg-ink-100 hover:text-ink-900",
                )}
              >
                <span className="flex items-center gap-3">
                  <Icon className="size-4 shrink-0" aria-hidden />
                  {item.label}
                </span>
                {item.badge !== undefined ? (
                  <span className="rounded-full bg-brand-600 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                    {item.badge}
                  </span>
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 border-t border-ink-200 pt-4">
        <Link
          href="/kontak"
          className="flex h-10 items-center justify-between rounded-xl border border-ink-200 bg-white px-3.5 text-sm font-semibold text-ink-800 transition-colors hover:border-ink-300"
        >
          <span className="flex items-center gap-2">
            <FileSpreadsheet className="size-4 text-brand-600" aria-hidden />
            Form Order
          </span>
          <ArrowUpRight className="size-4 text-ink-500" aria-hidden />
        </Link>

        <Link
          href="/"
          className="flex h-10 items-center justify-between rounded-xl border border-ink-200 bg-canvas px-3.5 text-sm font-semibold text-ink-800 transition-colors hover:border-ink-300"
        >
          <span>Lihat Website</span>
          <ArrowUpRight className="size-4 text-ink-500" aria-hidden />
        </Link>

        <div className="rounded-xl bg-ink-50 px-3.5 py-2.5">
          <p className="font-mono text-[11px] tracking-wider text-ink-500 uppercase">Masuk sebagai</p>
          <p className="truncate text-xs font-semibold text-ink-800">{userEmail}</p>
        </div>

        <form action={signOutAction}>
          <button
            type="submit"
            className="flex h-10 w-full cursor-pointer items-center gap-2.5 rounded-xl px-3.5 text-sm font-semibold text-danger-600 transition-colors hover:bg-danger-50"
          >
            <LogOut className="size-4" aria-hidden />
            Keluar
          </button>
        </form>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      {/* Header seluler */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-ink-200 bg-white px-4 lg:hidden">
        <Link href="/admin" className="rounded-md">
          <Logo />
        </Link>
        <button
          type="button"
          aria-expanded={drawerOpen}
          aria-label={drawerOpen ? "Tutup menu admin" : "Buka menu admin"}
          onClick={() => setDrawerOpen((v) => !v)}
          className="inline-flex size-10 items-center justify-center rounded-lg text-ink-900 hover:bg-ink-100"
        >
          {drawerOpen ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
        </button>
      </header>

      {drawerOpen ? (
        <div className="fixed inset-0 top-16 z-30 bg-white lg:hidden">{sidebarContent}</div>
      ) : null}

      {/* Sidebar desktop */}
      <aside className="hidden w-64 shrink-0 border-r border-ink-200 bg-white lg:sticky lg:top-0 lg:block lg:h-dvh">
        {sidebarContent}
      </aside>

      <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">
        <div className="mx-auto max-w-5xl">{children}</div>
      </main>
    </div>
  );
}
