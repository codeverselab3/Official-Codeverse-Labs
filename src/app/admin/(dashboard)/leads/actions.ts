"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import type { FormState } from "@/lib/types";
import { flattenFieldErrors, leadUpdateSchema } from "@/lib/validation";

export async function updateLeadAction(_prevState: FormState, formData: FormData): Promise<FormState> {
  const { supabase } = await requireAdmin();

  const raw = {
    id: typeof formData.get("id") === "string" ? String(formData.get("id")) : "",
    status: typeof formData.get("status") === "string" ? String(formData.get("status")) : "",
    notes: typeof formData.get("notes") === "string" ? String(formData.get("notes")) : "",
  };

  const parsed = leadUpdateSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Data pembaruan orderan tidak valid.",
      fieldErrors: flattenFieldErrors(parsed.error),
    };
  }

  const { error } = await supabase
    .from("leads")
    .update({ status: parsed.data.status, notes: parsed.data.notes })
    .eq("id", parsed.data.id);

  if (error) {
    return { status: "error", message: `Gagal memperbarui orderan: ${error.message}` };
  }

  revalidatePath("/admin");
  return { status: "success", message: "Status dan catatan orderan berhasil disimpan." };
}

export async function deleteLeadAction(id: string): Promise<void> {
  const { supabase } = await requireAdmin();
  if (!id) return;

  await supabase.from("leads").delete().eq("id", id);
  revalidatePath("/admin");
}
