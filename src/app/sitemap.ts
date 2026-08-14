import type { MetadataRoute } from "next";
import { blogPosts } from "@/content/blog";
import { careerRoles } from "@/content/careers";
import { projects } from "@/lib/data";
import { getSiteUrl } from "@/lib/site";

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
  const base = getSiteUrl();
  const lastModified = new Date("2026-08-14");

  const staticRoutes = routes.map((route) => ({
    url: `${base}${route}`,
    lastModified,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  })) satisfies MetadataRoute.Sitemap;

  const projectRoutes = projects.map((project) => ({
    url: `${base}/projects/${project.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const blogRoutes = blogPosts.map((post) => ({
    url: `${base}/blog/${post.slug}`,
    lastModified: new Date(post.publishedAt),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const careerRoutes = careerRoles.map((role) => ({
    url: `${base}/careers/${role.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.5,
  }));

  return [...staticRoutes, ...projectRoutes, ...blogRoutes, ...careerRoutes];
}
