-- =============================================================================
-- Codeverse Labs — konten awal
-- Portofolio diambil dari project yang sudah dibangun (folder "Projek Nizar").
-- Silakan sunting/hapus lewat Admin Dashboard setelah website berjalan.
-- Aman dijalankan ulang: baris dengan slug yang sama dilewati.
-- =============================================================================

insert into public.projects
  (slug, title, client, category, summary, challenge, solution, results, stack, live_url, year, featured, published, sort_order)
values
(
  'sahamzar-terminal',
  'SAHAMZAR Terminal',
  'Produk internal',
  'web',
  'Terminal pasar saham Indonesia bergaya institusional yang memantau 840+ emiten BEI secara live, lengkap dengan screener, heatmap, dan paper trading.',
  'Investor ritel di Indonesia harus berpindah antara aplikasi sekuritas, situs berita, dan spreadsheet untuk menganalisis satu saham. Aturan khas BEI seperti fraksi harga, ARA/ARB asimetris, dan jam sesi jarang tersaji rapi dalam satu tempat.',
  'Kami membangun satu terminal web yang menggabungkan data pasar live, chart TradingView IDX, garis ARA/ARB dan pivot otomatis, screener dengan enam preset strategi, rotasi sektor, berita pasar, serta simulasi trading dalam satuan lot lengkap dengan fee sekuritas.',
  '[{"label":"Emiten BEI tercakup","value":"840+"},{"label":"Preset screener","value":"6"},{"label":"Modal paper trading","value":"Rp100 jt"}]',
  array['TypeScript', 'Netlify Functions', 'TradingView', 'Lightweight Charts'],
  null,
  2026, true, true, 1
),
(
  'icon-invent',
  'ICON Invent',
  'PT PLN Icon Plus (program magang)',
  'system',
  'Sistem inventaris gudang multi-role untuk pencatatan barang, nomor seri/MAC, mutasi, dan peminjaman alat dengan transaksi database yang atomik.',
  'Pencatatan aset jaringan yang tersebar di beberapa rak dan vendor rawan selisih stok, terutama saat banyak petugas mencatat barang masuk, keluar, dan dipinjam secara bersamaan.',
  'Kami merancang REST API serverless dengan transaksi PostgreSQL (row locking dan advisory lock) agar stok tidak pernah bentrok, autentikasi sesi HttpOnly, tiga level akses (admin, petugas gudang, teknisi), pemindai QR/barcode, cetak label, serta audit log.',
  '[{"label":"Tabel relasional","value":"9"},{"label":"Level akses","value":"3"},{"label":"Mutasi stok","value":"Atomik"}]',
  array['TypeScript', 'PostgreSQL', 'Netlify Functions', 'Bootstrap 5', 'Chart.js'],
  null,
  2026, true, true, 2
),
(
  'nizar-risset',
  'NIZAR RISSET',
  'Produk internal',
  'mobile',
  'Aplikasi pelacak latihan gym bergaya private club: PWA offline-first sekaligus APK Android native dengan check-in, statistik, dan kartu member.',
  'Aplikasi kebugaran umumnya penuh iklan, butuh koneksi terus-menerus, dan terasa generik. Targetnya adalah pengalaman eksklusif yang tetap cepat di ponsel kelas menengah, bahkan tanpa internet.',
  'Kami membangun PWA offline-first berbasis IndexedDB dan Service Worker, lalu membungkusnya menjadi APK Android dengan haptic native. Fitur mencakup check-in/out, heatmap 12 minggu, level member, stopwatch, dan ekspor kartu ke PNG/PDF.',
  '[{"label":"Mode offline","value":"100%"},{"label":"Platform","value":"Web + APK"},{"label":"Heatmap latihan","value":"12 minggu"}]',
  array['JavaScript', 'PWA', 'IndexedDB', 'Service Worker', 'Android'],
  'https://nizar-risset-427.netlify.app',
  2026, true, true, 3
),
(
  'smart-exam-ai',
  'Smart Exam AI',
  'Produk internal',
  'ai',
  'Asisten belajar AI untuk Android dengan OCR on-device, Gemini Vision, floating assistant, dan API resmi untuk integrasi aplikasi pihak ketiga.',
  'Membawa AI multimodal ke perangkat Android tanpa melanggar batasan sistem: aplikasi harus tetap patuh pada Kiosk Mode, FLAG_SECURE, dan kebijakan izin yang transparan.',
  'Kami menyusun arsitektur delapan modul independen: OCR Google ML Kit di perangkat, gateway Gemini Vision, overlay yang patuh sistem, kontrak integrasi via Intent, ContentProvider, dan REST OpenAPI 3.1, serta audit izin yang bisa dilihat pengguna.',
  '[{"label":"Modul independen","value":"8"},{"label":"OCR","value":"On-device"},{"label":"Spesifikasi API","value":"OpenAPI 3.1"}]',
  array['Java', 'Android', 'Google ML Kit', 'Gemini', 'Netlify Functions'],
  'https://smart-exam-ai-pro.netlify.app',
  2026, true, true, 4
),
(
  'cryptozar-terminal',
  'CRYPTOZAR Terminal',
  'Produk internal',
  'web',
  'Terminal crypto real-time dengan 15.000+ aset CoinGecko, chart TradingView live, order book WebSocket, heatmap, dan paper trading.',
  'Data crypto tersebar di banyak bursa dengan simbol yang berbeda-beda, sehingga chart sering gagal dimuat untuk token kecil dan pengguna harus membuka banyak tab sekaligus.',
  'Kami membuat resolver simbol otomatis yang memilih pasangan bursa paling likuid, fallback chart untuk token DEX, stream order book dan trade tape 100 ms, dinding empat chart, serta meja paper trading dengan alarm harga.',
  '[{"label":"Aset tercakup","value":"15.000+"},{"label":"Update order book","value":"100 ms"},{"label":"Chart simultan","value":"4"}]',
  array['TypeScript', 'WebSocket', 'TradingView', 'CoinGecko API', 'Netlify'],
  'https://cryptozar-terminal.netlify.app',
  2026, false, true, 5
),
(
  'ai-sports-analyst-pro',
  'AI Sports Analyst Pro',
  'Produk internal',
  'ai',
  'Sistem analisis olahraga multi-cabang dengan model probabilitas terkalibrasi, data nyata, dan evaluasi akurasi yang transparan.',
  'Prediksi olahraga di internet jarang menunjukkan dasar perhitungannya. Tantangannya adalah membangun model yang jujur: menolak memprediksi bila data tidak cukup dan selalu mengukur akurasinya sendiri.',
  'Kami menggabungkan beberapa sumber data resmi dengan model Dixon-Coles untuk sepak bola, net rating untuk basket, dan Markov untuk tenis, lalu mengkalibrasi probabilitas dan melaporkan Brier Score serta Log Loss di dashboard yang diperbarui otomatis.',
  '[{"label":"Cabang olahraga","value":"3"},{"label":"Evaluasi","value":"Brier & Log Loss"},{"label":"Sinkronisasi","value":"Otomatis"}]',
  array['Python', 'SQLite', 'PHP', 'Netlify'],
  null,
  2026, false, true, 6
),
(
  'pulih',
  'PULIH',
  'Produk sosial',
  'mobile',
  'Aplikasi pendamping berhenti judi online berbasis CBT dan urge surfing — tenang, bebas pemicu visual, dan 100% privat di perangkat.',
  'Orang yang ingin berhenti berjudi butuh bantuan pada menit-menit paling rawan, tanpa rasa dihakimi dan tanpa data pribadi yang dikirim ke server mana pun.',
  'Kami merancang PWA dengan mode darurat SOS (aturan tunda 15 menit, pernapasan terpandu, suara penenang offline), simulasi house edge untuk membongkar ilusi menang, perencana bebas utang, dan jurnal pemicu CBT — semuanya tersimpan lokal.',
  '[{"label":"Data pengguna","value":"Lokal"},{"label":"Pendekatan","value":"CBT"},{"label":"Audio penenang","value":"Offline"}]',
  array['JavaScript', 'PWA', 'Web Audio API'],
  null,
  2026, false, true, 7
)
on conflict (slug) do nothing;

