import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined)
  || (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined)
  || "https://clusteresdepuebla.mx";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Clústeres de Puebla — Directorio del ecosistema",
    template: "%s · Clústeres de Puebla",
  },
  description:
    "Directorio oficial de los 22 clústeres del ecosistema productivo del Estado de Puebla. Conoce su razón social, ubicación, contactos y postula a colaborar.",
  keywords: [
    "Clústeres de Puebla",
    "Clúster por Puebla",
    "ecosistema industrial Puebla",
    "SEDETRA",
    "directorio empresarial Puebla",
    "clusters Puebla",
    "innovación Puebla",
  ],
  authors: [{ name: "Clúster por Puebla" }],
  creator: "Clúster por Puebla",
  publisher: "Clúster por Puebla",
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: "Clústeres de Puebla",
    title: "Clústeres de Puebla — Directorio del ecosistema",
    description:
      "Directorio oficial de los 22 clústeres del ecosistema productivo del Estado de Puebla.",
    images: [
      {
        url: "/og-ecosistema.jpg",
        width: 1200,
        height: 630,
        alt: "Consejo del Ecosistema de Clústeres de Puebla",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Clústeres de Puebla — Directorio del ecosistema",
    description:
      "Directorio oficial de los 22 clústeres del ecosistema productivo del Estado de Puebla.",
    images: ["/og-ecosistema.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/logo-clusters-puebla.jpg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
