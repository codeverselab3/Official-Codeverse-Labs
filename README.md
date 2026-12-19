# Codeverse Labs — Website Resmi & Admin Orderan Client

**Codeverse Labs adalah startup software house asal Indonesia** yang bergerak di bidang pembuatan website, aplikasi mobile (Android/PWA), sistem bisnis custom, dan UI/UX design. Kami membantu bisnis, instansi, dan pendiri produk mengubah proses manual menjadi perangkat lunak yang cepat dipakai, aman datanya, dan mudah dirawat.

Repository ini adalah **website resmi Codeverse Labs sekaligus dashboard admin internal** untuk menerima dan menindaklanjuti orderan client.

Dibangun dengan **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, dan **Supabase** (PostgreSQL + Row Level Security + Auth + Storage).

---

## Isi Website

### Halaman Publik
- **Beranda (`/`)**: profil startup, ringkasan 4 layanan inti, portofolio unggulan dari Supabase, proses kerja 4 fase, dan artikel terbaru.
- **Layanan (`/layanan`)**: cakupan pekerjaan & teknologi untuk Website/Web App, Aplikasi Mobile, Sistem Bisnis Custom, dan UI/UX Design, ditambah FAQ interaktif.
- **Portofolio & Studi Kasus (`/portofolio`, `/portofolio/[slug]`)**: filter kategori (`Web App`, `Mobile`, `Sistem Bisnis`, `AI & Data`), metrik hasil, tantangan, solusi, dan stack teknologi.
- **Tentang Kami (`/tentang`)**: prinsip engineering, standar keamanan, dan teknologi yang kami gunakan.
- **Blog (`/blog`, `/blog/[slug]`)**: artikel Markdown (`react-markdown` + `remark-gfm`), filter tag, dan estimasi waktu baca otomatis (generated column di PostgreSQL).
- **Kontak & Order (`/kontak`)**: formulir permintaan project dengan validasi Zod di server, honeypot anti-spam, proteksi database (`throttle_leads`), notifikasi email otomatis ke email resmi (Resend/SMTP), serta tombol order langsung via **WhatsApp** dan **Email**.
- **Dukungan dua bahasa (ID/EN)**: seluruh halaman publik dapat diganti bahasa lewat language switcher (disimpan di cookie `cv_locale`).
- **SEO & Metadata**: `sitemap.xml` dinamis, `robots.txt` (memblokir `/admin`), ikon `icon.png`, dan `opengraph-image` PNG dinamis.

### Admin Orderan Client (`/admin`)
- **Autentikasi Supabase (`/admin/login`)**: login email & password diverifikasi via `@supabase/ssr` + fungsi SQL `public.is_admin()` dan daftar UUID pada tabel `public.admin_users`.
- **Penerimaan Orderan Client (`/admin`)**: dashboard untuk menerima, memfilter (`Baru Masuk`, `Sudah Dihubungi`, `Diskusi / Penawaran`, `Deal / Dikerjakan`, `Batal / Arsip`), mencari, membalas cepat lewat Email/WhatsApp, memperbarui status & catatan follow up, serta menghapus orderan spam dengan konfirmasi dua langkah.

---

## Teknologi

| Bagian | Teknologi |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack), React 19 |
| Bahasa | TypeScript (strict) |
| Styling | Tailwind CSS v4, font Plus Jakarta Sans & JetBrains Mono |
| Database, Auth, Storage | Supabase (PostgreSQL + RLS + Auth + Storage) |
| Validasi | Zod |
| Email notifikasi | Resend API atau SMTP (nodemailer) |
| Konten blog | react-markdown + remark-gfm |
| Deployment | Netlify |

---

## Struktur Project

```text
src/
  app/
    (site)/          # halaman publik: beranda, layanan, portofolio, tentang, blog, kontak
    admin/           # login + dashboard orderan client
    layout.tsx       # metadata global, font, theme
    robots.ts        # aturan crawler
    sitemap.ts       # sitemap dinamis (project & artikel)
  components/        # UI, layout, section, form, admin, dan markdown
  config/site.ts     # konten statis & opsi formulir
  lib/               # i18n, query Supabase, auth, validasi, mailer, utilitas
supabase/
  migrations/        # skema, RLS, hardening keamanan, grant Data API
  seed.sql           # konten portofolio & artikel awal
scripts/             # unit test dan verifikasi skema via PGlite
public/              # aset statis (logo)
```

---

## Cara Setup Supabase

1. **Buat project di [Supabase Dashboard](https://supabase.com/dashboard)**, lalu salin **Project URL** dan **Publishable Key** dari *Project Settings → API Keys*.
2. **Isi environment variables**: salin `.env.example` menjadi `.env.local`.
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxx
   NEXT_PUBLIC_SITE_URL=http://localhost:3000

   # Opsional — tampil di footer & halaman kontak
   NEXT_PUBLIC_CONTACT_EMAIL=hello@codeverselabs.id
   NEXT_PUBLIC_CONTACT_WHATSAPP=6281234567890

   # Opsional (server-only) — notifikasi email saat form /kontak dikirim
   ORDER_NOTIFY_EMAIL=hello@codeverselabs.id
   EMAIL_FROM="Codeverse Labs <onboarding@resend.dev>"
   RESEND_API_KEY=re_xxxx
   # Atau pakai SMTP:
   # SMTP_HOST=smtp.gmail.com
   # SMTP_PORT=465
   # SMTP_USER=anda@gmail.com
   # SMTP_PASS=xxxx
   ```
3. **Jalankan skema SQL & seed** di *SQL Editor* Supabase secara berurutan:
   - `supabase/migrations/20261215000000_init.sql`
   - `supabase/migrations/20261215000001_harden_security.sql`
   - `supabase/migrations/20261215000002_grant_data_api.sql`
   - `supabase/seed.sql` (aman dijalankan ulang, memakai `on conflict (slug) do nothing`)
4. **Daftarkan akun admin**: buat user di *Authentication → Users*, lalu masukkan UUID-nya:
   ```sql
   insert into public.admin_users (user_id)
   values ('PASTE-UUID-USER-ADMIN-DI-SINI');
   ```
5. **Jalankan aplikasi**: klik ganda `mulai_aplikasi.bat`, atau:
   ```bash
   npm install
   npm run dev
   ```
   - Website publik: <http://localhost:3000>
   - Dashboard admin: <http://localhost:3000/admin/login>

---

## Perintah Pengembangan

```bash
npm run dev        # server pengembangan
npm run build      # build produksi
npm run start      # jalankan hasil build
npm run typecheck  # pemeriksaan tipe TypeScript
npm run lint       # ESLint
npm run test:unit  # unit test validasi Zod, i18n, dan utilitas
npm run test:db    # verifikasi migrasi, seed, constraint, trigger, dan RLS via PGlite
npm run check      # semua pemeriksaan di atas secara berurutan
```

---

## Deployment

Project ini disiapkan untuk **Netlify** (`netlify.toml`, publish `.next`). Pastikan seluruh environment variable production diisi di dashboard Netlify, dan skema Supabase sudah dijalankan pada project Supabase production sebelum website di-deploy.

---

## Keamanan

- Tidak ada kredensial rahasia yang disimpan di repository; hanya publishable/anon key Supabase (aman untuk browser karena data dilindungi RLS).
- Row Level Security aktif di semua tabel: pengunjung hanya dapat membaca konten terbit dan mengirim lead baru, sedangkan pengelolaan data dibatasi untuk admin.
- Formulir divalidasi di server (Zod), dilindungi honeypot, dan dibatasi anti-spam di level database.

---

© Codeverse Labs. Hak cipta dilindungi.
