import { z } from "zod";

const slugPattern = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const optionalTrimmed = (max: number) =>
  z
    .string()
    .trim()
    .max(max, `Maksimal ${max} karakter`)
    .transform((v) => (v === "" ? null : v))
    .nullable();

export const leadFormSchema = z.object({
  name: z.string().trim().min(2, "Nama minimal 2 karakter").max(120, "Nama maksimal 120 karakter"),
  email: z
    .string()
    .trim()
    .max(254, "Email maksimal 254 karakter")
    .regex(emailPattern, "Format email tidak valid"),
  phone: z
    .string()
    .trim()
    .transform((v) => (v === "" ? null : v))
    .refine((v) => v === null || (v.length >= 6 && v.length <= 32), {
      message: "Nomor telepon/WhatsApp 6–32 karakter",
    }),
  company: optionalTrimmed(120),
  service: z.enum(["web", "mobile", "system", "uiux", "consulting"], {
    message: "Pilih layanan yang dibutuhkan",
  }),
  budget: z.enum(["lt25", "25-75", "75-150", "gt150", "undecided"], {
    message: "Pilih perkiraan anggaran",
  }),
  timeline: z.enum(["asap", "1-3", "3-6", "flexible"], {
    message: "Pilih target waktu",
  }),
  message: z
    .string()
    .trim()
    .min(20, "Jelaskan kebutuhan Anda minimal 20 karakter")
    .max(4000, "Pesan maksimal 4000 karakter"),
});

export const leadUpdateSchema = z.object({
  id: z.string().uuid("ID lead tidak valid"),
  status: z.enum(["new", "contacted", "qualified", "won", "lost"]),
  notes: optionalTrimmed(4000),
});

export const projectResultSchema = z.object({
  label: z.string().trim().min(1).max(60),
  value: z.string().trim().min(1).max(40),
});

export const projectFormSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2, "Slug minimal 2 karakter")
    .max(80, "Slug maksimal 80 karakter")
    .regex(slugPattern, "Slug hanya boleh huruf kecil, angka, dan tanda hubung (-)"),
  title: z.string().trim().min(2, "Judul minimal 2 karakter").max(120, "Judul maksimal 120 karakter"),
  client: optionalTrimmed(120),
  category: z.enum(["web", "mobile", "system", "ai"], { message: "Kategori tidak valid" }),
  summary: z.string().trim().min(10, "Ringkasan minimal 10 karakter").max(400, "Ringkasan maksimal 400 karakter"),
  challenge: optionalTrimmed(4000),
  solution: optionalTrimmed(4000),
  results: z.array(projectResultSchema).max(6, "Maksimal 6 metrik hasil"),
  stack: z.array(z.string().trim().min(1).max(40)).max(12, "Maksimal 12 teknologi"),
  cover_url: z
    .string()
    .trim()
    .transform((v) => (v === "" ? null : v))
    .refine((v) => v === null || /^(https:\/\/|\/)/.test(v), {
      message: "URL gambar harus diawali https:// atau /",
    }),
  live_url: z
    .string()
    .trim()
    .transform((v) => (v === "" ? null : v))
    .refine((v) => v === null || /^https?:\/\//.test(v), {
      message: "URL live harus diawali http:// atau https://",
    }),
  year: z
    .number()
    .int()
    .min(2000, "Tahun minimal 2000")
    .max(2100, "Tahun maksimal 2100")
    .nullable(),
  featured: z.boolean(),
  published: z.boolean(),
  sort_order: z.number().int().min(0).max(9999),
});

export const postFormSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(2, "Slug minimal 2 karakter")
    .max(100, "Slug maksimal 100 karakter")
    .regex(slugPattern, "Slug hanya boleh huruf kecil, angka, dan tanda hubung (-)"),
  title: z.string().trim().min(4, "Judul minimal 4 karakter").max(160, "Judul maksimal 160 karakter"),
  excerpt: z.string().trim().min(10, "Ringkasan minimal 10 karakter").max(320, "Ringkasan maksimal 320 karakter"),
  content: z.string().trim().min(1, "Konten artikel tidak boleh kosong").max(100000, "Konten maksimal 100.000 karakter"),
  cover_url: z
    .string()
    .trim()
    .transform((v) => (v === "" ? null : v))
    .refine((v) => v === null || /^(https:\/\/|\/)/.test(v), {
      message: "URL gambar harus diawali https:// atau /",
    }),
  tags: z.array(z.string().trim().min(1).max(32)).max(8, "Maksimal 8 tag"),
  author_name: z.string().trim().min(2, "Nama penulis minimal 2 karakter").max(80, "Nama penulis maksimal 80 karakter"),
  published: z.boolean(),
  published_at: z.string().nullable(),
});

export function flattenFieldErrors(error: z.ZodError): Record<string, string[] | undefined> {
  return z.flattenError(error).fieldErrors;
}
