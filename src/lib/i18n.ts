import type { ProjectCategory } from "@/lib/types";
import type { ServiceKey } from "@/config/site";

export type Locale = "id" | "en";

export const DEFAULT_LOCALE: Locale = "id";
export const LOCALE_COOKIE = "cv_locale";

export function parseLocale(value: string | null | undefined): Locale {
  return value === "en" ? "en" : "id";
}

export type LocalizedService = {
  key: ServiceKey;
  title: string;
  summary: string;
  description: string;
  deliverables: string[];
  stack: string[];
};

export type SiteCopy = {
  site: {
    name: string;
    tagline: string;
    description: string;
    location: string;
    locationRemote: string;
    hours: string;
    nav: { href: string; label: string }[];
  };
  skipToContent: string;
  header: {
    homeAria: string;
    mainNavAria: string;
    mobileNavAria: string;
    openMenu: string;
    closeMenu: string;
    homeLabel: string;
    contactLabel: string;
    cta: string;
    languageAria: string;
  };
  footer: {
    servicesTitle: string;
    companyTitle: string;
    contactTitle: string;
    portfolio: string;
    about: string;
    blog: string;
    contact: string;
    startConsultation: string;
    rights: string;
    builtWith: string;
  };
  categories: Record<ProjectCategory, string>;
  leadOptions: {
    service: { value: string; label: string }[];
    budget: { value: string; label: string }[];
    timeline: { value: string; label: string }[];
  };
  services: LocalizedService[];
  processSteps: { title: string; duration: string; description: string }[];
  principles: { title: string; description: string }[];
  faqs: { q: string; a: string }[];
  ctaBanner: {
    eyebrow: string;
    title: string;
    description: string;
    whatsapp: string;
    discuss: string;
    email: string;
    portfolio: string;
  };
  home: {
    heroTitle: string;
    heroSubtitle: string;
    orderWhatsapp: string;
    orderDiscuss: string;
    orderEmail: string;
    orderForm: string;
    viewPortfolio: string;
    commitments: { label: string; value: string }[];
    servicesEyebrow: string;
    servicesTitle: string;
    servicesDescription: string;
    servicesAllLink: string;
    detailLink: string;
    portfolioEyebrow: string;
    portfolioTitle: string;
    portfolioDescription: string;
    portfolioAllLink: string;
    portfolioEmptyTitle: string;
    portfolioEmptyHint: string;
    processEyebrow: string;
    processTitle: string;
    processDescription: string;
    blogEyebrow: string;
    blogTitle: string;
    blogDescription: string;
    blogAllLink: string;
    blogEmptyTitle: string;
    blogEmptyHint: string;
  };
  layananPage: {
    eyebrow: string;
    title: string;
    description: string;
    serviceTagPrefix: string;
    orderPrefix: string;
    orderWaShort: string;
    scopeTitle: string;
    stackTitle: string;
    flowEyebrow: string;
    flowTitle: string;
    phasePrefix: string;
    faqEyebrow: string;
    faqTitle: string;
    faqDescription: string;
  };
  portofolioPage: {
    eyebrow: string;
    title: string;
    description: string;
    filterAria: string;
    allLabel: string;
    emptyCategory: (label: string) => string;
    emptyAll: string;
    emptyCategoryHint: string;
    emptyAllHint: string;
    caseStudyLink: string;
    backToPortfolio: string;
    visitApp: string;
    buildSimilar: string;
    challengeTitle: string;
    solutionTitle: string;
    stackTitle: string;
    moreStudies: string;
    viewAll: string;
  };
  tentangPage: {
    eyebrow: string;
    title: string;
    description: string;
    scheduleCall: string;
    pillars: { title: string; description: string }[];
    principlesEyebrow: string;
    principlesTitle: string;
    stackEyebrow: string;
    stackTitle: string;
    stackDescription: string;
    stagesEyebrow: string;
    stagesTitle: string;
  };
  blogPage: {
    eyebrow: string;
    title: string;
    description: string;
    filterAria: string;
    allLabel: string;
    emptyTag: (tag: string) => string;
    emptyAll: string;
    emptyHint: string;
    readShort: string;
    minReadShort: string;
    minReadLong: string;
    backToBlog: string;
    asideEyebrow: string;
    asideTitle: string;
    asideDescription: string;
    asideCta: string;
  };
  kontakPage: {
    eyebrow: string;
    title: string;
    description: string;
    orderWhatsapp: string;
    orderEmail: string;
    nextStepsTitle: string;
    nextSteps: string[];
    studioInfoTitle: string;
    securityMailerReady: string;
    securitySupabaseOnly: string;
    form: {
      supabaseNoticeBefore: string;
      supabaseNoticeMiddle: string;
      supabaseNoticeAfter: string;
      successTitle: string;
      continueWhatsapp: string;
      sendEmailCopy: string;
      submitAnother: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      phoneLabel: string;
      phonePlaceholder: string;
      phoneHint: string;
      companyLabel: string;
      companyPlaceholder: string;
      companyHint: string;
      serviceLabel: string;
      budgetLabel: string;
      timelineLabel: string;
      messageLabel: string;
      messageHint: string;
      messagePlaceholder: string;
      privacyNote: string;
      submitLabel: string;
      submittingLabel: string;
      directOrderPrompt: string;
    };
  };
  notFound: {
    eyebrow: string;
    title: string;
    description: string;
    backHome: string;
    viewPortfolio: string;
  };
  supabaseNotice: {
    title: string;
    beforeContext: string;
    afterContext: string;
    withCredentials: string;
    andText: string;
    toActivate: string;
    openGuide: string;
  };
};

