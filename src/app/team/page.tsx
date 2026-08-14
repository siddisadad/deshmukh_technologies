import type { Metadata } from "next";
import { CTA } from "@/components/sections/CTA";
import { Avatar } from "@/components/ui/Avatar";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { team } from "@/lib/data";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the leadership team at Deshmukh Technologies. Placeholder profiles that can be replaced with real people and photographs.",
};

export default function TeamPage() {
  return (
    <>
      <PageHero
        eyebrow="People"
        title="A compact team of senior practitioners."
        description="These profiles are placeholders for the real team. Replace names, bios, and photographs when company assets are available."
      />
      <Section tone="white">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((person) => (
            <article
              key={person.name}
              className="rounded-[1.6rem] border border-mist bg-ice p-6"
            >
              <Avatar initials={person.initials} className="h-16 w-16 text-lg" />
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
