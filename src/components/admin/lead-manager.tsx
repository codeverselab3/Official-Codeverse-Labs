"use client";

import { useRouter } from "next/navigation";
import { useActionState, useMemo, useState, useTransition } from "react";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Clock,
  Inbox,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Sparkles,
} from "lucide-react";
import { deleteLeadAction, updateLeadAction } from "@/app/admin/(dashboard)/leads/actions";
import { ConfirmDeleteButton } from "@/components/admin/confirm-delete-button";
import { Badge } from "@/components/ui/badge";
import { Field, Select, Textarea } from "@/components/ui/field";
import { SubmitButton } from "@/components/ui/submit-button";
import { optionLabel } from "@/config/site";
import { cn, formatDateTime } from "@/lib/format";
import { normalizeWhatsappNumber } from "@/lib/order";
import { initialFormState, type Lead, type LeadStatus } from "@/lib/types";

const statuses: { key: "all" | LeadStatus; label: string }[] = [
  { key: "all", label: "Semua" },
  { key: "new", label: "Baru Masuk" },
  { key: "contacted", label: "Sudah Dihubungi" },
  { key: "qualified", label: "Diskusi / Penawaran" },
  { key: "won", label: "Deal / Dikerjakan" },
  { key: "lost", label: "Batal / Arsip" },
];

const statusTone: Record<LeadStatus, "brand" | "warning" | "success" | "danger" | "neutral"> = {
  new: "brand",
  contacted: "warning",
  qualified: "brand",
  won: "success",
  lost: "neutral",
};

const statusLabel: Record<LeadStatus, string> = {
  new: "Baru Masuk",
  contacted: "Sudah Dihubungi",
  qualified: "Diskusi / Penawaran",
  won: "Deal / Dikerjakan",
  lost: "Batal / Arsip",
};

