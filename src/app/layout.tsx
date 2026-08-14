import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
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

export const metadata: Metadata = {
  metadataBase: new URL("https://deshmukh.tech"),
  icons: {
    icon: "/favicon.svg",
  },
  title: {
    default: "Deshmukh Technologies | Digital Solutions Studio",
    template: "%s | Deshmukh Technologies",
  },
  description:
    "Deshmukh Technologies builds scalable software, modern websites, mobile applications, cloud platforms, and intelligent digital solutions for growing businesses.",
  keywords: [
    "software development",
    "website development",
    "mobile applications",
    "cloud solutions",
    "UI/UX design",
    "digital transformation",
    "Deshmukh Technologies",
  ],
  openGraph: {
    title: "Deshmukh Technologies",
    description:
      "Transforming ideas into powerful digital solutions for startups, growing companies, and enterprises.",
    url: "https://deshmukh.tech",
    siteName: "Deshmukh Technologies",
    type: "website",
    locale: "en_US",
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
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Deshmukh Technologies",
  url: "https://deshmukh.tech",
  description:
    "A technology studio providing software development, websites, mobile apps, cloud, automation, and digital transformation services.",
  email: "hello@deshmukh.tech",
  telephone: "+1-415-555-0184",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Floor 12, Pacific Innovation Hub",
    addressLocality: "San Francisco",
    addressRegion: "CA",
    postalCode: "94105",
    addressCountry: "US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
