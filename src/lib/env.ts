import { normalizeWhatsappNumber } from "@/lib/order";

export const env = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabaseKey:
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  contactEmail: (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "").trim(),
  contactWhatsapp: normalizeWhatsappNumber(process.env.NEXT_PUBLIC_CONTACT_WHATSAPP ?? ""),
};

export const isSupabaseConfigured = Boolean(env.supabaseUrl && env.supabaseKey);
