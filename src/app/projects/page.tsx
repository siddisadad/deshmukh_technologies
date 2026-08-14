import type { Metadata } from "next";
import { CTA } from "@/components/sections/CTA";
import { Projects } from "@/components/sections/Projects";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Featured software, commerce, healthcare, manufacturing, and AI projects from Deshmukh Technologies.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Work"
        title="Featured Projects"
        description="Selected case studies that show how we approach product design, engineering, and long-term support."
      />
      <Projects heading={false} />
      <CTA />
    </>
  );
}
