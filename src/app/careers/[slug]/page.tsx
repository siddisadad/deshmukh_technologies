import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { careerRoles, getCareerRole } from "@/content/careers";
import { company } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return careerRoles.map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const role = getCareerRole(slug);
  if (!role) return { title: "Role" };
  return pageMetadata({
    title: role.title,
    description: role.summary,
    path: `/careers/${role.slug}`,
  });
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-10">
      <h2 className="font-display text-xl font-semibold text-ink">{title}</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-7 text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default async function CareerRolePage({ params }: Props) {
  const { slug } = await params;
  const role = getCareerRole(slug);
  if (!role) notFound();

  const mailto = `mailto:${company.email}?subject=${encodeURIComponent(`Application: ${role.title}`)}`;

  return (
    <>
      <PageHero
        eyebrow={role.department}
        title={role.title}
        description={role.summary}
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Careers", path: "/careers" },
          { name: role.title, path: `/careers/${role.slug}` },
        ]}
      />
      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(16rem,0.8fr)]">
          <article>
            <dl className="grid gap-4 sm:grid-cols-2">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-600">
                  Location
                </dt>
                <dd className="mt-1 text-sm text-ink">{role.location}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-600">
                  Employment type
                </dt>
                <dd className="mt-1 text-sm text-ink">{role.employmentType}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-600">
                  Experience
                </dt>
                <dd className="mt-1 text-sm text-ink">{role.experience}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-navy-600">
                  Department
                </dt>
                <dd className="mt-1 text-sm text-ink">{role.department}</dd>
              </div>
            </dl>
            <List title="Responsibilities" items={role.responsibilities} />
            <List title="Requirements" items={role.requirements} />
            <List title="Preferred skills" items={role.preferred} />
            <List title="Benefits" items={role.benefits} />
            <List title="How to apply" items={role.applicationProcess} />
          </article>
          <aside className="h-fit rounded-[1.6rem] border border-mist bg-ice p-6">
            <p className="text-sm leading-7 text-muted">
              Email {company.founder} at {company.email} with the role in the
              subject line. We do not store applications in a hiring platform
              yet.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Button href={mailto} variant="light" className="w-full">
                Email application
              </Button>
              <Button href="/contact" variant="ghost" className="w-full">
                Ask a question
              </Button>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
