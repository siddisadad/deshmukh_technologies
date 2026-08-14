import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { Analytics } from "@/components/analytics/Analytics";
import { JsonLd } from "@/components/seo/JsonLd";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileDock } from "@/components/layout/MobileDock";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { company } from "@/lib/data";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const viewport = {
  themeColor: "#06101f",
  width: "device-width",
  initialScale: 1,
};

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-icon",
  },
  title: {
    default: "Deshmukh Technologies | Digital Solutions Studio",
    template: "%s | Deshmukh Technologies",
  },
  description:
    "Deshmukh Technologies builds software, modern websites, mobile applications, cloud platforms, and intelligent digital solutions for growing businesses.",
  keywords: [
    "software development",
    "website development",
    "mobile applications",
    "cloud solutions",
    "UI/UX design",
    "digital transformation",
    "Deshmukh Technologies",
    "Degloor",
  ],
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title: "Deshmukh Technologies",
    description:
      "Transforming ideas into powerful digital solutions for startups, growing companies, and enterprises.",
    url: siteUrl,
    siteName: "Deshmukh Technologies",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Deshmukh Technologies",
    description:
      "Software, web, mobile, cloud, and AI solutions for modern businesses.",
  },
  robots: {
    index: true,
    follow: true,
  },
  authors: [{ name: company.founder }],
  creator: company.legalName,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      className={`${inter.variable} ${outfit.variable} h-full`}
    >
      <body className="flex min-h-full flex-col antialiased">
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <ScrollProgress />
        <main id="main" className="flex-1 pb-20 xl:pb-0">
          {children}
        </main>
        <Footer />
        <MobileDock />
        <Analytics />
      </body>
    </html>
  );
}
