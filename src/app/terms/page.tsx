import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Terms & Conditions",
  description: "Website terms and conditions for Deshmukh Technologies.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="These terms govern use of this website. Have them reviewed before treating them as a complete legal agreement."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Terms", path: "/terms" },
        ]}
      />
      <Section tone="white">
        <div className="mx-auto max-w-3xl space-y-6 text-sm leading-7 text-muted">
          <p>
            The content on this website is provided for general information
            about Deshmukh Technologies and its services. It does not create a
            contract for professional services until a separate agreement is
            signed.
          </p>
          <p>
            Project pages are labelled as representative solutions. They
            illustrate how we approach a class of work and are not published
            results for named clients.
          </p>
          <p>
            All original design, copy, and code on this site are owned by
            Deshmukh Technologies unless otherwise noted. Please get in touch
            before reusing materials.
          </p>
        </div>
      </Section>
    </>
  );
}
