import type { Metadata } from "next";
import { CTA } from "@/components/sections/CTA";
import { Solutions } from "@/components/sections/Solutions";
import { PageHero } from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Solutions",
  description:
    "Business management software, CRM, ERP, inventory, billing, customer portals, automation, and AI-powered applications.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Solutions Built Around Your Business"
        description="We do not drop a generic product into your company. Each solution is shaped around the processes, people, and data that already matter."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Solutions", path: "/solutions" },
        ]}
      />
      <Solutions heading={false} />
      <CTA />
    </>
  );
}
