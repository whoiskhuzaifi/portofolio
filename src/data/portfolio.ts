export interface NavLink {
  label: string;
  href: string;
  chapter: string;
}

export interface HeroMetric {
  id: string;
  value: number;
  pad?: number;
  suffix?: string;
  label: string;
  detail: string;
}

export interface ProfileFact {
  code: string;
  label: string;
  value: string;
}

export interface AcademicEmblem {
  id: string;
  title: string;
  subtitle: string;
  logo: string;
  alt: string;
  tag: string;
  code: string;
  detail: string;
}

export interface TimelineChapter {
  id: string;
  index: string;
  era: string;
  title: string;
  description: string;
  statusTag: string;
  signalLabel: string;
}

export interface SkillPillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  iconKey: "cpu" | "shield" | "book";
  tags: string[];
  focusNote: string;
}

export interface ProjectWork {
  id: string;
  code: string;
  title: string;
  course: string;
  platform: "YouTube" | "Instagram Reel";
  description: string;
  url: string;
  youtubeId?: string;
  thumbnailUrl?: string;
  aspectLabel: string;
  formatTag: string;
}

export type TechGroup = "CORE" | "STYLING" | "MOTION & 3D" | "PLATFORM";

export interface TechStackItem {
  name: string;
  category: string;
  group: TechGroup;
  description: string;
  role: string;
  command: string;
}

export interface DevProcessStep {
  step: string;
  title: string;
  phase: string;
}

export interface SocialLink {
  name: string;
  handle: string;
  url: string;
  iconKey: "instagram" | "facebook" | "x" | "threads" | "github";
  tag: string;
}

export const SITE_CONFIG = {
  owner: "Utsman Khuzaifi Abdillah",
  shortName: "KHUZAIFI",
  title: "Utsman Khuzaifi Abdillah — Personal Portfolio.",
  description:
    "Personal portfolio of Utsman Khuzaifi Abdillah, a PPKn student at Universitas Pamulang with an interest in technology, IT, and creative digital experiences.",
  role: "PPKn STUDENT | TECHNOLOGY ENTHUSIAST",
  rotatingRoles: [
    "PPKn STUDENT · UNPAM",
    "TECHNOLOGY ENTHUSIAST",
    "IT & BUG HUNTING EXPLORER",
    "CONTINUOUS LEARNER",
  ],
  quote: "Exploring Knowledge, Technology, and Creativity.",
  location: "Jakarta, Indonesia",
  siteUrl:
    process.env.NEXT_PUBLIC_SITE_URL || "https://portofolio-gamma-gules-59.vercel.app",
  assets: {
    portrait: "/assets/khuzaifi.png",
    unpamLogo: "/assets/unpam.jpeg",
    ppknLogo: "/assets/ppkn.jpeg",
  },
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "About", href: "#about", chapter: "02" },
  { label: "Academic", href: "#education", chapter: "03" },
  { label: "Journey", href: "#journey", chapter: "04" },
  { label: "Skills", href: "#skills", chapter: "05" },
  { label: "Projects", href: "#works", chapter: "06" },
  { label: "Tech Stack", href: "#dev-journal", chapter: "07" },
  { label: "Contact", href: "#contact", chapter: "08" },
];

export const HERO_METRICS: HeroMetric[] = [
  {
    id: "origin-year",
    value: 2015,
    label: "TECH ORIGIN",
    detail: "Awal mengenal IT sejak 4 SD",
  },
  {
    id: "academic-works",
    value: 4,
    pad: 2,
    label: "ACADEMIC WORKS",
    detail: "Video & animasi edukasi",
  },
  {
    id: "tech-modules",
    value: 11,
    pad: 2,
    label: "TECH STACK",
    detail: "Terverifikasi di codebase",
  },
  {
    id: "build-phases",
    value: 9,
    pad: 2,
    label: "BUILD PHASES",
    detail: "Dari audit hingga launch",
  },
];

export const PROFILE_FACTS: ProfileFact[] = [
  { code: "ID.01", label: "Nama", value: "Utsman Khuzaifi Abdillah" },
  { code: "ID.02", label: "Status", value: "Mahasiswa" },
  { code: "ID.03", label: "Universitas", value: "Universitas Pamulang" },
  { code: "ID.04", label: "Fakultas", value: "Fakultas Keguruan dan Ilmu Pendidikan" },
  {
    code: "ID.05",
    label: "Program Studi",
    value: "Pendidikan Pancasila dan Kewarganegaraan (PPKn)",
  },
  { code: "ID.06", label: "Lokasi", value: "Jakarta, Indonesia" },
];

