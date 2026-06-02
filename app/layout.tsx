import type { Metadata } from "next";
import { Syne, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: "Ramiro Huaman Acosta | Backend Developer",
  description:
    "Desarrollador Backend Junior especializado en Java, Spring Boot y microservicios. Lima, Perú.",
  keywords: [
    "Backend Developer",
    "Java",
    "Spring Boot",
    "Lima",
    "Peru",
    "Developer",
  ],
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  authors: [{ name: "Ramiro Huaman Acosta" }],
  openGraph: {
    title: "Ramiro Huaman Acosta | Backend Developer",
    description: "Java · Spring Boot · Microservicios · APIs REST",
    url: siteUrl,
    siteName: "Ramiro Huaman Portfolio",
    locale: "es_PE",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ramiro Huaman Acosta | Backend Developer",
    description: "Java · Spring Boot · Microservicios · APIs REST",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${syne.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
