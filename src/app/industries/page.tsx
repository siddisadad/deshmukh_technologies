import type { Metadata } from "next";
import { CTA } from "@/components/sections/CTA";
import { Industries } from "@/components/sections/Industries";
import { PageHero } from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Industries",
  description:
    "Technology solutions for manufacturing, healthcare, education, retail, finance, logistics, real estate, and startups.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Technology Solutions Across Industries"
        description="The same engineering discipline, applied with an understanding of the operating realities in your sector."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Industries", path: "/industries" },
        ]}
      />
      <Industries heading={false} />
      <CTA />
    </>
  );
}