export const ABOUT_PARAGRAPHS: string[] = [
  "Saya merupakan mahasiswa *Pendidikan* *Pancasila* *dan* *Kewarganegaraan* yang memiliki ketertarikan pada dunia *teknologi* *informasi*.",
  "Sejak kelas 4 SD, sekitar tahun *2015*, saya mulai mengenal dan mempelajari dunia teknologi. Setelah lulus SD, perjalanan belajar teknologi saya sempat terhenti.",
  "Ketika memasuki dunia perkuliahan, saya memutuskan untuk *kembali* *mempelajari* *teknologi* dari awal dengan pengetahuan yang masih terbatas.",
  "Meskipun saya mengambil program studi PPKn, saya ingin mengembangkan kemampuan di bidang teknologi sebagai *keahlian* *tambahan*.",
  "Bagi saya, *belajar* merupakan proses yang tidak memiliki batas.",
];

export const ACADEMIC_EMBLEMS: AcademicEmblem[] = [
  {
    id: "unpam",
    title: "Universitas Pamulang",
    subtitle: "Fakultas Keguruan dan Ilmu Pendidikan",
    logo: "/assets/unpam.jpeg",
    alt: "Logo resmi Universitas Pamulang",
    tag: "INSTITUTION",
    code: "ACAD // 01",
    detail: "Identitas resmi perguruan tinggi tempat saya menempuh pendidikan sarjana.",
  },
  {
    id: "ppkn",
    title: "Program Studi PPKn",
    subtitle: "Pendidikan Pancasila dan Kewarganegaraan",
    logo: "/assets/ppkn.jpeg",
    alt: "Logo Program Studi Pendidikan Pancasila dan Kewarganegaraan Universitas Pamulang",
    tag: "DEPARTMENT",
    code: "ACAD // 02",
    detail: "Program studi di bawah naungan FKIP Universitas Pamulang.",
  },
];

export const JOURNEY_CHAPTERS: TimelineChapter[] = [
  {
    id: "beginning",
    index: "01",
    era: "2015",
    title: "2015 — THE BEGINNING",
    description: "Mulai mempelajari teknologi informasi sejak kelas 4 SD.",
    statusTag: "ORIGIN SIGNAL",
    signalLabel: "INIT // ELEMENTARY",
  },
  {
    id: "pause",
    index: "02",
    era: "INTERMISSION",
    title: "THE PAUSE",
    description: "Setelah lulus SD, perjalanan belajar teknologi sempat terhenti.",
    statusTag: "STANDBY MODE",
    signalLabel: "HOLD // PAUSED",
  },
  {
    id: "restart",
    index: "03",
    era: "UNIVERSITY",
    title: "THE RESTART",
    description:
      "Saat memasuki perkuliahan, memutuskan untuk memulai kembali belajar teknologi dari dasar.",
    statusTag: "REBOOT SEQUENCE",
    signalLabel: "SYNC // ACTIVE",
  },
  {
    id: "future",
    index: "04",
    era: "ONWARD",
    title: "THE FUTURE",
    description:
      "Terus mengembangkan kemampuan di bidang teknologi, programming, dan cybersecurity.",
    statusTag: "CONTINUOUS EVOLUTION",
    signalLabel: "NEXT // HORIZON",
  },
];

export const SKILLS_MARQUEE_ITEMS: string[] = [
  "TECHNOLOGY",
  "INFORMATION SYSTEMS",
  "IT & CYBERSECURITY",
  "BUG HUNTING EXPLORATION",
  "RELIGIOUS KNOWLEDGE",
  "PENDIDIKAN PANCASILA & KEWARGANEGARAAN",
  "CONTINUOUS LEARNING",
  "CREATIVE DIGITAL EXPERIENCE",
];

export const SKILL_PILLARS: SkillPillar[] = [
  {
    number: "01",
    title: "TECHNOLOGY",
    subtitle: "DIGITAL FOUNDATION",
    description:
      "Ketertarikan pada teknologi informasi dan perkembangan dunia digital.",
    iconKey: "cpu",
    tags: ["Information Technology", "Digital Ecosystem", "Continuous Learning"],
    focusNote: "Mempelajari dasar-dasar teknologi secara bertahap dan konsisten.",
  },
  {
    number: "02",
    title: "IT & CYBERSECURITY",
    subtitle: "SECURITY EXPLORATION",
    description:
      "Memiliki ketertarikan pada eksplorasi teknologi dan bug hunting serta terus mengembangkan pengetahuan di bidang ini.",
    iconKey: "shield",
    tags: ["Technology Exploration", "Bug Hunting Interest", "Foundational Security"],
    focusNote: "Eksplorasi bertahap untuk memahami cara kerja sistem dan keamanan digital.",
  },
  {
    number: "03",
    title: "RELIGIOUS KNOWLEDGE",
    subtitle: "VALUES & CHARACTER",
    description: "Memiliki latar belakang dan ketertarikan dalam ilmu agama.",
    iconKey: "book",
    tags: ["Religious Studies", "Values & Ethics", "Personal Foundation"],
    focusNote: "Fondasi nilai, etika, dan prinsip yang membimbing perjalanan belajar.",
  },
];

