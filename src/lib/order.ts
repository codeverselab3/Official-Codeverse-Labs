import { localizedOptionLabel, type Locale } from "@/lib/i18n";

export type OrderDetails = {
  name?: string;
  company?: string;
  phone?: string;
  service?: string;
  budget?: string;
  timeline?: string;
  message?: string;
};

function buildOrderMessage(details?: OrderDetails, locale: Locale = "id"): string {
  const isEn = locale === "en";
  const fallback = isEn
    ? "Hello Codeverse Labs, I would like to discuss and order a custom website or application. Could you share the process and an initial estimate?"
    : "Halo Codeverse Labs, saya ingin konsultasi dan order pembuatan website/aplikasi. Boleh dibantu info alur dan estimasinya?";

  if (!details) return fallback;

  const lines = [
    isEn
      ? "Hello Codeverse Labs, I would like to order / discuss a project:"
      : "Halo Codeverse Labs, saya ingin order / diskusi project:",
    "",
  ];
  if (details.name?.trim()) lines.push(`${isEn ? "Name" : "Nama"}: ${details.name.trim()}`);
  if (details.company?.trim()) lines.push(`${isEn ? "Company" : "Perusahaan"}: ${details.company.trim()}`);
  if (details.phone?.trim()) lines.push(`${isEn ? "Phone" : "Telepon"}: ${details.phone.trim()}`);
  if (details.service) lines.push(`${isEn ? "Service" : "Layanan"}: ${localizedOptionLabel("service", details.service, locale)}`);
  if (details.budget) {
    lines.push(`${isEn ? "Estimated Budget" : "Perkiraan Anggaran"}: ${localizedOptionLabel("budget", details.budget, locale)}`);
  }
  if (details.timeline) {
    lines.push(`${isEn ? "Target Timeline" : "Target Waktu"}: ${localizedOptionLabel("timeline", details.timeline, locale)}`);
  }

  if (details.message?.trim()) {
    lines.push("", isEn ? "Project details:" : "Kebutuhan project:", details.message.trim());
  } else if (lines.length <= 2) {
    return fallback;
  }

  return lines.join("\n");
}

export function normalizeWhatsappNumber(raw: string): string {
  const digits = raw.replace(/[^\d]/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  return digits;
}

export function buildWhatsappOrderUrl(
  whatsappNumber: string,
  details?: OrderDetails,
  locale: Locale = "id",
): string {
  const normalized = normalizeWhatsappNumber(whatsappNumber);
  if (!normalized) return "";
  return `https://wa.me/${normalized}?text=${encodeURIComponent(buildOrderMessage(details, locale))}`;
}

export function buildEmailOrderUrl(email: string, details?: OrderDetails, locale: Locale = "id"): string {
  const cleanEmail = email.trim();
  if (!cleanEmail) return "";
  const serviceText = details?.service ? ` (${localizedOptionLabel("service", details.service, locale)})` : "";
  const subject =
    locale === "en"
      ? `Project Inquiry / Order — Codeverse Labs${serviceText}`
      : `Order / Konsultasi Project Codeverse Labs${serviceText}`;
  return `mailto:${cleanEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildOrderMessage(details, locale))}`;
}
