import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://maxxweb.in";
const instagramUrl = "https://www.instagram.com/maxweb.in/";
const logoUrl = `${siteUrl}/favicon.svg`;
const logoPng = `${siteUrl}/images/logo.png`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "MAXXWEB",
      alternateName: ["MAXWEB", "MAXXWEB India"],
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: logoUrl,
        width: 64,
        height: 64,
      },
      sameAs: [instagramUrl],
      description:
        "MAXXWEB designs and develops modern websites and brand experiences for businesses in India.",
      areaServed: "IN",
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
    "MAXXWEB designs and develops modern, mobile-friendly websites and brand experiences for businesses. Website design, development and branding starting at ₹6,000 with a free one-year warranty.",
  keywords: [
    "MAXXWEB",
    "MAXXWEB India",
    "MAXXWEB website design",
    "MAXXWEB website development",
    "MAXXWEB branding",
    "website design India",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/images/logo.png", type: "image/png", sizes: "48x48" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/favicon.svg", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "MAXXWEB",
    title: "MAXXWEB | Website Design, Development & Branding",
    description:
      "Modern, mobile-friendly websites and brand experiences for businesses. Explore MAXXWEB's work and digital services.",
    images: [{ url: logoPng, alt: "MAXXWEB logo" }],
  },
  twitter: {
    card: "summary",
    title: "MAXXWEB | Website Design, Development & Branding",
    description:
      "Modern, mobile-friendly websites and brand experiences for businesses.",
    images: [logoPng],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" sizes="any" />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" href="/images/logo.png" type="image/png" sizes="48x48" />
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
