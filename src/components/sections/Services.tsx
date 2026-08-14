import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { services } from "@/lib/data";

export function Services() {
  return (
    <Section id="services" tone="ice">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="What we deliver"
          title="Our Technology Services"
          description="A focused set of capabilities covering the full path from idea to production software."
          className="mb-12 lg:mb-16"
        />
      </Reveal>
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {services.map((service, index) => (
          <Reveal key={service.slug} delay={index * 70}>
            <article className="card-hover group h-full rounded-[1.6rem] border border-mist bg-white p-7 shadow-[0_16px_40px_-32px_rgba(6,16,31,0.45)]">
              <span className="icon-glow grid h-12 w-12 place-items-center rounded-2xl bg-navy text-cyan">
                <Icon name={service.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-6 font-display text-xl font-semibold text-ink">
                {service.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                {service.description}
              </p>
              <Link
                href={`/services#${service.slug}`}
                className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-navy-600 transition group-hover:text-navy"
              >
                Learn More
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
