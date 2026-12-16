import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { LeadManager } from "@/components/admin/lead-manager";
import { ButtonLink } from "@/components/ui/button";
import { getAdminLeads } from "@/lib/admin-queries";
import type { LeadStatus } from "@/lib/types";

export const metadata: Metadata = {
  title: "Orderan Client",
};

function parseStatus(value?: string): "all" | LeadStatus {
  if (value === "new" || value === "contacted" || value === "qualified" || value === "won" || value === "lost") {
    return value;
  }
  return "all";
}

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; id?: string }>;
}) {
  const [{ status, id }, leads] = await Promise.all([searchParams, getAdminLeads()]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow">Admin Orderan Client</p>
          <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-ink-900 sm:text-3xl">
            Penerimaan Order Client
          </h1>
          <p className="mt-1 text-sm text-ink-600">
            Seluruh permintaan website, aplikasi mobile, dan sistem custom dari halaman kontak tersimpan aman di sini.
          </p>
        </div>

        <ButtonLink href="/kontak" variant="secondary" size="sm">
          Lihat Halaman Order
          <ArrowUpRight className="size-4" aria-hidden />
        </ButtonLink>
      </div>

      <LeadManager leads={leads} initialStatus={parseStatus(status)} initialSelectedId={id} />
    </div>
  );
}
