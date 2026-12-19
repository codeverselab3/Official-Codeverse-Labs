# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** pemilik bisnis, organisasi, institusi, dan individu di Indonesia yang sedang menilai partner teknologi untuk membangun produk atau sistem digital.
- **Secondary:** pengunjung yang membaca studi kasus dan artikel blog, calon kolaborator, serta tim Codeverse Labs yang memakai dashboard admin untuk menindaklanjuti orderan.
- Pengguna mengakses dari desktop maupun ponsel; konteks keputusan biasanya membaca, membandingkan, lalu menghubungi.

## Product Purpose

Website resmi Codeverse Labs yang menjelaskan identitas perusahaan sebagai independent technology company, memamerkan produk dan pekerjaan nyata, serta mengubah minat pengunjung menjadi percakapan project. Keberhasilan berarti pengunjung memahami posisi perusahaan dalam beberapa detik dan dapat memulai kontak tanpa hambatan.

## Positioning

Codeverse Labs membangun teknologi miliknya sendiri, mengerjakan solusi teknologi custom untuk pihak lain, dan mengeksplorasi teknologi baru lewat riset dan eksperimen. Posisinya bukan sekadar software house yang menunggu pesanan.

## Operating Context

- Website publik: beranda, layanan ("What We Build"), portofolio ("Our Work"), tentang, blog, dan kontak/order.
- Formulir kontak menyimpan lead ke Supabase, dilindungi validasi server, honeypot, dan rate limit database, lalu mengirim notifikasi email bila dikonfigurasi.
- Dashboard admin: login Supabase Auth, daftar orderan, filter status, pencarian, balasan email/WhatsApp, catatan follow-up, dan hapus dengan konfirmasi.
- Situs publik disajikan dalam bahasa Inggris; panel admin internal tetap berbahasa Indonesia.
- Deployment web (Netlify) dengan Supabase sebagai backend.

## Capabilities and Constraints

- Next.js 16 App Router, TypeScript, Tailwind CSS v4, Supabase (PostgreSQL + RLS + Auth + Storage).
- Konten portofolio dan artikel berasal dari database; tidak boleh mengarang project, client, testimoni, atau pencapaian.
- Tidak ada kredensial rahasia di repository; hanya publishable/anon key Supabase.
- Project yang sudah ada harus tetap berjalan: blog, detail portofolio, formulir kontak, dan admin.

## Brand Commitments

- Nama: **Codeverse Labs**.
- Logo: mark heksagonal "C" putih pada bidang plum gelap.
- Palet identitas: ungu plum dan putih, diturunkan langsung dari logo.
- Karakter: Indonesia, dibuat oleh developer dan technology builders, percaya diri tanpa arogan.
- Bahasa: Inggris untuk situs publik; Indonesia untuk panel admin internal.
- Referensi arah visual yang dipilih pengguna: editorial, premium, minimal, dengan visual 3D abstrak sebagai signature.

## Evidence on Hand

- Source code dan copy website di `src/`.
- 7 studi kasus portofolio dan 3 artikel awal di `supabase/seed.sql` (dapat ditampilkan jika Supabase terhubung).
- Logo resmi di `public/logo.png`.
- Belum ada testimoni, logo client, atau metrik bisnis terverifikasi; jangan membuatnya.

## Product Principles

1. Purpose before technology: mulai dari masalah nyata.
2. Build with intention: setiap keputusan punya alasan.
3. Engineering with care: andal, aman, dan bisa dimiliki jangka panjang.
4. Innovation through experimentation: uji ide lebih awal.
5. Tunjukkan identitas sendiri, bukan template software house.

## Accessibility & Inclusion

- Target WCAG AA, termasuk kontras teks, fokus keyboard yang terlihat, label form, dan struktur heading.
- Responsif untuk ponsel, tablet, laptop, dan desktop lebar.
- Menghormati `prefers-reduced-motion` tanpa menghilangkan umpan balik state.
