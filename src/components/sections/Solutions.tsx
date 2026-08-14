import { Reveal } from "@/components/animations/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { solutions } from "@/lib/data";

export function Solutions({ heading = true }: { heading?: boolean }) {
  return (
    <Section id="solutions" tone="white">
      {heading ? (
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Platforms & products"
            title="Solutions Built Around Your Business"
            description="Proven product patterns, engineered to match the workflows, data, and growth path of your organization."
            className="mb-12 lg:mb-16"
          />
        </Reveal>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {solutions.map((solution, index) => (
          <Reveal key={solution.slug} delay={index * 50}>
            <article
              id={solution.slug}
              className="card-hover h-full scroll-mt-28 rounded-3xl border border-mist bg-ice p-6"
            >
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-white text-navy shadow-sm">
                <Icon name={solution.icon} />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                {solution.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {solution.description}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
