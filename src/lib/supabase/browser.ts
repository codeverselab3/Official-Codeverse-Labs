import { createBrowserClient } from "@supabase/ssr";
import { env } from "@/lib/env";

/** Klien browser untuk menyegarkan cookie sesi secara berkala di Admin Dashboard. */
export function createBrowserSupabaseClient() {
  return createBrowserClient(env.supabaseUrl, env.supabaseKey);
}
