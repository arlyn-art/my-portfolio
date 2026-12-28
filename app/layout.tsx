import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/partials/Navbar";
import Footer from "@/components/partials/Footer";
import "./globals.css";
import { Suspense } from "react";
import FloatingAssistant from "@/components/FloatingAssistant";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://arlynarta.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Arlyn Arta Pradipa | Full Stack Developer Jakarta",
    template: "%s | Arlyn Arta Pradipa",
  },
  description:
    "Full Stack Developer Jakarta berpengalaman 4+ tahun (Laravel, Next.js, React, Flutter). Terbuka untuk proyek freelance, pembuatan website & full-time.",
  keywords: [
    "Arlyn Arta Pradipa",
    "Full Stack Developer",
    "Full Stack Developer Jakarta",
    "Web Programmer Indonesia",
    "Jasa Pembuatan Website Laravel",
    "Next.js Developer",
    "React Developer",
    "Mobile Developer Flutter",
    "Portfolio Programmer",
  ],
  authors: [{ name: "Arlyn Arta Pradipa", url: siteUrl }],
  creator: "Arlyn Arta Pradipa",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    siteName: "Arlyn Arta Pradipa Portfolio",
    title: "Arlyn Arta Pradipa | Full Stack Developer Jakarta",
    description:
      "Full Stack Developer berbasis di Jakarta. Lihat karya, live demo interaktif, proyek web Laravel & Next.js, serta cetak biru sistem.",
    images: [
      {
        url: "/assets/images/og-image.jpg?v=2",
        width: 1200,
        height: 630,
        alt: "Arlyn Arta Pradipa - Full Stack Developer Jakarta",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Arlyn Arta Pradipa | Full Stack Developer Jakarta",
    description:
      "Portfolio resmi Arlyn Arta Pradipa, Full Stack Developer (Laravel, Next.js, React, Flutter).",
    images: ["/assets/images/og-image.jpg?v=2"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/assets/images/foto-profile.jpg",
    shortcut: "/assets/images/foto-profile.jpg",
    apple: "/assets/images/foto-profile.jpg",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profilepage`,
      url: siteUrl,
      name: "Arlyn Arta Pradipa | Full Stack Developer Jakarta",
      mainEntity: {
        "@id": `${siteUrl}/#person`,
      },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Arlyn Arta Pradipa",
      alternateName: ["Arlyn Arta", "Arta"],
      jobTitle: "Full Stack Software Developer",
      url: siteUrl,
      image: `${siteUrl}/assets/images/foto-profile.jpg`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jakarta Selatan",
        addressRegion: "DKI Jakarta",
        addressCountry: "ID",
      },
      sameAs: [
        "https://www.linkedin.com/in/arlyn-arta-pradipa-6b8102152/",
        "https://github.com/arlyn-art",
        // Tambahkan URL profil Projects.co.id kamu di sini jika ada
      ],
      knowsAbout: [
        "Laravel",
        "Next.js",
        "React",
        "TypeScript",
        "Vue.js",
        "Tailwind CSS",
        "Flutter",
        "RESTful API",
        "MySQL",
        "Full Stack Web Development",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-slate-950 text-white flex flex-col min-h-screen antialiased">
        <FloatingAssistant />
        <Suspense
          fallback={<div className="h-20 bg-white border-b border-slate-200" />}
        >
          <Navbar />
        </Suspense>
        <main className="grow pt-20">{children}</main>
        <Footer />
      </body>
    </html>
  );
}