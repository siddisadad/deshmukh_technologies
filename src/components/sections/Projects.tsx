import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectVisual } from "@/components/visuals/ProjectVisual";
import { projects } from "@/lib/data";

export function Projects({
  limit,
  heading = true,
}: {
  limit?: number;
  heading?: boolean;
}) {
  const items = limit ? projects.slice(0, limit) : projects;

  return (
    <Section id="projects" tone="ice">
      {heading ? (
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Selected work"
            title="Selected work"
            description="Representative solution designs that show how we approach product, engineering, and support. They are not published client case studies."
            className="mb-12 lg:mb-16"
          />
        </Reveal>
      ) : null}
      <div className="grid gap-6 lg:grid-cols-2">
        {items.map((project, index) => (
          <Reveal key={project.slug} delay={index * 80}>
            <article className="card-hover overflow-hidden rounded-[1.8rem] border border-mist bg-white shadow-[0_20px_50px_-36px_rgba(6,16,31,0.55)]">
              <div className="aspect-[16/10] overflow-hidden bg-navy">
                <ProjectVisual
                  accent={project.accent}
                  title={project.title}
                  visual={project.visual}
                />
              </div>
              <div className="p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-600">
                  Representative Solution
                </p>
                <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                  {project.category}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-ice px-3 py-1 text-xs font-medium text-navy"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-navy"
                >
                  View solution
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
