import type { Metadata, Viewport } from "next";
import { Archivo, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { brand } from "@/lib/brand";

const display = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(brand.url),
  title: {
    default: `${brand.name} — ${brand.token}`,
    template: `%s — ${brand.name}`,
  },
  description: brand.tagline,
  icons: { icon: brand.logo },
  openGraph: {
    title: `${brand.name} — ${brand.token}`,
    description: brand.tagline,
    type: "website",
    images: [brand.coin],
  },
  twitter: {
    card: "summary_large_image",
    title: `${brand.name} — ${brand.token}`,
    description: brand.tagline,
  },
};

export const viewport: Viewport = {
  themeColor: "#050607",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="font-body bg-ink text-silver">{children}</body>
    </html>
  );
}