export const SELECTED_PROJECTS: ProjectWork[] = [
  {
    id: "hcdt-interview-pancasila",
    code: "PROJECT 01",
    title: "HCDT INTERVIEW — PANCASILA",
    course: "Mata Kuliah Pancasila",
    platform: "YouTube",
    description: "Project wawancara untuk mata kuliah Pancasila.",
    url: "https://youtu.be/UiROZQNfxYE",
    youtubeId: "UiROZQNfxYE",
    thumbnailUrl: "https://i.ytimg.com/vi/UiROZQNfxYE/hqdefault.jpg",
    aspectLabel: "16:9 VIDEO INTERVIEW",
    formatTag: "DOCUMENTARY INTERVIEW",
  },
  {
    id: "educational-animation-pancasila",
    code: "PROJECT 02",
    title: "EDUCATIONAL ANIMATION — PANCASILA",
    course: "Mata Kuliah Pancasila",
    platform: "Instagram Reel",
    description: "Project animasi edukasi untuk mata kuliah Pancasila.",
    url: "https://www.instagram.com/reel/DgUKVRUMnPa/",
    aspectLabel: "9:16 MOTION REEL",
    formatTag: "EDUCATIONAL ANIMATION",
  },
  {
    id: "educational-animation-agama",
    code: "PROJECT 03",
    title: "EDUCATIONAL ANIMATION — AGAMA",
    course: "Mata Kuliah Agama",
    platform: "Instagram Reel",
    description: "Project animasi edukasi untuk mata kuliah Agama.",
    url: "https://www.instagram.com/reel/DgUJMN1Mkoe/",
    aspectLabel: "9:16 MOTION REEL",
    formatTag: "EDUCATIONAL ANIMATION",
  },
  {
    id: "educational-animation-profesi-keguruan",
    code: "PROJECT 04",
    title: "EDUCATIONAL ANIMATION — PROFESI KEGURUAN",
    course: "Mata Kuliah Profesi Keguruan",
    platform: "Instagram Reel",
    description: "Project animasi edukasi untuk mata kuliah Profesi Keguruan.",
    url: "https://www.instagram.com/reel/DgUHnu6MPxi/",
    aspectLabel: "9:16 MOTION REEL",
    formatTag: "EDUCATIONAL ANIMATION",
  },
];

