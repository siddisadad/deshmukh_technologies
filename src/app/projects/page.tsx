import type { Metadata } from "next";
import { CTA } from "@/components/sections/CTA";
import { Projects } from "@/components/sections/Projects";
import { PageHero } from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Projects",
  description:
    "Representative software, commerce, healthcare, manufacturing, and AI solution designs from Deshmukh Technologies.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title="Representative solutions"
        description="Solution designs that show how we approach product, engineering, and support. They are not published client case studies."
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
        ]}
      />
      <Projects heading={false} />
      <CTA />
    </>
  );
}
