import Link from "next/link";
import { Database } from "lucide-react";

export function SupabaseNotice({ context }: { context: string }) {
  return (
    <div className="rounded-2xl border border-dashed border-ink-300 bg-white p-6 sm:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
        <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
          <Database className="size-5" aria-hidden />
        </div>
        <div className="space-y-2">
          <h3 className="text-base font-bold text-ink-900">Database Supabase belum terhubung</h3>
          <p className="max-w-2xl text-sm leading-relaxed text-ink-600">
            Bagian <span className="font-medium text-ink-900">{context}</span> mengambil data langsung dari Supabase.
            Isi <code className="rounded bg-ink-100 px-1.5 py-0.5 font-mono text-xs text-ink-900">.env.local</code>{" "}
            dengan kredensial project Anda lalu jalankan{" "}
            <code className="rounded bg-ink-100 px-1.5 py-0.5 font-mono text-xs text-ink-900">
              supabase/migrations/20261215000000_init.sql
            </code>{" "}
            dan{" "}
            <code className="rounded bg-ink-100 px-1.5 py-0.5 font-mono text-xs text-ink-900">
              supabase/seed.sql
            </code>{" "}
            untuk mengaktifkannya.
          </p>
          <div className="pt-1">
            <Link href="/admin/login" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
              Buka panduan setup di panel Admin →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
