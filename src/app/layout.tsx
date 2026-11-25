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
  "Biel Oliver, Computer Engineering and Business Administration student at UPV. Building macOS software, AI systems, and web tools.";

export const metadata: Metadata = {
  metadataBase: new URL("https://biel.codes"),
  title: "0xbiel | Portfolio",
  description,
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "0xbiel | Portfolio",
    description,
    url: "https://biel.codes",
    siteName: "0xbiel",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "0xbiel | Portfolio",
    description,
    creator: "@0xbiel",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
