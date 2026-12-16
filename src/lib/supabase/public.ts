import { createClient } from "@supabase/supabase-js";
import { env, isSupabaseConfigured } from "@/lib/env";

/**
 * Klien tanpa sesi untuk membaca konten publik. Tidak menyentuh cookies,
 * sehingga halaman publik tetap bisa dirender statis dan di-cache (ISR).
 */
export function createPublicClient() {
  if (!isSupabaseConfigured) return null;
  return createClient(env.supabaseUrl, env.supabaseKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
}
