import { Reveal } from "@/components/animations/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { processSteps } from "@/lib/data";

export function Process() {
  return (
    <Section id="process" tone="white">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="Engagement model"
          title="How We Work"
          description="A clear path from first conversation to a product your team can run with confidence."
          className="mb-14"
        />
      </Reveal>
      <ol className="relative grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-[12%] right-[12%] top-8 hidden h-px bg-gradient-to-r from-transparent via-cyan to-transparent xl:block"
        />
        {processSteps.map((step, index) => (
          <Reveal key={step.number} delay={index * 90}>
            <li className="card-hover relative rounded-[1.6rem] border border-mist bg-ice p-6">
              <span className="relative mb-5 inline-flex h-14 w-14 items-center justify-center">
                <span className="animate-pulse-ring absolute inset-0 rounded-full bg-cyan/30" />
                <span className="relative grid h-12 w-12 place-items-center rounded-full bg-navy font-display text-sm font-semibold text-cyan">
                  {step.number}
                </span>
              </span>
              <h3 className="font-display text-xl font-semibold text-ink">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-muted">
                {step.description}
              </p>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
