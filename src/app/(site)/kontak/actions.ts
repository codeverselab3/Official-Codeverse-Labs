"use server";

import { isSupabaseConfigured } from "@/lib/env";
import { parseLocale } from "@/lib/i18n";
import { sendLeadNotificationEmail } from "@/lib/mailer";
import { createPublicClient } from "@/lib/supabase/public";
import type { FormState } from "@/lib/types";
import { flattenFieldErrors, leadFormSchema } from "@/lib/validation";

function str(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

export async function submitLeadAction(_prevState: FormState, formData: FormData): Promise<FormState> {
  const locale = parseLocale(str(formData, "locale"));
  const isEn = locale === "en";

  // Honeypot anti-bot sederhana (field tersembunyi untuk manusia).
  if (str(formData, "website_url").trim() !== "") {
    return {
      status: "error",
      message: isEn
        ? "Submission could not be processed. Please refresh the page and try again."
        : "Pengajuan tidak dapat diproses. Silakan muat ulang halaman dan coba lagi.",
    };
  }

  const raw = {
    name: str(formData, "name"),
    email: str(formData, "email"),
    phone: str(formData, "phone"),
    company: str(formData, "company"),
    service: str(formData, "service"),
    budget: str(formData, "budget"),
    timeline: str(formData, "timeline"),
    message: str(formData, "message"),
  };

  const parsed = leadFormSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: isEn ? "Please check the highlighted fields below." : "Periksa kembali data yang Anda isi.",
      fieldErrors: flattenFieldErrors(parsed.error),
      values: raw,
    };
  }

  if (!isSupabaseConfigured) {
    return {
      status: "error",
      message: isEn
        ? "Supabase credentials are not configured yet. Please enable the database first so inquiries can be saved."
        : "Konfigurasi Supabase belum diisi di .env.local. Aktifkan database terlebih dahulu agar formulir dapat menyimpan pengajuan.",
      values: raw,
    };
  }

  const supabase = createPublicClient();
  if (!supabase) {
    return {
      status: "error",
      message: isEn ? "Database connection is temporarily unavailable." : "Koneksi ke database tidak tersedia saat ini.",
      values: raw,
    };
  }

  const { error } = await supabase.from("leads").insert({
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    company: parsed.data.company,
    service: parsed.data.service,
    budget: parsed.data.budget,
    timeline: parsed.data.timeline,
    message: parsed.data.message,
  });

  if (error) {
    if (error.message.includes("rate_limited")) {
      return {
        status: "error",
        message: isEn
          ? "You recently submitted multiple inquiries with this email. Please wait 10 minutes before trying again."
          : "Anda baru saja mengirim beberapa permintaan dengan email ini. Mohon tunggu 10 menit sebelum mengirim ulang.",
        values: raw,
      };
    }
    return {
      status: "error",
      message: isEn
        ? "We could not save your inquiry right now. Please try again shortly."
        : "Terjadi kendala saat menyimpan pesan Anda. Silakan coba lagi sebentar lagi.",
      values: raw,
    };
  }

  const mailResult = await sendLeadNotificationEmail(parsed.data);

  return {
    status: "success",
    emailNotified: mailResult.sent,
    values: raw,
    message: mailResult.sent
      ? isEn
        ? "Thank you! Your project inquiry has been saved and forwarded directly to our official studio email."
        : "Terima kasih! Permintaan project Anda sudah tersimpan di sistem dan diteruskan langsung ke email resmi kami."
      : isEn
        ? "Thank you! Your project inquiry has been received and will be reviewed within 1 business day."
        : "Terima kasih! Permintaan project Anda sudah masuk ke sistem kami dan akan ditinjau dalam 1×24 jam hari kerja.",
  };
}
