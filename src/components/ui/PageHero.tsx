import { Container } from "@/components/ui/Container";

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="grain relative overflow-hidden bg-navy pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
      <div className="hero-glow pointer-events-none absolute inset-0 opacity-80" />
      <div className="grid-overlay pointer-events-none absolute inset-0" />
      <Container className="relative">
        <span className="mb-4 block h-1 w-10 rounded-full bg-cyan" />
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan">
          {eyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
          {description}
        </p>
      </Container>
    </section>
  );
}
