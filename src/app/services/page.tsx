import type { Metadata } from "next";
import { CTA } from "@/components/sections/CTA";
import { Reveal } from "@/components/animations/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { services } from "@/lib/data";
import { pageMetadata, serviceJsonLd } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Services",
  description:
    "Custom software, websites, mobile apps, UI/UX, cloud, DevOps, and AI automation from Deshmukh Technologies.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={serviceJsonLd(
          services.map((service) => ({
            name: service.title,
            description: service.description,
            path: `/services#${service.slug}`,
          })),
        )}
      />
      <PageHero
        eyebrow="Services"
        title="Our Technology Services"
        description="End-to-end digital capabilities, delivered with accountability from first sketch to production support."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ]}
      />
      <Section tone="white">
        <div className="grid gap-6">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 40}>
              <article
                id={service.slug}
                className="scroll-mt-28 rounded-[1.8rem] border border-mist bg-ice p-7 sm:p-10"
              >
                <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
                  <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-navy text-cyan">
                    <Icon name={service.icon} className="h-6 w-6" />
                  </span>
                  <div>
                    <h2 className="font-display text-2xl font-semibold text-ink">
                      {service.title}
                    </h2>
                    <p className="mt-2 text-base text-navy-600">
                      {service.description}
                    </p>
                    <p className="mt-4 max-w-3xl text-sm leading-7 text-muted">
                      {service.details}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Section>
      <CTA />
    </>
  );
}
