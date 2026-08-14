import type { Metadata } from "next";
import { company } from "@/lib/data";
import { getSiteUrl } from "@/lib/site";
import { formatPhoneE164 } from "@/lib/utils";

export function pageMetadata({
  title,
  description,
  path,
  ogType = "website",
}: {
  title: string;
  description: string;
  path: string;
  ogType?: "website" | "article";
}): Metadata {
  const url = `${getSiteUrl()}${path === "/" ? "" : path}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: company.name,
      type: ogType,
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    legalName: company.legalName,
    url: getSiteUrl(),
    email: company.email,
    telephone: formatPhoneE164(company.phone),
    founder: {
      "@type": "Person",
      name: company.founder,
      email: company.founderEmail,
    },
    description:
      "A technology studio providing software development, websites, mobile apps, cloud, automation, and digital transformation services.",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Degloor",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    sameAs: company.socials.map((item) => item.href),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: company.name,
    url: getSiteUrl(),
    publisher: {
      "@type": "Organization",
      name: company.legalName,
    },
    inLanguage: "en-IN",
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${getSiteUrl()}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function serviceJsonLd(
  services: Array<{ name: string; description: string; path: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: services.map((service, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Service",
        name: service.name,
        description: service.description,
        url: `${getSiteUrl()}${service.path}`,
        provider: {
          "@type": "Organization",
          name: company.legalName,
        },
      },
    })),
  };
}

export function articleJsonLd(article: {
  title: string;
  description: string;
  path: string;
  author: string;
  publishedAt: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    url: `${getSiteUrl()}${article.path}`,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    author: {
      "@type": "Person",
      name: article.author,
    },
    publisher: {
      "@type": "Organization",
      name: company.legalName,
      url: getSiteUrl(),
    },
    mainEntityOfPage: `${getSiteUrl()}${article.path}`,
  };
}
