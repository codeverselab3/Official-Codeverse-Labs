import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowLeft, Database } from "lucide-react";
import { LoginForm } from "@/components/admin/login-form";
import { Logo } from "@/components/brand/logo";
import { isSupabaseConfigured } from "@/lib/env";
import { createSessionClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Masuk Admin",
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  if (isSupabaseConfigured) {
    const supabase = await createSessionClient();
    const { data: userData } = await supabase.auth.getUser();
    if (userData.user) {
      const { data: isAdmin } = await supabase.rpc("is_admin");
      if (isAdmin) redirect("/admin");
    }
  }

  const initialBanner =
    error === "forbidden"
      ? "Sesi Anda tidak memiliki akses admin. Daftarkan UUID user ke tabel public.admin_users."
      : null;

  return (
    <main className="flex min-h-dvh flex-col justify-center bg-blueprint px-5 py-12">
      <div className="mx-auto w-full max-w-md">
        <div className="mb-8 flex items-center justify-between">
          <Link href="/" className="rounded-md" aria-label="Kembali ke beranda">
            <Logo />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-600 hover:text-ink-900"
          >
            <ArrowLeft className="size-4" aria-hidden />
            Website
          </Link>
        </div>

        <div className="rounded-2xl border border-ink-200 bg-white p-7 shadow-[0_16px_40px_rgb(10_26_58/0.07)] sm:p-8">
          <p className="eyebrow">Admin Orderan Client</p>
          <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-ink-900">Masuk ke Dashboard Order</h1>
          <p className="mt-1.5 text-sm text-ink-600">
            Pantau dan tindak lanjuti seluruh permintaan project &amp; orderan client yang masuk dari website.
          </p>

          {!isSupabaseConfigured ? (
            <div className="mt-6 space-y-4 rounded-xl border border-ink-200 bg-canvas p-5 text-sm text-ink-700">
              <div className="flex items-center gap-2 font-bold text-ink-900">
                <Database className="size-4 text-brand-600" aria-hidden />
                Supabase Belum Dikonfigurasi
              </div>
              <p className="leading-relaxed">
                Login admin menggunakan <strong>Supabase Auth</strong> + tabel{" "}
                <code className="font-mono text-xs">public.admin_users</code>. Lengkapi langkah berikut untuk
                mengaktifkannya:
              </p>
              <ol className="list-decimal space-y-2 pl-5 text-[13px] leading-relaxed">
                <li>
                  Salin <code className="font-mono text-xs">.env.example</code> menjadi{" "}
                  <code className="font-mono text-xs">.env.local</code> lalu isi{" "}
                  <code className="break-all font-mono text-xs">NEXT_PUBLIC_SUPABASE_URL</code> dan{" "}
                  <code className="break-all font-mono text-xs">NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY</code>.
                </li>
                <li>
                  Jalankan{" "}
                  <code className="break-all font-mono text-xs">supabase/migrations/20261215000000_init.sql</code>{" "}
                  dan <code className="break-all font-mono text-xs">supabase/seed.sql</code> di SQL Editor Supabase.
                </li>
                <li>
                  Buat akun admin di <strong>Authentication → Users</strong>, lalu masukkan UUID user ke{" "}
                  <code className="font-mono text-xs">public.admin_users</code>.
                </li>
              </ol>
            </div>
          ) : (
            <div className="mt-6">
              <LoginForm initialBanner={initialBanner} />
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
