import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { company } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How Deshmukh Technologies handles enquiry data on this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="This policy describes how this marketing website handles enquiry data. Have counsel review it before treating it as final legal advice."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Privacy", path: "/privacy" },
        ]}
      />
      <Section tone="white">
        <div className="mx-auto max-w-3xl space-y-6 text-sm leading-7 text-muted">
          <p>
            When you submit the contact form, we collect the details you provide
            — name, business email, phone number, company, service interest,
            budget range, project description, and optional campaign parameters
            — so we can respond to your enquiry.
          </p>
          <p>
            Enquiry records are stored in our lead database when it is
            configured, and a notification is sent to {company.email}. We do not
            sell personal information. Access is limited to people who need it
            to follow up.
          </p>
          <p>
            This site uses first-party analytics events (page views and selected
            clicks) in the browser. Third-party analytics are not loaded unless
            you later enable them through environment configuration.
          </p>
          <p>
            You can contact us at {company.email} or {company.founderEmail} to
            request an update or deletion of enquiry records we hold.
          </p>
        </div>
      </Section>
    </>
  );
}