insert into public.posts (slug, title, excerpt, content, tags, published, published_at)
values
(
  'website-web-app-atau-aplikasi-mobile',
  'Website, Web App, atau Aplikasi Mobile: Mana yang Sebenarnya Dibutuhkan Bisnis Anda?',
  'Tiga pilihan ini sering tertukar, padahal biaya, waktu pengerjaan, dan cara perawatannya sangat berbeda. Begini cara memilihnya dengan tenang.',
  $md$
Pertanyaan yang paling sering kami terima di awal diskusi adalah: *"Saya butuh aplikasi, tapi yang seperti apa?"* Jawabannya hampir selalu bergantung pada **siapa penggunanya** dan **seberapa sering mereka kembali**.

## 1. Website company profile

Cocok bila tujuan utamanya adalah **dipercaya dan ditemukan**. Calon klien mencari nama bisnis Anda, membaca layanan, melihat portofolio, lalu menghubungi.

- Fokus pada kecepatan, SEO, dan kejelasan pesan.
- Konten (artikel, portofolio) sebaiknya bisa diperbarui sendiri lewat dashboard.
- Biaya awal paling rendah, perawatan ringan.

## 2. Web app

Dibutuhkan ketika pengguna **melakukan pekerjaan** di dalamnya: mengelola stok, menyetujui pengajuan, melihat laporan. Contohnya sistem inventaris, portal pelanggan, atau dashboard internal.

- Bisa diakses dari laptop maupun ponsel tanpa instalasi.
- Satu basis kode, pembaruan langsung dirasakan semua pengguna.
- Perlu perhatian serius pada hak akses, validasi data, dan keamanan.

## 3. Aplikasi mobile (Android/iOS)

Masuk akal bila pengguna **membuka aplikasi setiap hari**, butuh fitur perangkat seperti kamera, notifikasi, GPS, atau harus tetap berjalan saat offline.

- Pengalaman paling dekat dengan pengguna, tetapi biaya rilis dan perawatan lebih tinggi.
- Pertimbangkan dulu PWA: sering kali kebutuhan "aplikasi" sudah terpenuhi oleh web app yang bisa di-*install* ke layar utama.

## Cara cepat memutuskan

| Pertanyaan | Jika "ya", condong ke |
| --- | --- |
| Tujuan utamanya dikenal dan dihubungi? | Website |
| Pengguna mengolah data atau alur kerja? | Web app |
| Pengguna membuka setiap hari dan butuh fitur perangkat? | Aplikasi mobile |

Banyak bisnis memulai dari website yang kuat, lalu menambah web app untuk operasional internal, dan baru membangun aplikasi mobile ketika sudah ada pengguna aktif yang memintanya. Urutan ini menekan risiko sekaligus biaya.

Masih ragu? Ceritakan kebutuhan Anda lewat halaman kontak — kami akan membantu memetakan opsi yang paling masuk akal, termasuk bila jawabannya adalah *belum perlu membangun apa-apa*.
$md$,
  array['strategi', 'perencanaan'],
  true,
  '2026-12-01 09:00:00+07'
),
(
  'kenapa-kami-memakai-nextjs-dan-supabase',
  'Kenapa Kami Memakai Next.js dan Supabase untuk Banyak Project',
  'Bukan soal tren. Kombinasi ini memberi kami kecepatan membangun tanpa mengorbankan keamanan data dan kemudahan serah terima ke klien.',
  $md$
Setiap pilihan teknologi adalah keputusan bisnis. Stack yang kami pakai akan diwarisi oleh tim klien bertahun-tahun ke depan, jadi kami memilih yang **matang, terdokumentasi baik, dan mudah dicari talentanya**.

## Next.js: satu kerangka untuk halaman publik dan aplikasi

- **Server rendering dan halaman statis** dalam satu proyek. Halaman pemasaran dimuat sangat cepat dan ramah SEO, sementara dashboard tetap dinamis.
- **Server Actions** memungkinkan validasi form dilakukan di server tanpa membuat API terpisah untuk setiap tombol.
- Ekosistem React yang sangat besar, sehingga klien tidak terkunci pada satu vendor.

## Supabase: PostgreSQL yang lengkap sejak hari pertama

Supabase pada dasarnya adalah **PostgreSQL** — database relasional yang sudah teruji puluhan tahun — ditambah autentikasi, penyimpanan file, dan API otomatis.

- **Row Level Security (RLS)** membuat aturan akses tinggal di database. Bahkan jika ada celah di sisi aplikasi, data tetap terlindungi oleh kebijakan di level tabel.
- **Auth bawaan** untuk login email, magic link, maupun OAuth.
- **Storage** untuk gambar dan dokumen dengan kebijakan akses yang sama ketatnya.
- Data bisa diekspor kapan saja karena formatnya PostgreSQL standar.

## Contoh nyata: website ini

Website yang sedang Anda baca dibangun dengan kombinasi tersebut:

1. Halaman publik dirender di server dan di-*cache*, sehingga cepat dibuka.
2. Form kontak memvalidasi input di server, lalu menyimpan lead ke Supabase. Pengunjung **hanya boleh menambah** data, tidak bisa membaca data orang lain — aturan ini ditegakkan oleh RLS.
3. Tim kami mengelola portofolio dan artikel lewat dashboard yang hanya bisa diakses akun admin.

## Kapan kami memilih yang lain

Tidak semua project cocok. Untuk aplikasi Android yang sangat bergantung pada fitur perangkat, kami membangun native. Untuk sistem yang wajib berjalan di server internal tanpa internet, kami menyiapkan PostgreSQL *self-hosted*. Prinsipnya sama: teknologi mengikuti kebutuhan, bukan sebaliknya.
$md$,
  array['engineering', 'next.js', 'supabase'],
  true,
  '2026-12-05 09:00:00+07'
),
(
  'checklist-sebelum-menghubungi-software-house',
  '7 Hal yang Perlu Disiapkan Sebelum Menghubungi Software House',
  'Persiapan sederhana ini membuat estimasi lebih akurat, diskusi lebih singkat, dan mencegah biaya membengkak di tengah jalan.',
  $md$
Anda tidak perlu dokumen spesifikasi setebal skripsi untuk memulai. Tetapi beberapa jawaban di bawah ini akan menghemat waktu kedua belah pihak dan membuat penawaran yang Anda terima jauh lebih akurat.

## 1. Masalah yang ingin diselesaikan

Tuliskan dalam satu atau dua kalimat. *"Stok gudang sering selisih karena pencatatan manual"* jauh lebih berguna daripada *"butuh aplikasi inventaris"*.

## 2. Siapa penggunanya

Pelanggan, staf internal, atau keduanya? Berapa kira-kira jumlahnya? Ini menentukan desain, hak akses, dan kebutuhan server.

## 3. Alur kerja saat ini

Bagaimana pekerjaan itu dilakukan sekarang — Excel, WhatsApp, kertas? Foto formulir atau tangkapan layar spreadsheet sangat membantu kami memahami data yang akan dikelola.

## 4. Fitur wajib vs. fitur nanti

Pisahkan yang **harus ada saat rilis pertama** dari yang **boleh menyusul**. Rilis yang lebih kecil berarti lebih cepat dipakai dan lebih cepat mendapat masukan nyata.

## 5. Contoh referensi

Aplikasi atau website yang Anda suka (atau tidak suka) beserta alasannya. Referensi visual mempercepat diskusi desain secara drastis.

## 6. Rentang anggaran dan tenggat

Menyebutkan rentang anggaran bukan berarti Anda akan "dihabiskan". Justru dengan itu kami bisa mengusulkan cakupan yang realistis — misalnya memulai dari versi web sebelum aplikasi mobile.

## 7. Siapa yang akan merawat setelah rilis

Apakah Anda punya tim IT, atau butuh layanan pemeliharaan? Jawaban ini memengaruhi pilihan teknologi, dokumentasi, dan bentuk serah terima.

---

Sudah punya sebagian jawabannya? Itu sudah cukup untuk memulai. Kirimkan lewat form kontak dan kami akan menjadwalkan sesi diskusi untuk melengkapi sisanya bersama.
$md$,
  array['perencanaan', 'tips'],
  true,
  '2026-12-10 09:00:00+07'
)
on conflict (slug) do nothing;
