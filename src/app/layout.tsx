import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { site } from "@/config/site";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.fullName} - Adoção Responsável de Cães`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: ["canil", "adoção", "cães", "pets", "resgate animal", "adoção responsável"],
  authors: [{ name: site.fullName }],
  creator: site.fullName,
  publisher: site.fullName,
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: site.url,
    siteName: site.fullName,
    title: `${site.fullName} - Adoção Responsável de Cães`,
    description: site.description,
    images: [
      {
        url: "https://images.unsplash.com/photo-1601758124510-52d02ddb7cbd?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: site.fullName,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.fullName} - Adoção Responsável`,
    description: site.description,
  },
  alternates: {
    canonical: site.url,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
