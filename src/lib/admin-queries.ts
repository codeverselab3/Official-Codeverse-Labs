import "server-only";
import { requireAdmin } from "@/lib/auth";
import type { Lead } from "@/lib/types";

export async function getNewLeadCount(): Promise<number> {
  const { supabase } = await requireAdmin();
  const { count } = await supabase
    .from("leads")
    .select("*", { count: "exact", head: true })
    .eq("status", "new");
  return count ?? 0;
}

export async function getAdminLeads(): Promise<Lead[]> {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) console.error(`[admin] getAdminLeads: ${error.message}`);
  return (data as Lead[] | null) ?? [];
}
