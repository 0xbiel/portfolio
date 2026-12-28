import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const description =
  "Biel Oliver, Computer Engineering and Business Administration student at UPV. Building native macOS apps, graphics software, and tools for racing hardware.";

export const metadata: Metadata = {
  metadataBase: new URL("https://biel.codes"),
  title: "Biel Oliver (0xbiel) | Portfolio",
  description,
  authors: [{ name: "Biel Oliver", url: "https://biel.codes" }],
  creator: "Biel Oliver",
  keywords: [
    "Biel Oliver",
    "0xbiel",
    "armGT",
    "RouteSwitch",
    "Kerbform",
    "Palladium",
    "UPV",
    "macOS",
    "Swift",
    "TypeScript",
    "software developer",
  ],
  alternates: {
    canonical: "https://biel.codes",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Biel Oliver (0xbiel) | Portfolio",
    description,
    url: "https://biel.codes",
    siteName: "0xbiel",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Biel Oliver (0xbiel) | Portfolio",
    description,
    creator: "@0xbiel",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://biel.codes/#person",
      name: "Biel Oliver",
      alternateName: "0xbiel",
      url: "https://biel.codes",
      image: "https://biel.codes/images/about-portrait.jpg",
      description,
      jobTitle: "Computer Engineering and Business Administration Student",
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Universitat Politècnica de València",
      },
      knowsAbout: [
        "macOS development",
        "Swift",
        "C",
        "TypeScript",
        "Next.js",
        "AI systems",
        "USB HID",
        "Force feedback",
      ],
      sameAs: [
        "https://www.linkedin.com/in/bieloliver/",
        "https://github.com/0xbiel",
        "https://x.com/0xbiel",
        "https://dune.com/0xbiel",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://biel.codes/#website",
      url: "https://biel.codes",
      name: "Biel Oliver",
      alternateName: ["0xbiel", "biel.codes"],
      publisher: { "@id": "https://biel.codes/#person" },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
