import type { MetadataRoute } from "next";

const routes = [
  "",
  "/about",
  "/services",
  "/solutions",
  "/industries",
  "/projects",
  "/contact",
  "/team",
  "/careers",
  "/blog",
  "/faqs",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `https://deshmukh.tech${route}`,
    lastModified: new Date("2026-08-14"),
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
