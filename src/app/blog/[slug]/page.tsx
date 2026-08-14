import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { blogPosts, getBlogPost } from "@/content/blog";
import { articleJsonLd, pageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return { title: "Article" };
  return pageMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: `/blog/${post.slug}`,
    ogType: "article",
  });
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${value}T00:00:00`));
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <>
      <JsonLd
        data={articleJsonLd({
          title: post.title,
          description: post.excerpt,
          path: `/blog/${post.slug}`,
          author: post.author,
          publishedAt: post.publishedAt,
        })}
      />
      <PageHero
        eyebrow={post.category}
        title={post.title}
        description={post.excerpt}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
      <Section tone="white">
        <article className="mx-auto max-w-3xl">
          <p className="text-sm text-muted">
            {post.author} · {formatDate(post.publishedAt)} · {post.readingTime}
          </p>
          <div className="mt-8 space-y-5">
            {post.content.map((block, index) => {
              if (block.type === "h2") {
                return (
                  <h2
                    key={`${block.text}-${index}`}
                    className="font-display text-2xl font-semibold text-ink"
                  >
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "ul") {
                return (
                  <ul
                    key={`list-${index}`}
                    className="list-disc space-y-2 pl-5 text-sm leading-7 text-muted"
                  >
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={`p-${index}`} className="leading-8 text-muted">
                  {block.text}
                </p>
              );
            })}
          </div>
          <ul className="mt-10 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-ice px-3 py-1 text-xs font-medium text-navy"
              >
                {tag}
              </li>
            ))}
          </ul>
        </article>
      </Section>
    </>
  );
}
