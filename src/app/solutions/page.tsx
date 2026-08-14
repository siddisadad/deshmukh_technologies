import type { Metadata } from "next";
import { CTA } from "@/components/sections/CTA";
import { Solutions } from "@/components/sections/Solutions";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Business management software, CRM, ERP, inventory, billing, customer portals, automation, and AI-powered applications.",
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Solutions Built Around Your Business"
        description="We do not drop a generic product into your company. Each solution is shaped around the processes, people, and data that already matter."
      />
      <Solutions heading={false} />
      <CTA />
    </>
  );
}
