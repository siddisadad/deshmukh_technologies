import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Website terms and conditions for Deshmukh Technologies.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        description="These placeholder terms govern use of this website. Replace them with reviewed legal copy before launch."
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
            Project examples, statistics, testimonials, and team profiles on
            this site include original placeholder material that can be
            replaced with live client and company assets.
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
