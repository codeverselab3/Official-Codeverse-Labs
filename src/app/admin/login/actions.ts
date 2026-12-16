"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { isSupabaseConfigured } from "@/lib/env";
import { createSessionClient } from "@/lib/supabase/server";
import type { FormState } from "@/lib/types";

const loginSchema = z.object({
  email: z.string().trim().email("Masukkan alamat email yang valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

export async function signInAction(_prevState: FormState, formData: FormData): Promise<FormState> {
  if (!isSupabaseConfigured) {
    return {
      status: "error",
      message: "Konfigurasi Supabase di .env.local belum diisi.",
    };
  }

  const raw = {
    email: typeof formData.get("email") === "string" ? String(formData.get("email")) : "",
    password: typeof formData.get("password") === "string" ? String(formData.get("password")) : "",
  };

  const parsed = loginSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Periksa email dan password Anda.",
      fieldErrors: z.flattenError(parsed.error).fieldErrors,
      values: { email: raw.email },
    };
  }

  const supabase = await createSessionClient();
  const { error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error) {
    return {
      status: "error",
      message: "Email atau password salah.",
      values: { email: raw.email },
    };
  }

  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) {
    await supabase.auth.signOut();
    return {
      status: "error",
      message:
        "Akun berhasil diverifikasi, tetapi belum terdaftar sebagai admin di tabel public.admin_users.",
      values: { email: raw.email },
    };
  }

  redirect("/admin");
}

export async function signOutAction(): Promise<void> {
  if (isSupabaseConfigured) {
    const supabase = await createSessionClient();
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}
