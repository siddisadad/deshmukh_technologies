import { Check } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchitectureGraphic } from "@/components/visuals/ArchitectureGraphic";
import { whyChoose } from "@/lib/data";

export function WhyChooseUs() {
  return (
    <Section id="why-us" tone="white">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className="order-2 overflow-hidden rounded-[2rem] border border-mist shadow-[0_30px_80px_-40px_rgba(6,16,31,0.5)] lg:order-1">
          <ArchitectureGraphic />
        </Reveal>
        <Reveal delay={100} className="order-1 lg:order-2">
          <SectionHeading
            eyebrow="Why partner with us"
            title="Why Businesses Choose Deshmukh Technologies"
            description="A founder-led studio in Degloor that stays close to the problem, communicates clearly, and builds systems that remain valuable after the first release."
          />
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {whyChoose.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-sm text-ink"
              >
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-cyan text-navy">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-8">
            <Button href="/contact" variant="light" size="lg">
              Start a Project
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
