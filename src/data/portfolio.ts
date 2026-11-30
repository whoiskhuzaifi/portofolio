export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface AboutStat {
  value: number;
  suffix: string;
  label: string;
}

export type ToolIconKey =
  | "vscode"
  | "nextjs"
  | "react"
  | "typescript"
  | "javascript"
  | "tailwind"
  | "threejs"
  | "framer"
  | "gsap"
  | "github"
  | "security"
  | "vercel"
  | "customrom"
  | "rootandroid"
  | "osint"
  | "pentest";

export interface ToolItem {
  id: string;
  name: string;
  category: string;
  iconKey: ToolIconKey;
  accentHex: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: string;
  platform: "YouTube" | "Instagram Reel" | "Web App" | "GitHub";
  description: string;
  details: string;
  techStack: string[];
  url: string;
  ctaLabel: string;
  youtubeId?: string;
  thumbnailUrl?: string;
  emblemUrl?: string;
  accentColor: string;
  gradient: string;
  buildSteps?: string[];
}

export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  iconKey: "github" | "instagram" | "x" | "threads" | "facebook" | "mail";
}

export const SITE_CONFIG = {
  brand: "Portofolio",
  owner: "Utsman Khuzaifi Abdillah",
  displayName: "Utsman Khuzaifi",
  handle: "@whoiskhuzaifi",
  role: "PPKn Student · Tech & IT Explorer",
  statusText: "Online",
  heroQuote: "Belajar teknologi adalah perjalanan tanpa batas.",
  heroDescription:
    "Mahasiswa Pendidikan Pancasila dan Kewarganegaraan di Universitas Pamulang asal Jakarta dengan latar belakang ilmu agama dan ketertarikan pada dunia IT, web development, serta eksplorasi bug hunting.",
  cvPath: "/CV-Utsman-Khuzaifi-Abdillah.pdf",
  cvFilename: "CV-Utsman-Khuzaifi-Abdillah.pdf",
  email: "khuzaifiiiiganz@gmail.com",
  altEmail: "zeviekhuzaifi@gmail.com",
  whatsappDisplay: "+62 851-5160-8300",
  whatsappUrl: "https://wa.me/6285151608300",
  location: "Jakarta Barat, DKI Jakarta",
  university: "Universitas Pamulang",
  faculty: "Fakultas Keguruan dan Ilmu Pendidikan",
  prodi: "Pendidikan Pancasila dan Kewarganegaraan (PPKn)",
  title: "Utsman Khuzaifi Abdillah — Portofolio",
  description:
    "Portofolio interaktif Utsman Khuzaifi Abdillah — Mahasiswa PPKn Universitas Pamulang dengan fokus eksplorasi IT, web development, bug hunting, dan karya animasi edukatif.",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://portofolio-gamma-gules-59.vercel.app",
  assets: {
    portrait: "/assets/khuzaifi.png",
    unpamLogo: "/assets/unpam.jpeg",
    ppknLogo: "/assets/ppkn.jpeg",
    bgm: "/assets/bgm.mp3",
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", href: "#home" },
  { id: "about", label: "About", href: "#about" },
  { id: "project", label: "Project", href: "#project" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "Saya *Utsman* *Khuzaifi* *Abdillah*, anak laki-laki satu-satunya dari empat bersaudara dan mahasiswa aktif Program Studi *Pendidikan* *Pancasila* *dan* *Kewarganegaraan* di *Universitas* *Pamulang*, Jakarta.",
  "Saya memiliki latar belakang ilmu *agama* serta ketertarikan kuat pada dunia *IT* dan *bug* *hunting*. Perkenalan pertama saya dengan dunia teknologi dimulai sejak kelas 4 SD pada tahun *2015*, sebelum sempat berhenti selepas lulus SD.",
  "Kini di bangku perkuliahan, saya memutuskan untuk kembali *belajar* *IT* *dari* *awal* secara bertahap sebagai keahlian sampingan — memadukan nilai karakter, rasa ingin tahu, dan kreativitas digital.",
];

export const ABOUT_STATS: AboutStat[] = [
  { value: 7, suffix: "+", label: "Project Finished" },
  { value: 2, suffix: "+", label: "Years of Experience" },
];

export const ABOUT_TAGLINE =
  "Working with heart, driven by curiosity, grounded in values.";

export const TOOLS_LIST: ToolItem[] = [
  {
    id: "vscode",
    name: "Visual Studio Code",
    category: "Code Editor",
    iconKey: "vscode",
    accentHex: "#38BDF8",
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "Framework",
    iconKey: "nextjs",
    accentHex: "#E2E8F0",
  },
  {
    id: "react",
    name: "React",
    category: "UI Library",
    iconKey: "react",
    accentHex: "#38BDF8",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Language",
    iconKey: "typescript",
    accentHex: "#3B82F6",
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Language",
    iconKey: "javascript",
    accentHex: "#60A5FA",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "CSS Framework",
    iconKey: "tailwind",
    accentHex: "#06B6D4",
  },
  {
    id: "threejs",
    name: "Three.js",
    category: "3D & WebGL",
    iconKey: "threejs",
    accentHex: "#818CF8",
  },
  {
    id: "framer",
    name: "Framer Motion",
    category: "Animation",
    iconKey: "framer",
    accentHex: "#6366F1",
  },
  {
    id: "gsap",
    name: "GSAP",
    category: "Scroll Motion",
    iconKey: "gsap",
    accentHex: "#22D3EE",
  },
  {
    id: "github",
    name: "GitHub",
    category: "Version Control",
    iconKey: "github",
    accentHex: "#93C5FD",
  },
  {
    id: "security",
    name: "Bug Hunting",
    category: "Cybersecurity",
    iconKey: "security",
    accentHex: "#0EA5E9",
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "Cloud Hosting",
    iconKey: "vercel",
    accentHex: "#CBD5E1",
  },
  {
    id: "custom-rom",
    name: "Custom ROM",
    category: "Android Modding",
    iconKey: "customrom",
    accentHex: "#34D399",
  },
  {
    id: "root-android",
    name: "Root Android",
    category: "System Privilege",
    iconKey: "rootandroid",
    accentHex: "#38BDF8",
  },
  {
    id: "osint",
    name: "OSINT",
    category: "Cyber Intelligence",
    iconKey: "osint",
    accentHex: "#818CF8",
  },
  {
    id: "pentest",
    name: "Pentest",
    category: "Security Testing",
    iconKey: "pentest",
    accentHex: "#22D3EE",
  },
];

export const PROJECTS_LIST: ProjectItem[] = [
  {
    id: "hcdt-interview-pancasila",
    number: "01",
    title: "HCDT Interview — Pancasila",
    subtitle: "Mata Kuliah Pancasila · YouTube",
    category: "Documentary Interview",
    platform: "YouTube",
    description:
      "Project wawancara lapangan HCDT untuk mata kuliah Pendidikan Pancasila, menggali implementasi nilai Pancasila dalam kehidupan sehari-hari.",
    details:
      "Diproduksi sebagai tugas akademik Program Studi PPKn FKIP Universitas Pamulang. Menampilkan format wawancara dokumenter 16:9 yang dipublikasikan melalui YouTube.",
    techStack: ["YouTube", "MK Pancasila", "Video Interview", "HCDT"],
    url: "https://youtu.be/UiROZQNfxYE",
    ctaLabel: "Watch on YouTube",
    youtubeId: "UiROZQNfxYE",
    thumbnailUrl: "https://i.ytimg.com/vi/UiROZQNfxYE/hqdefault.jpg",
    accentColor: "#2563EB",
    gradient:
      "linear-gradient(145deg, rgba(37, 99, 235, 0.28) 0%, rgba(9, 13, 28, 0.96) 65%)",
  },
  {
    id: "educational-animation-pancasila",
    number: "02",
    title: "Educational Animation — Pancasila",
    subtitle: "Mata Kuliah Pancasila · Instagram Reel",
    category: "Educational Motion",
    platform: "Instagram Reel",
    description:
      "Animasi edukasi visual berformat vertikal untuk menyederhanakan konsep nilai kebangsaan pada mata kuliah Pancasila.",
    details:
      "Dirancang agar materi kewarganegaraan mudah dipahami oleh audiens muda melalui storytelling animasi singkat di Instagram Reels.",
    techStack: ["Instagram Reel", "MK Pancasila", "Motion Graphics"],
    url: "https://www.instagram.com/reel/DgUKVRUMnPa/",
    ctaLabel: "Open Instagram Reel",
    emblemUrl: "/assets/ppkn.jpeg",
    accentColor: "#06B6D4",
    gradient:
      "linear-gradient(145deg, rgba(6, 182, 212, 0.28) 0%, rgba(9, 13, 28, 0.96) 65%)",
  },
  {
    id: "educational-animation-agama",
    number: "03",
    title: "Educational Animation — Agama",
    subtitle: "Mata Kuliah Agama · Instagram Reel",
    category: "Educational Motion",
    platform: "Instagram Reel",
    description:
      "Project animasi edukatif bertema nilai keagamaan dan etika karakter untuk tugas HCDT mata kuliah Pendidikan Agama.",
    details:
      "Memadukan latar belakang keilmuan agama dengan media animasi digital modern agar pesan moral tersampaikan secara hangat dan ringkas.",
    techStack: ["Instagram Reel", "MK Agama", "Visual Storytelling"],
    url: "https://www.instagram.com/reel/DgUJMN1Mkoe/",
    ctaLabel: "Open Instagram Reel",
    accentColor: "#4F46E5",
    gradient:
      "linear-gradient(145deg, rgba(79, 70, 229, 0.3) 0%, rgba(9, 13, 28, 0.96) 65%)",
  },
  {
    id: "educational-animation-profesi-keguruan",
    number: "04",
    title: "Educational Animation — Profesi Keguruan",
    subtitle: "Mata Kuliah Profesi Keguruan · Reel",
    category: "Educational Motion",
    platform: "Instagram Reel",
    description:
      "Video animasi pembelajaran yang mengulas peran, etika, dan kompetensi pendidik untuk mata kuliah Profesi Keguruan FKIP.",
    details:
      "Mengemas refleksi profesi guru ke dalam animasi edukasi berdurasi ringkas sebagai bagian dari portofolio akademik di Universitas Pamulang.",
    techStack: ["Instagram Reel", "Profesi Keguruan", "FKIP UNPAM"],
    url: "https://www.instagram.com/reel/DgUHnu6MPxi/",
    ctaLabel: "Open Instagram Reel",
    emblemUrl: "/assets/unpam.jpeg",
    accentColor: "#38BDF8",
    gradient:
      "linear-gradient(145deg, rgba(56, 189, 248, 0.26) 0%, rgba(9, 13, 28, 0.96) 65%)",
  },
  {
    id: "ai-cinematic-portfolio",
    number: "05",
    title: "Interactive 3D Portfolio (Antigravity AI)",
    subtitle: "100% Built with AI Agent Antigravity",
    category: "Web Architecture",
    platform: "Web App",
    description:
      "Website portofolio ini dibangun 100% bersama AI Agent Antigravity menggunakan Next.js 15, TypeScript, Tailwind CSS v4, Three.js WebGL, Framer Motion, dan Lenis.",
    details:
      "Website ini menjadi dokumentasi nyata kolaborasi manusia dan AI Agent Antigravity: mulai dari merancang konsep dark aurora, menyusun komponen WebGL shader & 3D physics lanyard, mengoptimalkan performa React 19, hingga deploy otomatis ke GitHub dan Vercel.",
    techStack: ["Next.js 15", "TypeScript", "Three.js", "Framer Motion", "Tailwind v4"],
    url: "https://github.com/whoiskhuzaifi/portofolio",
    ctaLabel: "View Source on GitHub",
    accentColor: "#3B82F6",
    gradient:
      "linear-gradient(145deg, rgba(59, 130, 246, 0.3) 0%, rgba(9, 13, 28, 0.96) 65%)",
    buildSteps: [
      "Analisis profil asli (Profile.md) dan arsitektur Next.js 15 App Router + TypeScript.",
      "Implementasi shader Aurora WebGL, 3D Tilt Holographic Card, dan 3D Verlet Physics Lanyard.",
      "Penyusunan ChromaGrid spotlight interaktif, BlurText, CountUp, dan macOS Magnifying Dock.",
      "Verifikasi TypeScript (tsc), production build, lalu continuous deployment via GitHub & Vercel.",
    ],
  },
  {
    id: "it-bughunting-lab",
    number: "06",
    title: "IT & Bug Hunting Learning Lab",
    subtitle: "Self-Taught Restart · GitHub",
    category: "Security Exploration",
    platform: "GitHub",
    description:
      "Ruang belajar terbuka untuk mengasah kembali dasar pemrograman web, cara kerja sistem, dan eksplorasi keamanan digital sejak masa kuliah.",
    details:
      "Berawal dari ketertarikan teknologi di tahun 2015 saat 4 SD dan dilanjutkan kembali dari nol saat kuliah, repositori GitHub menjadi catatan progres belajar berkelanjutan.",
    techStack: ["Bug Hunting", "Web Fundamentals", "Git & GitHub"],
    url: "https://github.com/whoiskhuzaifi",
    ctaLabel: "Explore GitHub Profile",
    accentColor: "#6366F1",
    gradient:
      "linear-gradient(145deg, rgba(99, 102, 241, 0.28) 0%, rgba(9, 13, 28, 0.96) 65%)",
  },
  {
    id: "hcdt-guru-hebat-pendidikan-bermartabat",
    number: "07",
    title: "Guru Hebat, Pendidikan Bermartabat",
    subtitle: "HCDT Profesi Keguruan · Kelompok 1 (Ketua)",
    category: "Educational Motion",
    platform: "Instagram Reel",
    description:
      "Project HCDT Mata Kuliah Profesi Keguruan Kelompok 1 yang mengangkat pentingnya kompetensi profesional dan pedagogik guru berlandaskan nilai Pancasila.",
    details:
      "Menjadi guru bukan sekadar menyampaikan materi, tetapi juga membentuk karakter, mengembangkan potensi, dan menginspirasi generasi masa depan secara adaptif terhadap teknologi. Diproduksi bersama Kelompok 1 PPKn FKIP Universitas Pamulang: Utsman Khuzaifi Abdillah (Ketua Kelompok), Carissa Dara Puspita, Fanesya Efrillia, Muhamad Rivhan Al Khadary, Nova Adilla Chandra Wijaya, dan Sarah Tajkhiatuzzahro.",
    techStack: [
      "Instagram Reel",
      "HCDT Profesi Keguruan",
      "Kelompok 1",
      "PPKn UNPAM",
    ],
    url: "https://www.instagram.com/reel/DgWbGWxhcdy/",
    ctaLabel: "Open Instagram Reel",
    emblemUrl: "/assets/ppkn.jpeg",
    accentColor: "#0EA5E9",
    gradient:
      "linear-gradient(145deg, rgba(14, 165, 233, 0.28) 0%, rgba(9, 13, 28, 0.96) 65%)",
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    handle: "@whoiskhuzaifi",
    url: "https://github.com/whoiskhuzaifi",
    iconKey: "github",
  },
  {
    name: "Instagram",
    handle: "@whoiskhuzaifi.js",
    url: "https://www.instagram.com/whoiskhuzaifi.js",
    iconKey: "instagram",
  },
  {
    name: "X / Twitter",
    handle: "@khuzaifi_zevie",
    url: "https://x.com/khuzaifi_zevie",
    iconKey: "x",
  },
  {
    name: "Threads",
    handle: "@whoiskhuzaifi.js",
    url: "https://www.threads.com/@whoiskhuzaifi.js",
    iconKey: "threads",
  },
  {
    name: "Email",
    handle: "khuzaifiiiiganz@gmail.com",
    url: "mailto:khuzaifiiiiganz@gmail.com",
    iconKey: "mail",
  },
];

export const SPECIAL_THANKS_LINES: string[] = [
  "Terima kasih kepada Allah S.W.T atas segala nikmat, kesehatan, dan kesempatan untuk terus belajar.",
  "Terima kasih kepada Ibu Masnah Bin Haji Nimun, ibu kandung tercinta, yang selalu mendukung dari kecil hingga hari ini.",
  "Terima kasih kepada Om Agus Maulana Bin Hj. Nimun dan Tante Yuliana Theressia yang telah membiayai kuliah saya di Universitas Pamulang.",
  "Terima kasih kepada teman-teman semua atas dukungan sejauh ini, dan terima kasih spesial untuk Fanesya Efrillia yang selalu memberi semangat di segala kondisi dalam pembuatan website ini.",
];