const copyByLocale: Record<Locale, SiteCopy> = {
  id: {
    site: {
      name: "Codeverse Labs",
      tagline: "Software house untuk website, aplikasi mobile, dan sistem custom",
      description:
        "Codeverse Labs merancang dan membangun website, aplikasi mobile Android/iOS, dan sistem bisnis custom yang cepat, aman, dan siap dikembangkan bertahun-tahun.",
      location: "Indonesia",
      locationRemote: "Indonesia (bekerja secara remote & kolaboratif)",
      hours: "Senin–Jumat, 09.00–17.00 WIB",
      nav: [
        { href: "/", label: "Beranda" },
        { href: "/layanan", label: "Yang Kami Bangun" },
        { href: "/portofolio", label: "Karya Kami" },
        { href: "/tentang", label: "Tentang" },
        { href: "/kontak", label: "Kontak" },
      ],
    },
    skipToContent: "Lewati ke konten",
    header: {
      homeAria: "Codeverse Labs — Beranda",
      mainNavAria: "Navigasi utama",
      mobileNavAria: "Navigasi seluler",
      openMenu: "Buka menu",
      closeMenu: "Tutup menu",
      homeLabel: "Beranda",
      contactLabel: "Kontak",
      cta: "Mulai Project",
      languageAria: "Pilih bahasa tampilan",
    },
    footer: {
      servicesTitle: "Layanan",
      companyTitle: "Perusahaan",
      contactTitle: "Hubungi",
      portfolio: "Portofolio",
      about: "Tentang kami",
      blog: "Blog",
      contact: "Kontak",
      startConsultation: "Mulai konsultasi",
      rights: "Hak cipta dilindungi.",
      builtWith: "Dibangun dengan Next.js & Supabase",
    },
    categories: {
      web: "Web App",
      mobile: "Mobile",
      system: "Sistem Bisnis",
      ai: "AI & Data",
    },
    leadOptions: {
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
    },
    services: [
      {
        key: "web",
        title: "Website & Web App",
        summary: "Company profile, portal pelanggan, hingga dashboard operasional.",
        description:
          "Website yang cepat dibuka, mudah ditemukan di Google, dan bisa Anda kelola sendiri. Untuk kebutuhan yang lebih kompleks, kami membangun web app dengan login, hak akses, dan laporan yang terhubung ke database.",
        deliverables: [
          "Company profile & landing page",
          "Dashboard admin & CMS",
          "Portal pelanggan / member",
          "Integrasi pembayaran & API",
        ],
        stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL"],
      },
      {
        key: "mobile",
        title: "Aplikasi Mobile",
        summary: "Android & iOS yang terasa native, termasuk mode offline.",
        description:
          "Dari PWA yang bisa di-install hingga APK Android native. Kami memperhatikan hal yang menentukan rating: waktu buka aplikasi, ukuran file, perilaku saat sinyal lemah, dan izin yang transparan.",
        deliverables: [
          "Aplikasi Android (APK/AAB)",
          "Progressive Web App",
          "Notifikasi & fitur kamera/GPS",
          "Rilis ke Play Store",
        ],
        stack: ["Java", "Android SDK", "PWA", "Google ML Kit", "IndexedDB"],
      },
      {
        key: "system",
        title: "Sistem Bisnis Custom",
        summary: "Inventaris, kasir, ERP ringan, dan otomasi alur kerja.",
        description:
          "Menggantikan spreadsheet dan pencatatan manual dengan sistem yang sesuai cara kerja tim Anda. Transaksi data dijaga atomik agar stok dan saldo tidak pernah selisih, lengkap dengan audit log.",
        deliverables: [
          "Sistem inventaris & gudang",
          "Kasir / POS & laporan",
          "Approval & workflow internal",
          "Integrasi sistem lama",
        ],
        stack: ["PostgreSQL", "TypeScript", "REST API", "Serverless", "Chart.js"],
      },
      {
        key: "uiux",
        title: "UI/UX & Product Design",
        summary: "Riset, wireframe, dan desain antarmuka yang siap dibangun.",
        description:
          "Desain yang lahir dari alur kerja pengguna, bukan template. Kami menyusun design system yang konsisten sehingga produk tetap rapi saat fitur bertambah, dan siap diserahkan ke tim developer mana pun.",
        deliverables: [
          "Riset & user flow",
          "Wireframe & prototipe",
          "Design system",
          "Audit UX produk berjalan",
        ],
        stack: ["Figma", "Design tokens", "Prototyping", "Usability test"],
      },
    ],
    processSteps: [
      {
        title: "Discovery",
        duration: "1–2 minggu",
        description:
          "Memetakan masalah, pengguna, dan prioritas fitur. Hasilnya: ruang lingkup tertulis, estimasi, dan jadwal yang jelas.",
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
    ],
    principles: [
      {
        title: "Kode milik Anda sepenuhnya",
        description:
          "Source code, akses server, dan database diserahkan penuh. Tidak ada ketergantungan tersembunyi pada kami.",
      },
      {
        title: "Keamanan sejak desain",
        description:
          "Validasi di server, kebijakan akses di level database, dan rahasia tidak pernah ikut terkirim ke browser atau APK.",
      },
      {
        title: "Diuji sebelum diserahkan",
        description:
          "Setiap fitur diperiksa alurnya dari ujung ke ujung, termasuk kondisi gagal, data kosong, dan layar ponsel.",
      },
      {
        title: "Komunikasi tanpa jargon",
        description:
          "Laporan progres dalam bahasa bisnis, dengan satu kontak yang bertanggung jawab dari awal hingga rilis.",
      },
    ],
    faqs: [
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
    ],
    ctaBanner: {
      eyebrow: "Mulai diskusi",
      title: "Punya rencana membangun website, aplikasi mobile, atau sistem internal?",
      description:
        "Ceritakan kebutuhan bisnis Anda lewat formulir, WhatsApp, atau Email. Kami membalas dengan opsi pendekatan dan estimasi realistis.",
      whatsapp: "Order via WhatsApp",
      discuss: "Diskusikan project",
      email: "Order via Email",
      portfolio: "Lihat portofolio",
    },
    home: {
      heroTitle: "Perangkat lunak custom yang cepat, aman, dan siap tumbuh bersama bisnis Anda.",
      heroSubtitle:
        "Codeverse Labs merancang dan membangun website profesional, aplikasi Android & PWA, serta sistem operasional internal dengan arsitektur bersih dan source code sepenuhnya milik Anda.",
      orderWhatsapp: "Order via WhatsApp",
      orderDiscuss: "Order / Diskusikan project",
      orderEmail: "Order via Email",
      orderForm: "Order via Formulir",
      viewPortfolio: "Lihat portofolio",
      commitments: [
        { label: "Kepemilikan", value: "100% milik klien" },
        { label: "Siklus kerja", value: "Sprint 2 mingguan" },
        { label: "Arsitektur inti", value: "Next.js · Supabase" },
      ],
      servicesEyebrow: "Layanan",
      servicesTitle: "Empat kapabilitas inti dari konsep hingga rilis.",
      servicesDescription:
        "Setiap project ditangani dengan cakupan yang terukur—mulai dari company profile hingga sistem operasional dengan transaksi database atomik.",
      servicesAllLink: "Rincian semua layanan",
      detailLink: "Detail",
      portfolioEyebrow: "Portofolio",
      portfolioTitle: "Studi kasus yang pernah kami bangun.",
      portfolioDescription:
        "Produk web, aplikasi Android, sistem inventaris perusahaan, hingga platform analisis data—dikelola langsung lewat Supabase.",
      portfolioAllLink: "Semua studi kasus",
      portfolioEmptyTitle: "Belum ada studi kasus unggulan yang dipublikasikan.",
      portfolioEmptyHint: "Jalankan supabase/seed.sql pada Supabase untuk menampilkan data studi kasus awal.",
      processEyebrow: "Cara kerja",
      processTitle: "Proses terstruktur tanpa kejutan di tengah jalan.",
      processDescription:
        "Dari pemetaan masalah hingga serah terima kode, setiap tahap punya luaran yang jelas dan dapat Anda uji langsung.",
      blogEyebrow: "Catatan & Artikel",
      blogTitle: "Tulisan seputar arsitektur, produk, dan perencanaan.",
      blogDescription: "Panduan praktis bagi pemilik bisnis dan tim teknis sebelum memulai proyek perangkat lunak.",
      blogAllLink: "Semua artikel",
      blogEmptyTitle: "Belum ada artikel yang diterbitkan.",
      blogEmptyHint: "Jalankan supabase/seed.sql pada Supabase untuk menampilkan artikel awal.",
    },
    layananPage: {
      eyebrow: "Yang Kami Bangun",
      title: "Solusi perangkat lunak yang disesuaikan dengan alur bisnis Anda.",
      description:
        "Kami tidak memaksakan satu template untuk semua klien. Setiap layanan dirancang agar mudah dirawat, aman di level database, dan cepat digunakan tim maupun pelanggan Anda.",
      serviceTagPrefix: "LAYANAN",
      orderPrefix: "Order",
      orderWaShort: "Order via WA",
      scopeTitle: "Cakupan Pekerjaan",
      stackTitle: "Teknologi Utama",
      flowEyebrow: "Alur Eksekusi",
      flowTitle: "Empat fase dari diskusi pertama sampai serah terima.",
      phasePrefix: "FASE",
      faqEyebrow: "Tanya Jawab",
      faqTitle: "Hal yang paling sering ditanyakan klien.",
      faqDescription:
        "Masih ada pertanyaan teknis atau komersial yang belum terjawab di sini? Kirim pesan lewat halaman kontak.",
    },
    portofolioPage: {
      eyebrow: "Portofolio",
      title: "Karya nyata dan studi kasus teknis.",
      description:
        "Setiap project mendokumentasikan masalah yang dihadapi, keputusan arsitektur yang diambil, serta hasil yang terukur.",
      filterAria: "Filter kategori portofolio",
      allLabel: "Semua",
      emptyCategory: (label) => `Belum ada studi kasus di kategori ${label}.`,
      emptyAll: "Belum ada studi kasus yang dipublikasikan.",
      emptyCategoryHint: "Coba pilih kategori lain untuk melihat studi kasus yang tersedia.",
      emptyAllHint: "Jalankan supabase/seed.sql pada database Supabase Anda.",
      caseStudyLink: "Studi kasus",
      backToPortfolio: "Kembali ke portofolio",
      visitApp: "Kunjungi aplikasi",
      buildSimilar: "Bangun sistem serupa",
      challengeTitle: "Tantangan",
      solutionTitle: "Pendekatan & Solusi",
      stackTitle: "Teknologi yang Digunakan",
      moreStudies: "Studi kasus lainnya",
      viewAll: "Lihat semua →",
    },
    tentangPage: {
      eyebrow: "Tentang Codeverse Labs",
      title: "Studio engineering yang fokus pada ketahanan sistem, bukan sekadar tampilan demo.",
      description:
        "Kami membantu bisnis, instansi, dan pendiri produk mengubah alur kerja manual menjadi perangkat lunak yang cepat dipakai, aman datanya, dan mudah diserahkan ke tim internal Anda.",
      scheduleCall: "Jadwalkan diskusi",
      pillars: [
        {
          title: "Arsitektur yang bisa diaudit",
          description:
            "Kami memilih teknologi yang matang dan terdokumentasi baik agar tim Anda tidak terikat vendor.",
        },
        {
          title: "Pertahanan di lapisan data",
          description:
            "Validasi server, Row Level Security PostgreSQL, dan transaksi atomik diterapkan sejak migrasi pertama.",
        },
        {
          title: "Komunikasi langsung & jujur",
          description:
            "Anda berbicara langsung dengan orang yang merancang dan menulis kodenya—tanpa lapisan birokrasi.",
        },
      ],
      principlesEyebrow: "Prinsip Kerja",
      principlesTitle: "Empat standar yang kami pegang di setiap kontrak.",
      stackEyebrow: "Pilihan Teknologi",
      stackTitle: "Stack yang teruji untuk kecepatan dan perawatan jangka panjang.",
      stackDescription:
        "Kami menghindari teknologi eksperimental untuk sistem inti bisnis Anda, sehingga aplikasi tetap stabil bertahun-tahun ke depan.",
      stagesEyebrow: "Tahapan",
      stagesTitle: "Alur pengerjaan standar.",
    },
    blogPage: {
      eyebrow: "Blog & Catatan Teknis",
      title: "Berbagi catatan dari lapangan engineering & produk.",
      description:
        "Tulisan ringkas untuk membantu Anda mengambil keputusan teknologi dengan jernih sebelum memulai project.",
      filterAria: "Filter topik artikel",
      allLabel: "Semua",
      emptyTag: (tag) => `Belum ada artikel dengan tag "${tag}".`,
      emptyAll: "Belum ada artikel yang diterbitkan.",
      emptyHint: "Jalankan supabase/seed.sql pada Supabase untuk menampilkan artikel awal.",
      readShort: "Baca",
      minReadShort: "mnt baca",
      minReadLong: "menit baca",
      backToBlog: "Kembali ke blog",
      asideEyebrow: "Diskusi Project",
      asideTitle: "Ingin mendiskusikan kebutuhan bisnis Anda?",
      asideDescription:
        "Ceritakan konteksnya lewat formulir kontak. Kami akan membantu memetakan langkah paling masuk akal untuk tim Anda.",
      asideCta: "Hubungi Codeverse Labs",
    },
    kontakPage: {
      eyebrow: "Kontak & Order",
      title: "Ceritakan project yang ingin Anda bangun.",
      description:
        "Isi formulir di bawah ini, atau langsung order lewat WhatsApp dan Email. Kami akan mempelajari kebutuhan Anda dan membalas dengan opsi pendekatan beserta estimasi awal.",
      orderWhatsapp: "Order via WhatsApp",
      orderEmail: "Order via Email",
      nextStepsTitle: "Setelah Anda Mengirim",
      nextSteps: [
        "Kami membaca pengajuan Anda dan menyiapkan pertanyaan teknis yang relevan (maks. 1×24 jam kerja).",
        "Sesi diskusi singkat 20–30 menit untuk menyamakan alur kerja dan prioritas fitur rilis pertama.",
        "Proposal tertulis berisi modul, linimasa, serta rincian biaya yang transparan.",
      ],
      studioInfoTitle: "Informasi Studio",
      securityMailerReady: "Permintaan disimpan ke Supabase dan langsung dikirim ke email resmi studio.",
      securitySupabaseOnly: "Formulir dilindungi validasi server & Row Level Security Supabase.",
      form: {
        supabaseNoticeBefore: "Formulir terhubung ke Supabase. Isi ",
        supabaseNoticeMiddle: " terlebih dahulu agar pengiriman tersimpan ke tabel ",
        supabaseNoticeAfter: ".",
        successTitle: "Permintaan project terkirim",
        continueWhatsapp: "Lanjutkan via WhatsApp",
        sendEmailCopy: "Kirim salinan via Email",
        submitAnother: "Kirim permintaan lain",
        nameLabel: "Nama lengkap",
        namePlaceholder: "Contoh: Rina Kartika",
        emailLabel: "Email aktif",
        emailPlaceholder: "rina@perusahaan.co.id",
        phoneLabel: "WhatsApp / Telepon",
        phonePlaceholder: "0812xxxxxxxx",
        phoneHint: "Opsional — agar kami bisa cepat follow up",
        companyLabel: "Perusahaan / Organisasi",
        companyPlaceholder: "PT / CV / Brand",
        companyHint: "Opsional",
        serviceLabel: "Layanan",
        budgetLabel: "Perkiraan anggaran",
        timelineLabel: "Target waktu",
        messageLabel: "Ringkasan kebutuhan project",
        messageHint:
          "Ceritakan masalah yang ingin diselesaikan, siapa penggunanya, dan fitur utama (minimal 20 karakter).",
        messagePlaceholder:
          "Contoh: Kami butuh web app inventaris untuk 3 gudang dengan hak akses admin, petugas gudang, dan laporan keluar-masuk barang...",
        privacyNote: "Data Anda hanya digunakan untuk menindaklanjuti diskusi project.",
        submitLabel: "Kirim permintaan project",
        submittingLabel: "Mengirim pengajuan…",
        directOrderPrompt: "Atau order langsung dengan detail di atas:",
      },
    },
    notFound: {
      eyebrow: "404 · Halaman tidak ditemukan",
      title: "Alamat yang Anda tuju tidak tersedia.",
      description: "Halaman mungkin telah dipindahkan, belum dipublikasikan, atau tautan yang Anda buka keliru.",
      backHome: "Kembali ke beranda",
      viewPortfolio: "Lihat portofolio",
    },
    supabaseNotice: {
      title: "Database Supabase belum terhubung",
      beforeContext: "Bagian ",
      afterContext: " mengambil data langsung dari Supabase. Isi ",
      withCredentials: " dengan kredensial project Anda lalu jalankan ",
      andText: " dan ",
      toActivate: " untuk mengaktifkannya.",
      openGuide: "Buka panduan setup di panel Admin →",
    },
  },

  en: {
    site: {
      name: "Codeverse Labs",
      tagline: "Software house for custom websites, mobile apps, and business systems",
      description:
        "Codeverse Labs designs and engineers custom websites, Android & PWA mobile apps, and internal business systems that are fast, secure, and built to last.",
      location: "Indonesia",
      locationRemote: "Indonesia (remote-first & collaborative)",
      hours: "Mon–Fri, 09:00–17:00 WIB (UTC+7)",
      nav: [
        { href: "/", label: "Home" },
        { href: "/layanan", label: "What We Build" },
        { href: "/portofolio", label: "Our Work" },
        { href: "/tentang", label: "About" },
        { href: "/kontak", label: "Contact" },
      ],
    },
    skipToContent: "Skip to content",
    header: {
      homeAria: "Codeverse Labs — Home",
      mainNavAria: "Main navigation",
      mobileNavAria: "Mobile navigation",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      homeLabel: "Home",
      contactLabel: "Contact",
      cta: "Start a Project",
      languageAria: "Select display language",
    },
    footer: {
      servicesTitle: "Services",
      companyTitle: "Company",
      contactTitle: "Contact",
      portfolio: "Portfolio",
      about: "About us",
      blog: "Blog",
      contact: "Contact",
      startConsultation: "Start a consultation",
      rights: "All rights reserved.",
      builtWith: "Built with Next.js & Supabase",
    },
    categories: {
      web: "Web App",
      mobile: "Mobile",
      system: "Business Systems",
      ai: "AI & Data",
    },
    leadOptions: {
      service: [
        { value: "web", label: "Website / Web App" },
        { value: "mobile", label: "Mobile Application" },
        { value: "system", label: "Custom Business System" },
        { value: "uiux", label: "UI/UX Design" },
        { value: "consulting", label: "Consulting / Audit" },
      ],
      budget: [
        { value: "lt25", label: "< IDR 25M" },
        { value: "25-75", label: "IDR 25M–75M" },
        { value: "75-150", label: "IDR 75M–150M" },
        { value: "gt150", label: "> IDR 150M" },
        { value: "undecided", label: "Not decided yet" },
      ],
      timeline: [
        { value: "asap", label: "As soon as possible" },
        { value: "1-3", label: "1–3 months" },
        { value: "3-6", label: "3–6 months" },
        { value: "flexible", label: "Flexible" },
      ],
    },
    services: [
      {
        key: "web",
        title: "Websites & Web Apps",
        summary: "Company profiles, customer portals, and operational dashboards.",
        description:
          "Fast-loading, SEO-ready websites you can manage effortlessly. For deeper operational needs, we build full web apps with role-based access, authentication, and database-backed reporting.",
        deliverables: [
          "Company profile & landing pages",
          "Admin dashboards & CMS",
          "Customer / member portals",
          "Payment & third-party API integration",
        ],
        stack: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL"],
      },
      {
        key: "mobile",
        title: "Mobile Applications",
        summary: "Native-feeling Android & PWA experiences, including offline mode.",
        description:
          "From installable PWAs to native Android APKs. We sweat the details users notice most: fast startup time, compact bundle size, weak-signal resilience, and transparent permissions.",
        deliverables: [
          "Android apps (APK/AAB)",
          "Progressive Web Apps",
          "Notifications, camera & GPS flows",
          "Google Play Store release",
        ],
        stack: ["Java", "Android SDK", "PWA", "Google ML Kit", "IndexedDB"],
      },
      {
        key: "system",
        title: "Custom Business Systems",
        summary: "Inventory, POS, lightweight ERP, and internal workflow automation.",
        description:
          "Replace spreadsheets and manual tracking with software shaped around how your team actually works. Atomic database transactions keep stock and balances accurate, backed by audit logs.",
        deliverables: [
          "Inventory & warehouse systems",
          "POS & operational reporting",
          "Internal approval workflows",
          "Legacy system integration",
        ],
        stack: ["PostgreSQL", "TypeScript", "REST API", "Serverless", "Chart.js"],
      },
      {
        key: "uiux",
        title: "UI/UX & Product Design",
        summary: "Research, wireframes, and production-ready interface design.",
        description:
          "Interfaces built around real user workflows rather than generic templates. We deliver a consistent design system so your product stays coherent as features scale and is clean to hand off.",
        deliverables: [
          "User research & flow mapping",
          "Wireframes & interactive prototypes",
          "Design systems & tokens",
          "UX audit for live products",
        ],
        stack: ["Figma", "Design tokens", "Prototyping", "Usability test"],
      },
    ],
    processSteps: [
      {
        title: "Discovery",
        duration: "1–2 weeks",
        description:
          "Mapping business problems, user journeys, and release priorities into a written scope, estimate, and timeline.",
      },
      {
        title: "Design",
        duration: "1–3 weeks",
        description: "Clickable wireframes and interface designs you can test and refine before any code is written.",
      },
      {
        title: "Development",
        duration: "2-week sprints",
        description: "Built iteratively with regular live demos so you see real working software instead of vague percentages.",
      },
      {
        title: "Launch & Support",
        duration: "Ongoing",
        description: "Production deployment, monitoring, post-launch fixes, and full source-code plus documentation handover.",
      },
    ],
    principles: [
      {
        title: "100% yours from day one",
        description:
          "Source code, hosting accounts, and databases stay in your hands with zero hidden vendor lock-in.",
      },
      {
        title: "Security by design",
        description:
          "Server-side validation, database Row Level Security, and strict secrets hygiene built into every layer.",
      },
      {
        title: "Verified before handover",
        description:
          "Every feature is tested end-to-end across failure paths, empty states, and real mobile screens.",
      },
      {
        title: "Clear, jargon-free updates",
        description:
          "Progress shared in plain business language with one dedicated technical contact from kickoff to launch.",
      },
    ],
    faqs: [
      {
        q: "How much does a website or custom application cost?",
        a: "Pricing depends on scope: number of screens or workflows, integrations, and design complexity. After a short discovery call, we share a written modular quote so you can prioritize what ships first.",
      },
      {
        q: "How long does development take?",
        a: "Company profile websites typically take 2–4 weeks. Custom web apps and mobile apps range from 6–16 weeks depending on complexity, tracked transparently in 2-week sprints.",
      },
      {
        q: "Do we receive full ownership of the source code?",
        a: "Yes. Source code, cloud hosting, and database infrastructure are under your ownership, complete with technical documentation so any engineering team can maintain it.",
      },
      {
        q: "What happens after the application goes live?",
        a: "We include a post-launch stabilization period for fixes, followed by optional monthly maintenance plans covering security updates, monitoring, and new features.",
      },
      {
        q: "Can you take over an existing project built by another vendor?",
        a: "Yes. We start with a codebase and infrastructure audit to assess current health, then recommend whether to continue, refactor incrementally, or rebuild specific modules.",
      },
    ],
    ctaBanner: {
      eyebrow: "Start a conversation",
      title: "Planning to build a website, mobile app, or custom internal system?",
      description:
        "Share your business goals via our form, WhatsApp, or Email. We will respond with practical architecture options and a realistic estimate.",
      whatsapp: "Order via WhatsApp",
      discuss: "Discuss a project",
      email: "Order via Email",
      portfolio: "View portfolio",
    },
    home: {
      heroTitle: "Custom software that is fast, secure, and ready to scale with your business.",
      heroSubtitle:
        "Codeverse Labs designs and engineers professional websites, Android & PWA mobile apps, and internal operational systems with clean architecture and 100% client-owned source code.",
      orderWhatsapp: "Order via WhatsApp",
      orderDiscuss: "Order / Discuss a project",
      orderEmail: "Order via Email",
      orderForm: "Order via Form",
      viewPortfolio: "View portfolio",
      commitments: [
        { label: "Ownership", value: "100% client-owned" },
        { label: "Work cycle", value: "2-week sprints" },
        { label: "Core stack", value: "Next.js · Supabase" },
      ],
      servicesEyebrow: "Services",
      servicesTitle: "Four core capabilities from discovery to launch.",
      servicesDescription:
        "Every project is scoped clearly—from flagship company websites to operational systems backed by atomic PostgreSQL transactions.",
      servicesAllLink: "Explore all services",
      detailLink: "Details",
      portfolioEyebrow: "Portfolio",
      portfolioTitle: "Selected case studies we have built.",
      portfolioDescription:
        "Web platforms, Android apps, enterprise inventory systems, and data tools—served directly from Supabase.",
      portfolioAllLink: "All case studies",
      portfolioEmptyTitle: "No featured case studies published yet.",
      portfolioEmptyHint: "Run supabase/seed.sql in Supabase to populate initial portfolio case studies.",
      processEyebrow: "How we work",
      processTitle: "A structured process with zero mid-project surprises.",
      processDescription:
        "From problem mapping to full code handover, each phase delivers clear artifacts you can inspect and test.",
      blogEyebrow: "Notes & Articles",
      blogTitle: "Writing on software architecture, product, and planning.",
      blogDescription: "Practical guides for founders and engineering leads before starting a software build.",
      blogAllLink: "All articles",
      blogEmptyTitle: "No articles published yet.",
      blogEmptyHint: "Run supabase/seed.sql in Supabase to populate initial blog articles.",
    },
    layananPage: {
      eyebrow: "What We Build",
      title: "Software solutions engineered around your actual workflow.",
      description:
        "We never force one template onto every client. Every system is built to be maintainable, database-secure, and effortless for both your team and customers.",
      serviceTagPrefix: "SERVICE",
      orderPrefix: "Order",
      orderWaShort: "Order via WA",
      scopeTitle: "Scope of Work",
      stackTitle: "Core Stack",
      flowEyebrow: "Execution Flow",
      flowTitle: "Four phases from first conversation to handover.",
      phasePrefix: "PHASE",
      faqEyebrow: "FAQ",
      faqTitle: "Questions clients ask us most often.",
      faqDescription: "Still have technical or commercial questions? Send us a note through the contact page.",
    },
    portofolioPage: {
      eyebrow: "Portfolio",
      title: "Shipped products and technical case studies.",
      description:
        "Each project documents the operational problem, key architectural decisions, and measurable outcomes.",
      filterAria: "Filter portfolio by category",
      allLabel: "All",
      emptyCategory: (label) => `No case studies found under ${label}.`,
      emptyAll: "No published case studies yet.",
      emptyCategoryHint: "Try another category to explore available case studies.",
      emptyAllHint: "Run supabase/seed.sql in your Supabase database.",
      caseStudyLink: "Case study",
      backToPortfolio: "Back to portfolio",
      visitApp: "Visit live app",
      buildSimilar: "Build something similar",
      challengeTitle: "Challenge",
      solutionTitle: "Approach & Solution",
      stackTitle: "Technology Stack",
      moreStudies: "More case studies",
      viewAll: "View all →",
    },
    tentangPage: {
      eyebrow: "About Codeverse Labs",
      title: "An engineering studio focused on resilient systems, not fragile demos.",
      description:
        "We partner with businesses, institutions, and founders to replace manual workflows with fast, secure software ready for long-term internal ownership.",
      scheduleCall: "Schedule a discussion",
      pillars: [
        {
          title: "Auditable architecture",
          description:
            "We choose proven, well-documented technologies so your internal team is never locked into one vendor.",
        },
        {
          title: "Defense at the data layer",
          description:
            "Server validation, PostgreSQL Row Level Security, and atomic transactions are designed from migration one.",
        },
        {
          title: "Direct, honest communication",
          description:
            "You work directly with the engineers designing and writing your system—without layers of account middlemen.",
        },
      ],
      principlesEyebrow: "Working Principles",
      principlesTitle: "Four standards we uphold on every engagement.",
      stackEyebrow: "Technology Choices",
      stackTitle: "Battle-tested stack built for speed and long-term maintenance.",
      stackDescription:
        "We avoid fragile hype for core business systems so your software stays fast and predictable for years.",
      stagesEyebrow: "Stages",
      stagesTitle: "Our standard delivery flow.",
    },
    blogPage: {
      eyebrow: "Blog & Engineering Notes",
      title: "Field notes from real software engineering & product work.",
      description: "Concise guides to help you make clearer technology decisions before kicking off a project.",
      filterAria: "Filter articles by topic",
      allLabel: "All",
      emptyTag: (tag) => `No articles found with tag "${tag}".`,
      emptyAll: "No published articles yet.",
      emptyHint: "Run supabase/seed.sql in Supabase to populate initial articles.",
      readShort: "Read",
      minReadShort: "min read",
      minReadLong: "min read",
      backToBlog: "Back to blog",
      asideEyebrow: "Project Discussion",
      asideTitle: "Want to discuss your business requirements?",
      asideDescription:
        "Share your context through our contact form and we will help map out the most practical next steps.",
      asideCta: "Contact Codeverse Labs",
    },
    kontakPage: {
      eyebrow: "Contact & Order",
      title: "Tell us about the project you want to build.",
      description:
        "Fill out the form below, or order directly via WhatsApp and Email. We will review your goals and respond with practical options plus an initial estimate.",
      orderWhatsapp: "Order via WhatsApp",
      orderEmail: "Order via Email",
      nextStepsTitle: "What Happens Next",
      nextSteps: [
        "We review your inquiry and prepare relevant technical follow-up questions (within 1 business day).",
        "A focused 20–30 minute discovery call to align on workflows and first-release priorities.",
        "A written proposal detailing modules, delivery milestones, and transparent pricing.",
      ],
      studioInfoTitle: "Studio Info",
      securityMailerReady: "Inquiries are saved to Supabase and forwarded directly to our official studio email.",
      securitySupabaseOnly: "Protected by server-side validation and Supabase Row Level Security.",
      form: {
        supabaseNoticeBefore: "This form connects to Supabase. Configure ",
        supabaseNoticeMiddle: " first so submissions are stored in the ",
        supabaseNoticeAfter: " table.",
        successTitle: "Project inquiry received",
        continueWhatsapp: "Continue via WhatsApp",
        sendEmailCopy: "Send a copy via Email",
        submitAnother: "Submit another inquiry",
        nameLabel: "Full name",
        namePlaceholder: "Example: Rina Kartika",
        emailLabel: "Work / active email",
        emailPlaceholder: "rina@company.com",
        phoneLabel: "WhatsApp / Phone",
        phonePlaceholder: "+62 812 xxxx xxxx",
        phoneHint: "Optional — helps us follow up faster",
        companyLabel: "Company / Organization",
        companyPlaceholder: "Company / Brand",
        companyHint: "Optional",
        serviceLabel: "Service",
        budgetLabel: "Estimated budget",
        timelineLabel: "Target timeline",
        messageLabel: "Project overview",
        messageHint: "Describe the problem you want solved, target users, and core features (minimum 20 characters).",
        messagePlaceholder:
          "Example: We need a multi-warehouse inventory web app with admin & staff roles and real-time stock reports...",
        privacyNote: "Your details are used solely to respond to your project inquiry.",
        submitLabel: "Submit project inquiry",
        submittingLabel: "Sending inquiry…",
        directOrderPrompt: "Or order directly with the details above:",
      },
    },
    notFound: {
      eyebrow: "404 · Page not found",
      title: "The address you requested is unavailable.",
      description: "This page may have been moved, unpublished, or the link you followed may be incorrect.",
      backHome: "Back to home",
      viewPortfolio: "View portfolio",
    },
    supabaseNotice: {
      title: "Supabase database is not connected yet",
      beforeContext: "The ",
      afterContext: " section loads live data from Supabase. Fill ",
      withCredentials: " with your project credentials and run ",
      andText: " plus ",
      toActivate: " to enable it.",
      openGuide: "Open setup guide in Admin →",
    },
  },
};

export function getSiteCopy(locale: Locale = DEFAULT_LOCALE): SiteCopy {
  return copyByLocale[locale];
}

export function localizedOptionLabel(
  group: keyof SiteCopy["leadOptions"],
  value: string,
  locale: Locale = DEFAULT_LOCALE,
): string {
  return copyByLocale[locale].leadOptions[group].find((option) => option.value === value)?.label ?? value;
}
