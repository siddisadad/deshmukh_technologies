import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { careerRoles } from "@/content/careers";
import { company } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Careers",
  description:
    "Open roles at Deshmukh Technologies in engineering, product design, and applied AI.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build products that companies depend on."
        description="We look for people who care about craft, communication, and shipping software that stays useful."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
        ]}
      />
      <Section tone="white">
        <p className="mb-8 max-w-3xl text-sm leading-7 text-muted">
          Applications are reviewed by {company.founder}. There is no applicant
          tracking system yet — email is the system of record, and nothing on
          this site pretends to store your CV.
        </p>
        <div className="grid gap-5">
          {careerRoles.map((role) => (
            <article
              key={role.slug}
              className="flex flex-col gap-4 rounded-[1.6rem] border border-mist bg-ice p-7 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h2 className="font-display text-2xl font-semibold text-ink">
                  <Link
                    href={`/careers/${role.slug}`}
                    className="hover:text-navy-600"
                  >
                    {role.title}
                  </Link>
                </h2>
                <p className="mt-1 text-sm font-medium text-navy-600">
                  {role.department} · {role.employmentType} · {role.location}
                </p>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">
                  {role.summary}
                </p>
              </div>
              <Button
                href={`/careers/${role.slug}`}
                variant="light"
                className="shrink-0"
              >
                View role
              </Button>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
