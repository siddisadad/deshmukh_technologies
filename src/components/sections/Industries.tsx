import { Reveal } from "@/components/animations/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { industries } from "@/lib/data";

export function Industries({ heading = true }: { heading?: boolean }) {
  return (
    <Section id="industries" tone="ice">
      {heading ? (
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Where we work"
            title="Technology Solutions Across Industries"
            description="Domain-aware engineering for operators who need software that understands their environment."
            className="mb-12 lg:mb-16"
          />
        </Reveal>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {industries.map((industry, index) => (
          <Reveal key={industry.slug} delay={index * 50}>
            <article
              id={industry.slug}
              className="card-hover h-full scroll-mt-28 rounded-3xl border border-white bg-white p-6 shadow-[0_12px_32px_-24px_rgba(6,16,31,0.5)]"
            >
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-navy text-cyan">
                <Icon name={industry.icon} />
              </span>
              <h3 className="mt-5 font-display text-lg font-semibold text-ink">
                {industry.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {industry.description}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
