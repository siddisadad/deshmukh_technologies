import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { company } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for the Deshmukh Technologies website.",
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="This placeholder policy describes how this marketing website handles enquiry data. Replace it with counsel-approved language before production launch."
      />
      <Section tone="white">
        <div className="mx-auto max-w-3xl space-y-6 text-sm leading-7 text-muted">
          <p>
            When you submit the contact form, we collect the details you
            provide — name, business email, phone number, company, service
            interest, budget range, and project description — so we can respond
            to your enquiry.
          </p>
          <p>
            We do not sell personal information. Enquiry data is used only to
            evaluate and respond to potential work. Access is limited to the
            people who need it to follow up.
          </p>
          <p>
            This site may use essential cookies or analytics to understand
            aggregate traffic. You can contact us at {company.email} or{" "}
            {company.founderEmail} to request an update or deletion of enquiry
            records we hold.
          </p>
        </div>
      </Section>
    </>
  );
}
