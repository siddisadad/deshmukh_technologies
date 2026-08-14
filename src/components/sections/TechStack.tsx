import { technologies } from "@/lib/data";

function Track({ suffix }: { suffix: string }) {
  return (
    <div className="flex min-w-max items-center gap-4 pr-4">
      {technologies.map((tech) => (
        <span
          key={`${tech}-${suffix}`}
          className="inline-flex h-14 items-center gap-2 rounded-full border border-mist bg-white px-6 text-sm font-semibold text-navy shadow-sm"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cyan" />
          {tech}
        </span>
      ))}
    </div>
  );
}

export function TechStack() {
  return (
    <section id="stack" className="overflow-hidden bg-ice py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-navy-600">
          Capabilities
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Powered By Modern Technology
        </h2>
      </div>
      <div className="relative mt-10">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-ice to-transparent sm:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-ice to-transparent sm:w-28" />
        <div className="animate-marquee flex w-max hover:[animation-play-state:paused]">
          <Track suffix="a" />
          <Track suffix="b" />
        </div>
      </div>
    </section>
  );
}
