import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { LocaleProvider } from "../components/LocaleProvider";
import "./globals.css";
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "KoFinance | SACCO Management System",
  description: "Smart SACCO management for Ethiopian cooperatives. Modern, secure, and easy to use.",
  openGraph: {
    title: "KoFinance | SACCO Management System",
    description: "Smart SACCO management for Ethiopian cooperatives. Modern, secure, and easy to use.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
    siteName: "KoFinance",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "KoFinance",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KoFinance | SACCO Management System",
    description: "Smart SACCO management for Ethiopian cooperatives.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} font-sans`} suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+Ethiopic:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "KoFinance",
          "url": process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
          "logo": `${process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"}/og-image.png`,
          "sameAs": []
        }) }} />
      </head>
      <body className="min-h-screen bg-background text-foreground">
        <LocaleProvider>
          {children}
        </LocaleProvider>
      </body>
    </html>
  );
}
