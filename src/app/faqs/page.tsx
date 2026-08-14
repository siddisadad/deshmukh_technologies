import type { Metadata } from "next";
import { FaqList } from "@/components/sections/FaqList";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "FAQs",
  description:
    "Answers to common questions about working with Deshmukh Technologies.",
  path: "/faqs",
});

export default function FaqsPage() {
  return (
    <>
      <PageHero
        eyebrow="Help"
        title="Frequently asked questions."
        description="A concise picture of how we work, estimate, and support products after launch."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "FAQs", path: "/faqs" },
        ]}
      />
      <Section tone="white">
        <FaqList />
      </Section>
    </>
  );
}
