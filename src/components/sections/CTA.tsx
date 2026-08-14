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
          Tell us about the problem, the users, and the outcome you need. We
          will reply with next steps — typically within one business day.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button href="/contact" size="lg">
            Start a Project
          </Button>
          <Button href="/services" variant="outline" size="lg">
            Explore Services
          </Button>
        </div>
        <p className="mt-6 text-sm text-white/45">
          {company.founder} · {company.phone}
        </p>
      </Container>
    </section>
  );
}
