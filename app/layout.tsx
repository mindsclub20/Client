import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://maxxweb.in";
const instagramUrl = "https://www.instagram.com/maxweb.in/";
const logoUrl = `${siteUrl}/images/logo.svg`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "MAXXWEB",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: logoUrl,
      },
      sameAs: [instagramUrl],
      description:
        "MAXXWEB designs and develops modern websites and brand experiences for businesses.",
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "MAXXWEB",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      inLanguage: "en",
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "MAXXWEB | Website Design, Development & Branding",
  description:
    "MAXXWEB designs and develops modern, mobile-friendly websites and brand experiences for businesses. Explore our work, website concepts and digital services.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/images/logo.svg", type: "image/svg+xml" },
      { url: "/images/logo.png", type: "image/png" },
    ],
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "MAXXWEB",
    title: "MAXXWEB | Website Design, Development & Branding",
    description:
      "Modern, mobile-friendly websites and brand experiences for businesses. Explore MAXXWEB's work and digital services.",
  },
  twitter: {
    card: "summary",
    title: "MAXXWEB | Website Design, Development & Branding",
    description:
      "Modern, mobile-friendly websites and brand experiences for businesses.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Manrope:wght@400;500;700&display=swap" rel="stylesheet" />
        <link rel="stylesheet" href="/css/style.css" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
