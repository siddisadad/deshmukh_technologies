import type { Metadata } from "next";
import { CTA } from "@/components/sections/CTA";
import { Avatar } from "@/components/ui/Avatar";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { company, team } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Our Team",
  description: `Meet ${company.founder}, founder of ${company.legalName}. Additional roles will be listed here as the studio grows.`,
  path: "/team",
});

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="People"
        title="A founder-led studio."
        description={`${company.founder} leads strategy and delivery. Additional specialists are engaged per project; we do not list people who are not on the team.`}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Team", path: "/team" },
        ]}
      />
      <Section tone="white">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((person) => (
            <article
              key={person.name}
              className="rounded-[1.6rem] border border-mist bg-ice p-6"
            >
              <Avatar
                initials={person.initials}
                className="h-16 w-16 text-lg"
              />
              <h2 className="mt-5 font-display text-xl font-semibold text-ink">
                {person.name}
              </h2>
              <p className="mt-1 text-sm font-medium text-navy-600">
                {person.role}
              </p>
              <p className="mt-3 text-sm leading-6 text-muted">{person.bio}</p>
            </article>
          ))}
        </div>
      </Section>
      <CTA />
    </>
  );
}
