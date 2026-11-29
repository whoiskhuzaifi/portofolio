import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SITE_CONFIG, SOCIAL_LINKS } from "@/data/portfolio";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
  variable: "--font-playfair",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#09090B",
  colorScheme: "dark",
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: SITE_CONFIG.title,
    template: "%s | Utsman Khuzaifi Abdillah",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Utsman Khuzaifi Abdillah",
    "Portofolio",
    "Universitas Pamulang",
    "PPKn",
    "FKIP UNPAM",
    "IT & Bug Hunting",
    "Next.js Portfolio",
    "Three.js",
    "Interactive 3D Portfolio",
  ],
  authors: [{ name: SITE_CONFIG.owner, url: SITE_CONFIG.siteUrl }],
  creator: SITE_CONFIG.owner,
  publisher: SITE_CONFIG.owner,
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.title,
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    images: [
      {
        url: "/assets/khuzaifi.png",
        alt: "Utsman Khuzaifi Abdillah — Portofolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.description,
    creator: "@khuzaifi_zevie",
    images: ["/assets/khuzaifi.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [{ url: "/assets/unpam.jpeg", type: "image/jpeg" }],
    apple: "/assets/unpam.jpeg",
  },
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: SITE_CONFIG.siteUrl,
  },
  category: "portfolio",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_CONFIG.siteUrl}/#person`,
      name: SITE_CONFIG.owner,
      url: SITE_CONFIG.siteUrl,
      image: `${SITE_CONFIG.siteUrl}/assets/khuzaifi.png`,
      description: SITE_CONFIG.description,
      email: `mailto:${SITE_CONFIG.email}`,
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: SITE_CONFIG.university,
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jakarta Barat",
        addressRegion: "DKI Jakarta",
        addressCountry: "ID",
      },
      sameAs: SOCIAL_LINKS.filter((s) => s.url.startsWith("http")).map(
        (s) => s.url
      ),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_CONFIG.siteUrl}/#website`,
      url: SITE_CONFIG.siteUrl,
      name: SITE_CONFIG.title,
      description: SITE_CONFIG.description,
      publisher: { "@id": `${SITE_CONFIG.siteUrl}/#person` },
      inLanguage: "id-ID",
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_CONFIG.siteUrl}/#profilepage`,
      url: SITE_CONFIG.siteUrl,
      name: SITE_CONFIG.title,
      isPartOf: { "@id": `${SITE_CONFIG.siteUrl}/#website` },
      about: { "@id": `${SITE_CONFIG.siteUrl}/#person` },
      mainEntity: { "@id": `${SITE_CONFIG.siteUrl}/#person` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-theme="midnight-aurora"
      className={`${inter.variable} ${playfair.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <link
          rel="alternate"
          type="text/plain"
          href="/llms.txt"
          title="LLM-readable portfolio profile"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased selection:bg-blue-600 selection:text-white">
        <a
          href="#main-content"
          className="btn btn-primary btn-sm sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] rounded-full text-xs"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
