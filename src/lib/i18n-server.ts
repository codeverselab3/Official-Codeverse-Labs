import "server-only";
import type { Locale } from "@/lib/i18n";

/**
 * Situs publik kini English-only. Cookie bahasa lama sengaja diabaikan agar
 * pengunjung selalu mendapat versi Inggris.
 */
export async function getServerLocale(): Promise<Locale> {
  return "en";
}
