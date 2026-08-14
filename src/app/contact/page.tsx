import type { Metadata } from "next";
import { Contact } from "@/components/sections/Contact";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Talk with Deshmukh Technologies about software, websites, mobile apps, cloud, and AI projects.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Talk About Your Project"
        description="Whether you have a defined brief or an early idea, we will help you find a practical next step."
      />
      <Contact showHeading={false} />
    </>
  );
}
