import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { company } from "@/lib/data";

export function CTA() {
  return (
    <section className="grain relative overflow-hidden bg-navy py-20 text-white sm:py-24">
      <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-cyan/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 bottom-0 h-80 w-80 rounded-full bg-electric/25 blur-3xl" />
      <div className="hero-glow pointer-events-none absolute inset-0 opacity-70" />
      <Container className="relative text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan">
          Based in Degloor · Building for India and beyond
        </p>
        <h2 className="font-display mx-auto mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
          Have an Idea? Let&apos;s Build It Together.
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
          Tell us about your project and our team will help you turn your idea
          into a scalable digital solution.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/contact" size="lg">
            Start a Conversation
          </Button>
          <Button href="/contact" variant="outline" size="lg">
            Get Free Consultation
          </Button>
        </div>
        <p className="mt-6 text-sm text-white/45">
          {company.founder} · {company.email}
        </p>
      </Container>
    </section>
  );
}
