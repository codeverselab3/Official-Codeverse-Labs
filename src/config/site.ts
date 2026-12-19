import type { ProjectCategory } from "@/lib/types";

export const site = {
  name: "Codeverse Labs",
  tagline: "Independent technology company",
  description:
    "Codeverse Labs adalah independent technology company yang membangun produk digital, solusi teknologi custom, dan inovasi perangkat lunak untuk masalah nyata.",
  location: "Indonesia",
  hours: "Senin–Jumat, 09.00–17.00 WIB",
  nav: [
    { href: "/", label: "Beranda" },
    { href: "/layanan", label: "Yang Kami Bangun" },
    { href: "/portofolio", label: "Karya Kami" },
    { href: "/tentang", label: "Tentang" },
    { href: "/kontak", label: "Kontak" },
  ],
} as const;

export const categoryLabels: Record<ProjectCategory, string> = {
  web: "Web App",
  mobile: "Mobile",
  system: "Sistem Bisnis",
  ai: "AI & Data",
};

export type ServiceKey = "web" | "mobile" | "system" | "uiux";

export const services: {
  key: ServiceKey;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  stack: string[];
}[] = [
  {
    key: "web",
    title: "Website & Web App",
    summary: "Company profile, portal pelanggan, hingga dashboard operasional.",
    description:
      "Website yang cepat dibuka, mudah ditemukan di Google, dan bisa Anda kelola sendiri. Untuk kebutuhan yang lebih kompleks, kami membangun web app dengan login, hak akses, dan laporan yang terhubung ke database.",
    deliverables: ["Company profile & landing page", "Dashboard admin & CMS", "Portal pelanggan / member", "Integrasi pembayaran & API"],
    stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL"],
  },
  {
    key: "mobile",
    title: "Aplikasi Mobile",
    summary: "Android & iOS yang terasa native, termasuk mode offline.",
    description:
      "Dari PWA yang bisa di-install hingga APK Android native. Kami memperhatikan hal yang menentukan rating: waktu buka aplikasi, ukuran file, perilaku saat sinyal lemah, dan izin yang transparan.",
    deliverables: ["Aplikasi Android (APK/AAB)", "Progressive Web App", "Notifikasi & fitur kamera/GPS", "Rilis ke Play Store"],
    stack: ["Java", "Android SDK", "PWA", "Google ML Kit", "IndexedDB"],
  },
  {
    key: "system",
    title: "Sistem Bisnis Custom",
    summary: "Inventaris, kasir, ERP ringan, dan otomasi alur kerja.",
    description:
      "Menggantikan spreadsheet dan pencatatan manual dengan sistem yang sesuai cara kerja tim Anda. Transaksi data dijaga atomik agar stok dan saldo tidak pernah selisih, lengkap dengan audit log.",
    deliverables: ["Sistem inventaris & gudang", "Kasir / POS & laporan", "Approval & workflow internal", "Integrasi sistem lama"],
    stack: ["PostgreSQL", "TypeScript", "REST API", "Serverless", "Chart.js"],
  },
  {
    key: "uiux",
    title: "UI/UX & Product Design",
    summary: "Riset, wireframe, dan desain antarmuka yang siap dibangun.",
    description:
      "Desain yang lahir dari alur kerja pengguna, bukan template. Kami menyusun design system yang konsisten sehingga produk tetap rapi saat fitur bertambah, dan siap diserahkan ke tim developer mana pun.",
    deliverables: ["Riset & user flow", "Wireframe & prototipe", "Design system", "Audit UX produk berjalan"],
    stack: ["Figma", "Design tokens", "Prototyping", "Usability test"],
  },
];

