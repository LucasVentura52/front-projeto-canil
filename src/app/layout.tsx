import { site } from "@/config/site";

export const metadata = {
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
    <html lang="pt-BR" className="antialiased">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