function buildReplyEmailHref(lead: Lead): string {
  const service = optionLabel("service", lead.service);
  const subject = `Re: Order Project ${service} — Codeverse Labs`;
  const body = `Halo ${lead.name},\n\nTerima kasih sudah menghubungi Codeverse Labs terkait kebutuhan ${service}. Kami sudah meninjau detail yang Anda kirimkan.\n\nApakah Anda bersedia diskusi singkat 20 menit untuk membahas ruang lingkup dan estimasi waktunya?`;
  return `mailto:${lead.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function buildReplyWhatsappHref(lead: Lead): string {
  if (!lead.phone) return "";
  const phone = normalizeWhatsappNumber(lead.phone);
  if (!phone) return "";
  const service = optionLabel("service", lead.service);
  const text = `Halo ${lead.name}, kami dari Codeverse Labs menindaklanjuti permintaan project ${service} Anda di website kami. Kapan waktu yang cocok untuk diskusi singkat?`;
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
}

export function LeadManager({
  leads,
  initialStatus = "all",
  initialSelectedId,
}: {
  leads: Lead[];
  initialStatus?: "all" | LeadStatus;
  initialSelectedId?: string;
}) {
  const router = useRouter();
  const [refreshing, startRefresh] = useTransition();
  const [statusFilter, setStatusFilter] = useState<"all" | LeadStatus>(initialStatus);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(initialSelectedId ?? leads[0]?.id ?? null);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: leads.length, new: 0, contacted: 0, qualified: 0, won: 0, lost: 0 };
    for (const l of leads) map[l.status] = (map[l.status] ?? 0) + 1;
    return map;
  }, [leads]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leads.filter((lead) => {
      if (statusFilter !== "all" && lead.status !== statusFilter) return false;
      if (!q) return true;
      return (
        lead.name.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q) ||
        (lead.company ?? "").toLowerCase().includes(q) ||
        optionLabel("service", lead.service).toLowerCase().includes(q) ||
        lead.message.toLowerCase().includes(q)
      );
    });
  }, [leads, statusFilter, query]);

  const activeLead = filtered.find((l) => l.id === selectedId) ?? filtered[0] ?? null;

  const summaryCards: { label: string; value: number; filter: "all" | LeadStatus; icon: typeof Inbox; hint: string }[] = [
    {
      label: "Order Baru",
      value: counts.new ?? 0,
      filter: "new",
      icon: Inbox,
      hint: "Belum ditindaklanjuti",
    },
    {
      label: "Sudah Dihubungi",
      value: counts.contacted ?? 0,
      filter: "contacted",
      icon: Clock,
      hint: "Menunggu respon client",
    },
    {
      label: "Deal / Dikerjakan",
      value: counts.won ?? 0,
      filter: "won",
      icon: Sparkles,
      hint: "Project disetujui",
    },
    {
      label: "Total Orderan",
      value: counts.all ?? 0,
      filter: "all",
      icon: CheckCircle2,
      hint: "Semua permintaan masuk",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;
          const active = statusFilter === card.filter;
          return (
            <button
              key={card.label}
              type="button"
              onClick={() => setStatusFilter(card.filter)}
              className={cn(
                "group cursor-pointer rounded-2xl border bg-white p-5 text-left transition-colors",
                active ? "border-brand-600 ring-2 ring-brand-600/15" : "border-ink-200 hover:border-ink-300",
              )}
            >
              <div className="flex items-center justify-between text-ink-500">
                <span className="font-mono text-xs font-medium uppercase">{card.label}</span>
                <Icon
                  className={cn(
                    "size-4 transition-colors",
                    active ? "text-brand-600" : "text-ink-400 group-hover:text-brand-600",
                  )}
                  aria-hidden
                />
              </div>
              <p className="mt-3 text-3xl font-extrabold tracking-tight text-ink-900">{card.value}</p>
              <p className="mt-1 text-xs text-ink-500">{card.hint}</p>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {statuses.map((s) => {
            const active = statusFilter === s.key;
            return (
              <button
                key={s.key}
                type="button"
                onClick={() => setStatusFilter(s.key)}
                className={cn(
                  "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border px-3 text-xs font-semibold transition-colors",
                  active
                    ? "border-brand-600 bg-brand-600 text-white"
                    : "border-ink-200 bg-white text-ink-700 hover:border-ink-300",
                )}
              >
                <span>{s.label}</span>
                <span className={cn("font-mono text-[11px]", active ? "text-brand-100" : "text-ink-400")}>
                  {counts[s.key] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-ink-400"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari client, layanan, email…"
              aria-label="Cari orderan client"
              className="h-9 w-full rounded-lg border border-ink-200 bg-white pr-3 pl-9 text-sm text-ink-900 placeholder:text-ink-400 focus:border-brand-600 focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => startRefresh(() => router.refresh())}
            disabled={refreshing}
            title="Muat ulang orderan terbaru"
            aria-label="Muat ulang orderan terbaru"
            className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-ink-200 bg-white text-ink-700 transition-colors hover:border-ink-300 hover:bg-ink-50 disabled:opacity-60"
          >
            <RefreshCw className={cn("size-4", refreshing && "animate-spin")} aria-hidden />
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-ink-200 bg-white p-10 text-center text-sm text-ink-500">
          {leads.length === 0
            ? "Belum ada orderan client yang masuk dari formulir /kontak."
            : "Tidak ada orderan yang cocok dengan filter atau pencarian saat ini."}
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="min-w-0 divide-y divide-ink-100 overflow-hidden rounded-2xl border border-ink-200 bg-white lg:col-span-5">
            {filtered.map((lead) => {
              const selected = activeLead?.id === lead.id;
              return (
                <button
                  key={lead.id}
                  type="button"
                  onClick={() => setSelectedId(lead.id)}
                  className={cn(
                    "block w-full cursor-pointer p-4 text-left transition-colors",
                    selected ? "bg-brand-50/70" : "hover:bg-ink-50",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="truncate font-semibold text-ink-900">{lead.name}</span>
                    <Badge tone={statusTone[lead.status]}>{statusLabel[lead.status]}</Badge>
                  </div>
                  <p className="mt-1 truncate text-xs text-ink-500">
                    {optionLabel("service", lead.service)} {lead.company ? `· ${lead.company}` : `· ${lead.email}`}
                  </p>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-600">{lead.message}</p>
                  <p className="mt-2 font-mono text-[11px] text-ink-400">{formatDateTime(lead.created_at)}</p>
                </button>
              );
            })}
          </div>

          <div className="min-w-0 lg:col-span-7">
            {activeLead ? <LeadDetailPanel key={activeLead.id} lead={activeLead} /> : null}
          </div>
        </div>
      )}
    </div>
  );
}

function LeadDetailPanel({ lead }: { lead: Lead }) {
  const [state, action] = useActionState(updateLeadAction, initialFormState);
  const waHref = buildReplyWhatsappHref(lead);
  const mailHref = buildReplyEmailHref(lead);

  return (
    <div className="rounded-2xl border border-ink-200 bg-white p-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-ink-100 pb-5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-xl font-bold text-ink-900">{lead.name}</h2>
            <Badge tone={statusTone[lead.status]}>{statusLabel[lead.status]}</Badge>
          </div>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-600">
            <a href={`mailto:${lead.email}`} className="inline-flex items-center gap-1.5 text-brand-600 hover:underline">
              <Mail className="size-3.5" aria-hidden />
              {lead.email}
            </a>
            {lead.phone ? (
              <a href={`tel:${lead.phone}`} className="inline-flex items-center gap-1.5 text-ink-700 hover:underline">
                <Phone className="size-3.5" aria-hidden />
                {lead.phone}
              </a>
            ) : null}
            {lead.company ? (
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="size-3.5 text-ink-400" aria-hidden />
                {lead.company}
              </span>
            ) : null}
          </div>
        </div>

        <ConfirmDeleteButton
          label="Hapus"
          onConfirm={async () => {
            await deleteLeadAction(lead.id);
          }}
        />
      </div>

      <div className="mt-4 flex flex-wrap gap-2.5">
        <a
          href={mailHref}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-brand-600 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-brand-700"
        >
          <Mail className="size-3.5" aria-hidden />
          Balas via Email
        </a>
        {waHref ? (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-ink-200 bg-white px-3.5 text-xs font-semibold text-ink-900 transition-colors hover:border-ink-300 hover:bg-ink-50"
          >
            <MessageCircle className="size-3.5 text-brand-600" aria-hidden />
            Chat WhatsApp Client
          </a>
        ) : null}
      </div>

      <dl className="mt-5 grid gap-4 rounded-xl bg-canvas p-4 sm:grid-cols-3">
        <div>
          <dt className="font-mono text-[11px] text-ink-500 uppercase">Layanan</dt>
          <dd className="mt-0.5 text-sm font-semibold text-ink-900">{optionLabel("service", lead.service)}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] text-ink-500 uppercase">Anggaran</dt>
          <dd className="mt-0.5 text-sm font-semibold text-ink-900">{optionLabel("budget", lead.budget)}</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] text-ink-500 uppercase">Target waktu</dt>
          <dd className="mt-0.5 text-sm font-semibold text-ink-900">{optionLabel("timeline", lead.timeline)}</dd>
        </div>
      </dl>

      <div className="mt-5">
        <p className="font-mono text-[11px] font-semibold text-ink-500 uppercase">Ringkasan Kebutuhan Client</p>
        <p className="mt-2 rounded-xl border border-ink-100 bg-ink-50/50 p-4 text-sm leading-relaxed whitespace-pre-line text-ink-800">
          {lead.message}
        </p>
      </div>

      <form action={action} className="mt-6 space-y-4 border-t border-ink-100 pt-5">
        <input type="hidden" name="id" value={lead.id} />

        {state.status === "success" ? (
          <div className="flex items-center gap-2 rounded-lg border border-success-600/20 bg-success-50 px-3.5 py-2.5 text-xs font-semibold text-success-600">
            <CheckCircle2 className="size-4 shrink-0" aria-hidden />
            {state.message}
          </div>
        ) : null}

        {state.status === "error" && state.message ? (
          <div className="flex items-center gap-2 rounded-lg border border-danger-600/25 bg-danger-50 px-3.5 py-2.5 text-xs font-semibold text-danger-600">
            <AlertCircle className="size-4 shrink-0" aria-hidden />
            {state.message}
          </div>
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Status Orderan" htmlFor={`status-${lead.id}`}>
            <Select id={`status-${lead.id}`} name="status" defaultValue={lead.status}>
              <option value="new">Baru Masuk</option>
              <option value="contacted">Sudah Dihubungi</option>
              <option value="qualified">Diskusi / Penawaran</option>
              <option value="won">Deal / Dikerjakan</option>
              <option value="lost">Batal / Arsip</option>
            </Select>
          </Field>
          <div className="flex flex-col justify-end text-xs text-ink-500">
            <span>Masuk: {formatDateTime(lead.created_at)}</span>
            <span>Diperbarui: {formatDateTime(lead.updated_at)}</span>
          </div>
        </div>

        <Field label="Catatan Follow Up" htmlFor={`notes-${lead.id}`}>
          <Textarea
            id={`notes-${lead.id}`}
            name="notes"
            rows={3}
            defaultValue={lead.notes ?? ""}
            placeholder="Catat hasil diskusi, harga disepakati, atau jadwal tindak lanjut…"
          />
        </Field>

        <SubmitButton size="md" pendingLabel="Menyimpan…">
          Simpan Perubahan
        </SubmitButton>
      </form>
    </div>
  );
}