export const processSteps = [
  {
    title: "Discovery",
    duration: "1–2 minggu",
    description: "Memetakan masalah, pengguna, dan prioritas fitur. Hasilnya: ruang lingkup tertulis, estimasi, dan jadwal yang jelas.",
  },
  {
    title: "Desain",
    duration: "1–3 minggu",
    description: "Wireframe dan desain antarmuka yang bisa Anda klik dan uji sebelum satu baris kode pun ditulis.",
  },
  {
    title: "Development",
    duration: "Sprint 2 mingguan",
    description: "Dibangun bertahap dengan demo rutin. Anda melihat progres nyata, bukan sekadar laporan persentase.",
  },
  {
    title: "Rilis & Pendampingan",
    duration: "Berkelanjutan",
    description: "Deploy, pemantauan, perbaikan, dan serah terima source code beserta dokumentasinya.",
  },
] as const;

export const principles = [
  {
    title: "Kode milik Anda sepenuhnya",
    description: "Source code, akses server, dan database diserahkan penuh. Tidak ada ketergantungan tersembunyi pada kami.",
  },
  {
    title: "Keamanan sejak desain",
    description: "Validasi di server, kebijakan akses di level database, dan rahasia tidak pernah ikut terkirim ke browser atau APK.",
  },
  {
    title: "Diuji sebelum diserahkan",
    description: "Setiap fitur diperiksa alurnya dari ujung ke ujung, termasuk kondisi gagal, data kosong, dan layar ponsel.",
  },
  {
    title: "Komunikasi tanpa jargon",
    description: "Laporan progres dalam bahasa bisnis, dengan satu kontak yang bertanggung jawab dari awal hingga rilis.",
  },
] as const;

export const faqs = [
  {
    q: "Berapa biaya membuat website atau aplikasi?",
    a: "Biaya ditentukan oleh ruang lingkup: jumlah halaman atau fitur, integrasi, dan kebutuhan desain. Setelah sesi discovery singkat, kami mengirimkan penawaran tertulis dengan rincian per modul sehingga Anda bisa memilih apa yang dikerjakan lebih dulu.",
  },
  {
    q: "Berapa lama waktu pengerjaannya?",
    a: "Website company profile umumnya 2–4 minggu. Web app dan aplikasi mobile bervariasi antara 6–16 minggu, tergantung kompleksitas. Jadwal rinci disepakati di awal dan dipantau tiap sprint.",
  },
  {
    q: "Apakah saya mendapatkan source code-nya?",
    a: "Ya. Source code, akun hosting, dan database atas nama Anda. Kami juga menyertakan dokumentasi teknis agar project bisa dilanjutkan tim mana pun.",
  },
  {
    q: "Bagaimana setelah aplikasi rilis?",
    a: "Kami menyediakan masa pendampingan untuk perbaikan pasca-rilis, lalu opsi kontrak pemeliharaan bulanan untuk pembaruan keamanan, pemantauan, dan pengembangan fitur baru.",
  },
  {
    q: "Apakah bisa melanjutkan project yang dibuat pihak lain?",
    a: "Bisa. Kami memulai dengan audit kode dan infrastruktur untuk menilai kondisi project, lalu memberi rekomendasi: dilanjutkan, diperbaiki bertahap, atau dibangun ulang sebagian.",
  },
] as const;

export const leadOptions = {
  service: [
    { value: "web", label: "Website / Web App" },
    { value: "mobile", label: "Aplikasi Mobile" },
    { value: "system", label: "Sistem Bisnis Custom" },
    { value: "uiux", label: "UI/UX Design" },
    { value: "consulting", label: "Konsultasi / Audit" },
  ],
  budget: [
    { value: "lt25", label: "< Rp25 juta" },
    { value: "25-75", label: "Rp25–75 juta" },
    { value: "75-150", label: "Rp75–150 juta" },
    { value: "gt150", label: "> Rp150 juta" },
    { value: "undecided", label: "Belum ditentukan" },
  ],
  timeline: [
    { value: "asap", label: "Secepatnya" },
    { value: "1-3", label: "1–3 bulan" },
    { value: "3-6", label: "3–6 bulan" },
    { value: "flexible", label: "Fleksibel" },
  ],
} as const;

export function optionLabel(group: keyof typeof leadOptions, value: string): string {
  return leadOptions[group].find((option) => option.value === value)?.label ?? value;
}
