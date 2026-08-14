import { Star } from "lucide-react";
import { Reveal } from "@/components/animations/Reveal";
import { Avatar } from "@/components/ui/Avatar";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { testimonials } from "@/lib/data";

export function Testimonials() {
  return (
    <Section id="testimonials" tone="white">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="Client voices"
          title="What Our Clients Say"
          description="Placeholder testimonials representing the kinds of partnerships we aim to earn. Replace these with live client quotes when available."
          className="mb-12 lg:mb-16"
        />
      </Reveal>
      <div className="grid gap-5 lg:grid-cols-3">
        {testimonials.map((item, index) => (
          <Reveal key={item.name} delay={index * 90}>
            <figure className="card-hover h-full rounded-[1.7rem] border border-mist bg-ice p-7">
              <div className="flex gap-1 text-cyan" aria-label="5 star rating">
                {Array.from({ length: 5 }).map((_, star) => (
                  <Star key={star} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-5 text-sm leading-7 text-ink">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <Avatar initials={item.initials} />
                <div>
                  <p className="font-semibold text-ink">{item.name}</p>
                  <p className="text-sm text-muted">
                    {item.role}, {item.company}
                  </p>
                </div>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
