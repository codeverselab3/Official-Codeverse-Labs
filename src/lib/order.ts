import { optionLabel } from "@/config/site";

export type OrderDetails = {
  name?: string;
  company?: string;
  phone?: string;
  service?: string;
  budget?: string;
  timeline?: string;
  message?: string;
};

function buildOrderMessage(details?: OrderDetails): string {
  if (!details) {
    return "Halo Codeverse Labs, saya ingin konsultasi dan order pembuatan website/aplikasi. Boleh dibantu info alur dan estimasinya?";
  }

  const lines = ["Halo Codeverse Labs, saya ingin order / diskusi project:", ""];
  if (details.name?.trim()) lines.push(`Nama: ${details.name.trim()}`);
  if (details.company?.trim()) lines.push(`Perusahaan: ${details.company.trim()}`);
  if (details.phone?.trim()) lines.push(`Telepon: ${details.phone.trim()}`);
  if (details.service) lines.push(`Layanan: ${optionLabel("service", details.service)}`);
  if (details.budget) lines.push(`Perkiraan Anggaran: ${optionLabel("budget", details.budget)}`);
  if (details.timeline) lines.push(`Target Waktu: ${optionLabel("timeline", details.timeline)}`);

  if (details.message?.trim()) {
    lines.push("", "Kebutuhan project:", details.message.trim());
  } else if (lines.length <= 2) {
    return "Halo Codeverse Labs, saya ingin konsultasi dan order pembuatan website/aplikasi. Boleh dibantu info alur dan estimasinya?";
  }

  return lines.join("\n");
}

export function normalizeWhatsappNumber(raw: string): string {
  const digits = raw.replace(/[^\d]/g, "");
  if (!digits) return "";
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  return digits;
}

export function buildWhatsappOrderUrl(whatsappNumber: string, details?: OrderDetails): string {
  const normalized = normalizeWhatsappNumber(whatsappNumber);
  if (!normalized) return "";
  return `https://wa.me/${normalized}?text=${encodeURIComponent(buildOrderMessage(details))}`;
}

export function buildEmailOrderUrl(email: string, details?: OrderDetails): string {
  const cleanEmail = email.trim();
  if (!cleanEmail) return "";
  const serviceText = details?.service ? ` (${optionLabel("service", details.service)})` : "";
  const subject = `Order / Konsultasi Project Codeverse Labs${serviceText}`;
  return `mailto:${cleanEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildOrderMessage(details))}`;
}
