import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { blogPosts } from "@/content/blog";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Blog",
  description:
    "Notes on product engineering, architecture, and applied AI from Deshmukh Technologies.",
  path: "/blog",
});

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${value}T00:00:00`));
}

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Notes from the studio."
        description="Short essays on architecture, product, and applied AI — written from delivery work, not as a content mill."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ]}
      />
      <Section tone="white">
        <div className="grid gap-5 lg:grid-cols-3">
          {blogPosts.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col rounded-[1.6rem] border border-mist bg-ice p-7"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-600">
                {post.category} · {formatDate(post.publishedAt)}
              </p>
              <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:text-navy-600"
                >
                  {post.title}
                </Link>
              </h2>
              <p className="mt-3 flex-1 text-sm leading-7 text-muted">
                {post.excerpt}
              </p>
              <p className="mt-4 text-xs font-medium text-muted">
                {post.author} · {post.readingTime}
              </p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
