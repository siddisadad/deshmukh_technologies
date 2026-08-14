import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import { projects } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return { title: "Project" };
  return pageMetadata({
    title: `${project.title} — Representative Solution`,
    description: project.description,
    path: `/projects/${project.slug}`,
  });
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <>
      <PageHero
        eyebrow="Representative Solution"
        title={project.title}
        description={project.description}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ]}
      />
      <Section tone="white">
        <p className="mb-8 max-w-3xl text-sm leading-7 text-muted">
          This is a representative solution design. It illustrates how we would
          approach this class of product. It is not a published client case
          study or a claim about a named customer&apos;s results.
        </p>
        <div className="overflow-hidden rounded-[2rem] border border-mist">
          <ProjectVisual
            accent={project.accent}
            title={project.title}
            visual={project.visual}
          />
        </div>
        <div className="mt-12 grid gap-10 lg:grid-cols-3">
          <article className="lg:col-span-2">
            <h2 className="font-display text-2xl font-semibold text-ink">
              Overview
            </h2>
            <p className="mt-4 leading-8 text-muted">{project.summary}</p>
            <h3 className="mt-10 font-display text-xl font-semibold text-ink">
              The challenge
            </h3>
            <p className="mt-3 leading-8 text-muted">{project.challenge}</p>
            <h3 className="mt-10 font-display text-xl font-semibold text-ink">
              The designed approach
            </h3>
            <p className="mt-3 leading-8 text-muted">{project.outcome}</p>
          </article>
          <aside className="rounded-[1.6rem] border border-mist bg-ice p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-600">
              Technologies used
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-white px-3 py-1 text-sm font-medium text-navy"
                >
                  {tech}
                </span>
              ))}
            </div>
            <div className="mt-8">
              <Button href="/contact" variant="light" className="w-full">
                Start a similar project
              </Button>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
