import type { Metadata } from "next";
import { About } from "@/components/sections/About";
import { CTA } from "@/components/sections/CTA";
import { Process } from "@/components/sections/Process";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how Deshmukh Technologies helps startups, small businesses, and enterprises transform ideas into durable digital products.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A technology partner built for long-term product work."
        description="We combine product thinking, careful engineering, and clear communication to help organizations modernize how they operate and serve customers."
      />
      <About overlapHero={false} />
      <Process />
      <CTA />
    </>
  );
}
