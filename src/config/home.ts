import type { Locale } from "@/lib/i18n";

export type HomeCopy = {
  hero: {
    label: string;
    title: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
  perspective: {
    eyebrow: string;
    title: string;
    description: string;
    note: string;
  };
  build: {
    eyebrow: string;
    title: string;
    description: string;
    items: {
      number: string;
      title: string;
      tagline: string;
      description: string;
      tags: string[];
    }[];
  };
  work: {
    eyebrow: string;
    title: string;
    description: string;
    allLink: string;
    detailLink: string;
    emptyTitle: string;
    emptyHint: string;
  };
  process: {
    eyebrow: string;
    title: string;
    description: string;
    steps: { title: string; description: string }[];
  };
  principles: {
    eyebrow: string;
    title: string;
    items: { title: string; description: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
  };
};

const homeCopy: Record<Locale, HomeCopy> = {
  en: {
    hero: {
      label: "Independent Technology Company",
      title: "Technology should *move ideas forward.*",
      description:
        "We explore ideas, engineer solutions, and build digital products that solve real-world problems.",
      ctaPrimary: "Explore What We Build",
      ctaSecondary: "Start a Project",
    },
    perspective: {
      eyebrow: "Our Perspective",
      title: "Not just building software. *Building what comes next.*",
      description:
        "Great technology starts with understanding real problems. We bring together creativity, engineering, and thoughtful execution to turn ideas into something meaningful.",
      note:
        "Codeverse Labs is an independent technology company founded by developers and technology builders.",
    },
    build: {
      eyebrow: "What We Build",
      title: "We build products, systems, and what comes next.",
      description:
        "Our own technology, the platforms we run, and the research that feeds both. The work is not limited to one field of software.",
      items: [
        {
          number: "01",
          title: "Products",
          tagline: "Technology built from our own ideas.",
          description:
            "Digital products and applications designed, developed, and owned by Codeverse Labs.",
          tags: ["Digital products", "Applications", "Ownership"],
        },
        {
          number: "02",
          title: "Platforms",
          tagline: "Systems that do real work.",
          description:
            "Operational platforms, business systems, and infrastructure engineered for teams that depend on them.",
          tags: ["Web apps", "Mobile apps", "Business systems", "Automation", "Infrastructure"],
        },
        {
          number: "03",
          title: "Research",
          tagline: "Exploring what technology can become.",
          description:
            "Experiments and new ideas that push our products and our thinking forward.",
          tags: ["Experiments", "Prototypes", "New technology"],
        },
      ],
    },
    work: {
      eyebrow: "Selected Work",
      title: "What we've shipped.",
      description: "Products and systems in the world, documented as case studies.",
      allLink: "View all work",
      detailLink: "View case study",
      emptyTitle: "Selected work is being prepared.",
      emptyHint: "Published projects will appear here once they are ready.",
    },
    process: {
      eyebrow: "How We Work",
      title: "From first sketch to shipped product.",
      description:
        "The same disciplined rhythm on every build, adapted to the problem at hand.",
      steps: [
        { title: "Discover", description: "Understanding the problem and exploring possibilities." },
        { title: "Design", description: "Planning the experience and defining the right solution." },
        { title: "Engineer", description: "Turning ideas into reliable technology." },
        { title: "Evolve", description: "Improving, maintaining, and growing what we build." },
      ],
    },
    principles: {
      eyebrow: "Our Principles",
      title: "What we build by.",
      items: [
        {
          title: "Purpose Before Technology",
          description: "We start from the real problem, not from the tools.",
        },
        {
          title: "Build With Intention",
          description: "Every decision has a reason. Clarity over decoration.",
        },
        {
          title: "Engineering With Care",
          description: "We build for reliability, security, and long-term ownership.",
        },
        {
          title: "Innovation Through Experimentation",
          description: "We test ideas early and let evidence shape what comes next.",
        },
      ],
    },
    contact: {
      eyebrow: "Start a Conversation",
      title: "Have an *idea worth building?*",
      description:
        "Let's turn your next idea into something real. Whether it's a new product, a complex system, or a challenge worth solving, we'd love to hear about it.",
      cta: "Let's Build Together",
    },
  },
  id: {
    hero: {
      label: "Perusahaan Teknologi Independen",
      title: "Teknologi seharusnya *mendorong ide maju.*",
      description:
        "Kami mengeksplorasi ide, merancang solusi, dan membangun produk digital yang menyelesaikan masalah nyata.",
      ctaPrimary: "Lihat Yang Kami Bangun",
      ctaSecondary: "Mulai Project",
    },
    perspective: {
      eyebrow: "Perspektif Kami",
      title: "Bukan sekadar membuat software. *Membangun apa yang datang berikutnya.*",
      description:
        "Teknologi yang baik dimulai dari pemahaman atas masalah nyata. Kami menyatukan kreativitas, engineering, dan eksekusi yang matang untuk mengubah ide menjadi sesuatu yang bermakna.",
      note:
        "Codeverse Labs adalah perusahaan teknologi independen yang didirikan oleh para developer dan technology builder.",
    },
    build: {
      eyebrow: "Yang Kami Bangun",
      title: "Kami membangun produk, sistem, dan apa yang datang berikutnya.",
      description:
        "Teknologi milik kami, platform yang kami jalankan, dan riset yang menopang keduanya. Fokus kami tidak terbatas pada satu bidang software.",
      items: [
        {
          number: "01",
          title: "Produk",
          tagline: "Teknologi yang lahir dari ide kami sendiri.",
          description:
            "Produk digital dan aplikasi yang dirancang, dikembangkan, dan dimiliki oleh Codeverse Labs.",
          tags: ["Produk digital", "Aplikasi", "Kepemilikan"],
        },
        {
          number: "02",
          title: "Platform",
          tagline: "Sistem yang benar-benar bekerja.",
          description:
            "Platform operasional, sistem bisnis, dan infrastruktur yang dibangun untuk tim yang bergantung padanya.",
          tags: ["Web app", "Aplikasi mobile", "Sistem bisnis", "Otomasi", "Infrastruktur"],
        },
        {
          number: "03",
          title: "Riset",
          tagline: "Mengeksplorasi kemungkinan teknologi berikutnya.",
          description:
            "Eksperimen dan ide baru yang mendorong produk serta cara berpikir kami lebih jauh.",
          tags: ["Eksperimen", "Prototipe", "Teknologi baru"],
        },
      ],
    },
    work: {
      eyebrow: "Karya Pilihan",
      title: "Yang sudah kami rilis.",
      description: "Produk dan sistem yang sudah dipakai, didokumentasikan sebagai studi kasus.",
      allLink: "Lihat semua karya",
      detailLink: "Lihat studi kasus",
      emptyTitle: "Karya pilihan sedang disiapkan.",
      emptyHint: "Project yang sudah dipublikasikan akan tampil di sini.",
    },
    process: {
      eyebrow: "Cara Kami Bekerja",
      title: "Dari sketsa pertama hingga produk yang dirilis.",
      description:
        "Ritme kerja yang sama di setiap pembangunan, disesuaikan dengan masalah yang dihadapi.",
      steps: [
        { title: "Discover", description: "Memahami masalah dan mengeksplorasi kemungkinan." },
        { title: "Design", description: "Merancang pengalaman dan menentukan solusi yang tepat." },
        { title: "Engineer", description: "Mengubah ide menjadi teknologi yang andal." },
        { title: "Evolve", description: "Meningkatkan, merawat, dan menumbuhkan apa yang kami bangun." },
      ],
    },
    principles: {
      eyebrow: "Prinsip Kami",
      title: "Yang kami pegang saat membangun.",
      items: [
        {
          title: "Tujuan Sebelum Teknologi",
          description: "Kami mulai dari masalah nyata, bukan dari alatnya.",
        },
        {
          title: "Membangun Dengan Niat",
          description: "Setiap keputusan punya alasan. Kejelasan di atas dekorasi.",
        },
        {
          title: "Engineering Dengan Hati-Hati",
          description: "Kami membangun untuk keandalan, keamanan, dan kepemilikan jangka panjang.",
        },
        {
          title: "Inovasi Lewat Eksperimen",
          description: "Kami menguji ide lebih awal dan membiarkan bukti menentukan langkah berikutnya.",
        },
      ],
    },
    contact: {
      eyebrow: "Mulai Percakapan",
      title: "Punya *ide yang layak dibangun?*",
      description:
        "Mari ubah ide berikutnya menjadi sesuatu yang nyata. Entah itu produk baru, sistem yang kompleks, atau tantangan yang layak diselesaikan, kami ingin mendengarnya.",
      cta: "Mari Bangun Bersama",
    },
  },
};

export function getHomeCopy(locale: Locale): HomeCopy {
  return homeCopy[locale];
}
