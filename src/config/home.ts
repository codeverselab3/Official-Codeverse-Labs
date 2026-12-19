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
      title: "Three ways we turn ideas into technology.",
      description:
        "We create technology of our own and help others build theirs. The work is not limited to one field of software.",
      items: [
        {
          number: "01",
          title: "Our Products",
          tagline: "Technology built from our own ideas.",
          description:
            "Digital products, platforms, and applications designed and developed independently by Codeverse Labs.",
          tags: ["Digital products", "Platforms", "Applications"],
        },
        {
          number: "02",
          title: "Custom Solutions",
          tagline: "Your challenges. Thoughtfully engineered.",
          description:
            "Technology built around the needs of businesses, organizations, institutions, and individuals.",
          tags: ["Web apps", "Mobile apps", "Business systems", "Automation", "Infrastructure"],
        },
        {
          number: "03",
          title: "Research & Innovation",
          tagline: "Exploring what technology can become.",
          description:
            "Experiments, exploration, and new ideas that push our technology and our thinking forward.",
          tags: ["Experiments", "Prototypes", "New technology"],
        },
      ],
    },
    work: {
      eyebrow: "Selected Work",
      title: "Things we have built.",
      description: "Real products and systems, documented as case studies.",
      allLink: "View all work",
      detailLink: "View case study",
      emptyTitle: "Selected work is being prepared.",
      emptyHint: "Published projects will appear here once they are ready.",
    },
    process: {
      eyebrow: "How We Work",
      title: "A clear path from idea to evolution.",
      description:
        "Every engagement follows the same disciplined rhythm, adapted to the problem at hand.",
      steps: [
        { title: "Discover", description: "Understanding the problem and exploring possibilities." },
        { title: "Design", description: "Planning the experience and defining the right solution." },
        { title: "Engineer", description: "Turning ideas into reliable technology." },
        { title: "Evolve", description: "Improving, maintaining, and growing what we build." },
      ],
    },
    principles: {
      eyebrow: "Our Principles",
      title: "What guides the work.",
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
      title: "Tiga cara kami mengubah ide menjadi teknologi.",
      description:
        "Kami menciptakan teknologi sendiri sekaligus membantu pihak lain membangun milik mereka. Fokus kami tidak terbatas pada satu bidang software.",
      items: [
        {
          number: "01",
          title: "Produk Kami",
          tagline: "Teknologi yang lahir dari ide kami sendiri.",
          description:
            "Produk digital, platform, dan aplikasi yang dirancang serta dikembangkan secara mandiri oleh Codeverse Labs.",
          tags: ["Produk digital", "Platform", "Aplikasi"],
        },
        {
          number: "02",
          title: "Solusi Custom",
          tagline: "Tantangan Anda. Dirancang dengan matang.",
          description:
            "Teknologi yang dibangun sesuai kebutuhan bisnis, organisasi, institusi, dan individu.",
          tags: ["Web app", "Aplikasi mobile", "Sistem bisnis", "Otomasi", "Infrastruktur"],
        },
        {
          number: "03",
          title: "Riset & Inovasi",
          tagline: "Mengeksplorasi kemungkinan teknologi berikutnya.",
          description:
            "Eksperimen, eksplorasi, dan ide baru yang mendorong teknologi serta cara berpikir kami lebih jauh.",
          tags: ["Eksperimen", "Prototipe", "Teknologi baru"],
        },
      ],
    },
    work: {
      eyebrow: "Karya Pilihan",
      title: "Hal-hal yang telah kami bangun.",
      description: "Produk dan sistem nyata, didokumentasikan sebagai studi kasus.",
      allLink: "Lihat semua karya",
      detailLink: "Lihat studi kasus",
      emptyTitle: "Karya pilihan sedang disiapkan.",
      emptyHint: "Project yang sudah dipublikasikan akan tampil di sini.",
    },
    process: {
      eyebrow: "Cara Kami Bekerja",
      title: "Jalur yang jelas dari ide hingga evolusi.",
      description:
        "Setiap pekerjaan mengikuti ritme yang sama, disesuaikan dengan masalah yang dihadapi.",
      steps: [
        { title: "Discover", description: "Memahami masalah dan mengeksplorasi kemungkinan." },
        { title: "Design", description: "Merancang pengalaman dan menentukan solusi yang tepat." },
        { title: "Engineer", description: "Mengubah ide menjadi teknologi yang andal." },
        { title: "Evolve", description: "Meningkatkan, merawat, dan menumbuhkan apa yang kami bangun." },
      ],
    },
    principles: {
      eyebrow: "Prinsip Kami",
      title: "Yang memandu setiap pekerjaan.",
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