export const TECH_STACK_JOURNAL: TechStackItem[] = [
  {
    name: "NEXT.JS",
    category: "Framework",
    group: "CORE",
    description: "Framework React untuk membangun struktur dan halaman website.",
    role: "App Router, SEO Metadata, Image Optimization",
    command: "next build // Next.js 15 App Router",
  },
  {
    name: "REACT",
    category: "UI Library",
    group: "CORE",
    description: "Library untuk membangun antarmuka menggunakan komponen.",
    role: "Modular Interactive UI Architecture (React 19)",
    command: "react@19 // Interactive Component Tree",
  },
  {
    name: "TYPESCRIPT",
    category: "Language",
    group: "CORE",
    description: "Bahasa pemrograman untuk memberikan sistem tipe pada kode JavaScript.",
    role: "Strict Type Safety across Components & Data",
    command: "tsc --noEmit // Strict Type Verification",
  },
  {
    name: "TAILWIND CSS",
    category: "Styling Engine",
    group: "STYLING",
    description: "Framework CSS untuk mengatur tampilan website.",
    role: "Tailwind CSS v4 Design System & Responsive Layout",
    command: '@import "tailwindcss"; // Utility Design System',
  },
  {
    name: "DAISYUI 5",
    category: "UI Components",
    group: "STYLING",
    description:
      "Component library berbasis Tailwind CSS untuk membangun elemen antarmuka dan custom theme oled-aurora.",
    role: "OLED Aurora Theme, Liquid Glass Navbar, Cards, Stats, Timeline, Modals & Dock",
    command: '@plugin "daisyui"; // DaisyUI 5 OLED Aurora Theme',
  },
  {
    name: "GSAP",
    category: "Motion Engine",
    group: "MOTION & 3D",
    description:
      "Library untuk mengembangkan animasi kompleks dan scroll-triggered animation.",
    role: "Timeline Choreography, ScrollTrigger & Horizontal Timeline",
    command: "gsap.registerPlugin(ScrollTrigger) // Cinema Motion",
  },
  {
    name: "FRAMER MOTION",
    category: "Interaction",
    group: "MOTION & 3D",
    description: "Library untuk animasi antarmuka dan interaksi.",
    role: "Interactive Cards, Transitions & BlurText Reveals",
    command: "<MotionConfig reducedMotion=\"user\" />",
  },
  {
    name: "THREE.JS",
    category: "WebGL 3D",
    group: "MOTION & 3D",
    description: "Library JavaScript untuk menampilkan visual 3D di browser.",
    role: "Atmospheric Electric Blue & Cyan Aurora Particles & Orbital Depth Field",
    command: "new THREE.WebGLRenderer({ alpha: true })",
  },
  {
    name: "LENIS",
    category: "Smooth Scroll",
    group: "MOTION & 3D",
    description: "Library untuk pengalaman smooth scrolling.",
    role: "Frame-Locked Smooth Scrolling Synced with GSAP Ticker",
    command: "new Lenis({ lerp: 0.09, smoothWheel: true })",
  },
  {
    name: "ANTIGRAVITY + GEMINI",
    category: "AI Engineering",
    group: "PLATFORM",
    description:
      "Digunakan sebagai lingkungan pengembangan dan AI coding assistant untuk membantu menyusun, mengembangkan, dan memperbaiki kode.",
    role: "Architecture, Redesign, Implementation, Testing & Deployment",
    command: "antigravity // AI-Assisted Full-Stack Workflow",
  },
  {
    name: "VERCEL",
    category: "Deployment",
    group: "PLATFORM",
    description: "Digunakan sebagai platform deployment website.",
    role: "Global Edge Hosting & Continuous Git Deployment",
    command: "vercel deploy --prod // Global Edge Network",
  },
];

export const DEV_PROCESS_STEPS: DevProcessStep[] = [
  { step: "01", title: "Menyiapkan repository GitHub.", phase: "SETUP" },
  { step: "02", title: "Menganalisis struktur project.", phase: "AUDIT" },
  { step: "03", title: "Menentukan konsep desain.", phase: "DESIGN" },
  { step: "04", title: "Menyiapkan aset visual.", phase: "ASSETS" },
  { step: "05", title: "Mengembangkan komponen website.", phase: "BUILD" },
  { step: "06", title: "Mengimplementasikan animasi.", phase: "MOTION" },
  { step: "07", title: "Melakukan testing.", phase: "QA" },
  { step: "08", title: "Menghubungkan repository dengan Vercel.", phase: "INTEGRATE" },
  { step: "09", title: "Melakukan deployment.", phase: "LAUNCH" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "Instagram",
    handle: "@whoiskhuzaifi.js",
    url: "https://www.instagram.com/whoiskhuzaifi.js",
    iconKey: "instagram",
    tag: "VISUAL & REELS",
  },
  {
    name: "Facebook",
    handle: "utsman.abdillah.3",
    url: "https://www.facebook.com/utsman.abdillah.3",
    iconKey: "facebook",
    tag: "COMMUNITY",
  },
  {
    name: "X / Twitter",
    handle: "@khuzaifi_zevie",
    url: "https://x.com/khuzaifi_zevie",
    iconKey: "x",
    tag: "THOUGHTS & TECH",
  },
  {
    name: "Threads",
    handle: "@whoiskhuzaifi.js",
    url: "https://www.threads.com/@whoiskhuzaifi.js",
    iconKey: "threads",
    tag: "CONVERSATIONS",
  },
  {
    name: "GitHub",
    handle: "whoiskhuzaifi",
    url: "https://github.com/whoiskhuzaifi",
    iconKey: "github",
    tag: "CODE & REPOS",
  },
];

export const SPECIAL_THANKS_PARAGRAPHS: string[] = [
  "Terima kasih untuk semuanya yang telah mendukung saya selama ini.",
  "Terima kasih kepada Allah SWT yang telah memberikan kesempatan dan kekuatan untuk terus belajar.",
  "Terima kasih kepada ibu saya, Ibu Masnah, yang telah mendukung saya sejak kecil hingga saat ini.",
  "Terima kasih kepada Om Agus Maulana dan Tante Yuliana yang telah membantu membiayai pendidikan saya di Universitas Pamulang.",
  "Terima kasih kepada teman-teman yang telah memberikan dukungan selama perjalanan ini.",
  "Dan terima kasih kepada Fanesya yang selalu memberikan dukungan dan semangat dalam proses pembuatan website ini.",
];
