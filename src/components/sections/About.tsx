import { Check } from "lucide-react";
import { Counter } from "@/components/animations/Counter";
import { Reveal } from "@/components/animations/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TeamGraphic } from "@/components/visuals/TeamGraphic";
import { aboutHighlights, company, stats } from "@/lib/data";

export function About({ overlapHero = true }: { overlapHero?: boolean }) {
  return (
    <Section id="about" tone="white">
      <div
        className={
          overlapHero
            ? "-mt-16 mb-14 grid grid-cols-2 gap-3 lg:-mt-24 lg:grid-cols-4 lg:gap-4"
            : "mb-14 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4"
        }
      >
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 80}>
            <div className="rounded-3xl border border-white/70 bg-white px-5 py-6 text-center shadow-[0_20px_50px_-28px_rgba(6,16,31,0.45)]">
              <p className="font-display text-3xl font-semibold text-navy sm:text-4xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-sm text-muted">{stat.label}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
        <Reveal>
          <SectionHeading
            eyebrow="About the studio"
            title="Technology That Moves Your Business Forward"
            description="Deshmukh Technologies helps startups, small businesses, and enterprises transform their ideas and business processes through modern technology. From Degloor, we partner closely with operators and product teams so the software we ship becomes a durable advantage — not another disconnected tool."
          />
          <ul className="mt-8 space-y-4">
            {aboutHighlights.map((item) => (
              <li key={item.title} className="flex gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-cyan/15 text-navy">
                  <Check className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="font-semibold text-ink">{item.title}</p>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={120} className="relative pb-8">
          <div className="overflow-hidden rounded-[2rem] border border-mist shadow-[0_30px_80px_-40px_rgba(6,16,31,0.45)]">
            <TeamGraphic />
          </div>
          <div className="absolute -bottom-5 left-5 right-5 rounded-2xl border border-white/70 bg-white/95 p-4 shadow-lg backdrop-blur sm:left-8 sm:right-auto sm:min-w-[240px]">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-600">
              Founder
            </p>
            <p className="mt-1 font-display text-lg font-semibold text-ink">
              {company.founder}
            </p>
            <p className="text-sm text-muted">Degloor, Maharashtra</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
