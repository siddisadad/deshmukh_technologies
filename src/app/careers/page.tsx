import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { careers } from "@/lib/data";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Deshmukh Technologies. Open roles in engineering, product design, and applied AI.",
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build products that companies depend on."
        description="We look for people who care about craft, communication, and shipping software that stays useful."
      />
      <Section tone="white">
        <div className="grid gap-5">
          {careers.map((role) => (
            <article
              key={role.title}
              className="flex flex-col gap-4 rounded-[1.6rem] border border-mist bg-ice p-7 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h2 className="font-display text-2xl font-semibold text-ink">
                  {role.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-navy-600">
                  {role.type}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
                  {role.summary}
                </p>
              </div>
              <Button href="/contact" variant="light" className="shrink-0">
                Apply
              </Button>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
