import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroGraphic } from "@/components/visuals/HeroGraphic";
import { company, trustIndicators } from "@/lib/data";

export function Hero() {
  return (
    <section
      id="home"
      className="grain relative overflow-hidden bg-navy pt-28 text-white sm:pt-32 lg:pt-36"
    >
      <div className="hero-glow pointer-events-none absolute inset-0" />
      <div className="grid-overlay pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 overflow-hidden">
        <div className="animate-scan h-24 w-full bg-gradient-to-b from-transparent via-cyan/10 to-transparent" />
      </div>
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 rounded-full bg-cyan/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-10 bottom-0 h-80 w-80 rounded-full bg-electric/10 blur-3xl" />

      <Container className="relative grid items-center gap-12 pb-24 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8 lg:pb-32">
        <div>
          <div className="mb-5 flex flex-wrap gap-2">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-cyan">
              Digital Solutions Studio
            </p>
            <p className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/75">
              <MapPin className="h-3.5 w-3.5 text-cyan" />
              Degloor, India
            </p>
          </div>
          <h1 className="font-display max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
            Transforming Ideas Into Powerful Digital Solutions
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
            We build scalable software, modern websites, mobile applications,
            and intelligent digital solutions that help businesses grow faster.
          </p>
          <p className="mt-4 text-sm text-white/55">
            Founder-led by {company.founder} · {company.legalName}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" size="lg">
              Start Your Project
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button href="/services" variant="outline" size="lg">
              Explore Our Services
            </Button>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {trustIndicators.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-center text-xs font-medium text-white/80"
              >
                <ShieldCheck className="mx-auto mb-2 h-4 w-4 text-cyan" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative mx-auto w-full max-w-[420px] md:max-w-[540px] lg:max-w-none">
          <HeroGraphic />
        </div>
      </Container>
    </section>
  );
}
