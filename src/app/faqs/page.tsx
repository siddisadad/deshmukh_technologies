import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { faqs } from "@/lib/data";

export const metadata: Metadata = {
  title: "FAQs",
  description:
    "Answers to common questions about working with Deshmukh Technologies.",
};

export default function FaqsPage() {
  return (
    <>
      <PageHero
        eyebrow="Help"
        title="Frequently asked questions."
        description="A concise picture of how we work, estimate, and support products after launch."
      />
      <Section tone="white">
        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((item) => (
            <details
              key={item.question}
              className="group rounded-[1.4rem] border border-mist bg-ice px-6 py-5"
            >
              <summary className="cursor-pointer list-none font-display text-lg font-semibold text-ink">
                {item.question}
              </summary>
              <p className="mt-3 text-sm leading-7 text-muted">{item.answer}</p>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
