import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { posts } from "@/lib/data";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on product engineering, architecture, and applied AI from Deshmukh Technologies.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Notes from the studio."
        description="Short essays on how we think about software. These articles are placeholders and can be replaced with a CMS later."
      />
      <Section tone="white">
        <div className="grid gap-5 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="rounded-[1.6rem] border border-mist bg-ice p-7"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-600">
                {post.category} · {post.date}
              </p>
              <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
                {post.title}
              </h2>
              <p className="mt-3 text-sm leading-7 text-muted">{post.excerpt}</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
