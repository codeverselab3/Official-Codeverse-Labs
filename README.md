# Codeverse Labs — Website Resmi & Admin Dashboard

Website resmi **Codeverse Labs** (software house jasa pembuatan website, aplikasi mobile Android/PWA, sistem bisnis custom, dan UI/UX design) yang dibangun dengan **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, dan **Supabase** (PostgreSQL + Row Level Security + Auth + Storage).

---

## Fitur Utama

### Halaman Publik
- **Beranda (`/`)**: Profil studio, ringkasan 4 layanan inti, portofolio unggulan dari Supabase, proses kerja 4 fase, dan artikel terbaru.
- **Layanan (`/layanan`)**: Rincian cakupan pekerjaan & teknologi untuk Website/Web App, Aplikasi Mobile, Sistem Bisnis Custom, dan UI/UX Design, ditambah FAQ interaktif.
- **Portofolio & Studi Kasus (`/portofolio` & `/portofolio/[slug]`)**: Filter berdasarkan kategori (`Web App`, `Mobile`, `Sistem Bisnis`, `AI & Data`), metrik hasil, tantangan, solusi, dan stack teknologi.
- **Tentang Kami (`/tentang`)**: Prinsip engineering, standar keamanan, dan teknologi yang digunakan.
- **Blog (`/blog` & `/blog/[slug]`)**: Artikel Markdown (`react-markdown` + `remark-gfm`), filter tag, dan estimasi waktu baca otomatis (generated column di PostgreSQL).
- **Kontak & Order (`/kontak`)**: Formulir permintaan project dengan validasi Zod di server, honeypot anti-spam, proteksi database (`throttle_leads`), pengiriman notifikasi otomatis ke email resmi studio (Resend / SMTP), serta tombol order langsung via **WhatsApp** dan **Email**.
- **SEO & Metadata**: Dynamic `sitemap.xml`, `robots.txt` (memblokir `/admin`), ikon vektor `icon.svg`, dan `opengraph-image` PNG dinamis.

### Admin Orderan Client (`/admin`)
- **Autentikasi Supabase (`/admin/login`)**: Login email & password diverifikasi via `@supabase/ssr` + fungsi SQL `public.is_admin()` dan daftar UUID pada tabel `public.admin_users`.
- **Penerimaan Orderan Client (`/admin`)**: Dashboard tunggal yang difokuskan untuk menerima, memfilter (`Baru Masuk`, `Sudah Dihubungi`, `Diskusi / Penawaran`, `Deal / Dikerjakan`, `Batal / Arsip`), mencari, membalas cepat lewat Email / WhatsApp, memperbarui status & catatan follow up, serta menghapus orderan spam dengan konfirmasi dua langkah.

---

## Cara Setup Supabase (Langkah Demi Langkah)

1. **Buat Project di Supabase**
   - Buka [Supabase Dashboard](https://supabase.com/dashboard) dan buat project baru.
   - Masuk ke **Project Settings → API Keys**, lalu salin **Project URL** dan **Publishable Key** (atau *anon public key* pada project lama).

2. **Isi Environment Variables**
   - Salin `.env.example` menjadi `.env.local` di dalam folder `codeverse_labs/`:
     ```env
     NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
     NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxx
     NEXT_PUBLIC_SITE_URL=http://localhost:3000

     # Opsional — akan tampil di footer & halaman kontak jika diisi
     NEXT_PUBLIC_CONTACT_EMAIL=hello@codeverselabs.id
     NEXT_PUBLIC_CONTACT_WHATSAPP=6281234567890

     # Opsional (server-only) — kirim notifikasi email otomatis saat form /kontak dikirim
     ORDER_NOTIFY_EMAIL=hello@codeverselabs.id
     EMAIL_FROM="Codeverse Labs <onboarding@resend.dev>"
     RESEND_API_KEY=re_xxxx
     # Atau pakai SMTP:
     # SMTP_HOST=smtp.gmail.com
     # SMTP_PORT=465
     # SMTP_USER=anda@gmail.com
     # SMTP_PASS=xxxx
     ```

3. **Jalankan Skema SQL & Seed Data**
   - Buka **SQL Editor** di Supabase Dashboard.
   - Salin dan jalankan seluruh isi [`supabase/migrations/20261215000000_init.sql`](./supabase/migrations/20261215000000_init.sql). File ini membuat tabel `admin_users`, `leads`, `projects`, `posts`, trigger `updated_at`, anti-spam `throttle_leads`, seluruh kebijakan Row Level Security (RLS), serta bucket storage `media`.
   - Selanjutnya jalankan [`supabase/seed.sql`](./supabase/seed.sql) untuk mengisi 7 studi kasus portofolio awal dan 3 artikel blog awal (aman dijalankan ulang karena memakai `on conflict (slug) do nothing`).

4. **Daftarkan Akun Admin**
   - Di Supabase Dashboard, buka **Authentication → Users → Add user → Create new user**, buat akun dengan email & password Anda, lalu salin **User UID**-nya.
   - Kembali ke **SQL Editor**, jalankan:
     ```sql
     insert into public.admin_users (user_id)
     values ('PASTE-UUID-USER-ADMIN-DI-SINI');
     ```

5. **Jalankan Website Secara Lokal**
   - Klik ganda `mulai_aplikasi.bat`, **atau** jalankan dari terminal di folder `codeverse_labs/`:
     ```bash
     npm.cmd install
     npm.cmd run dev
     ```
   - Buka `http://localhost:3000` untuk website publik dan `http://localhost:3000/admin/login` untuk dashboard admin.

---

## Perintah Pengujian & Build

```bash
npm.cmd run typecheck   # Pemeriksaan tipe TypeScript
npm.cmd run lint        # Pemeriksaan ESLint (Next.js core-web-vitals + TypeScript)
npm.cmd run test:unit   # Unit test validasi Zod & utilitas slugify
npm.cmd run test:db     # Verifikasi migrasi SQL, seed, constraint, & RLS via PGlite
npm.cmd run build       # Build produksi Next.js
npm.cmd run check       # Menjalankan semua pemeriksaan di atas secara berurutan
```
