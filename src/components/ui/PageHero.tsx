import { JsonLd } from "@/components/seo/JsonLd";
import { Container } from "@/components/ui/Container";
import { breadcrumbJsonLd } from "@/lib/seo";

export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
}: {
  eyebrow: string;
  title: string;
  description: string;
  crumbs?: Array<{ name: string; path: string }>;
}) {
  const items = crumbs ?? [
    { name: "Home", path: "/" },
    { name: title, path: "/" },
  ];

  return (
    <section className="grain relative overflow-hidden bg-navy pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
      {crumbs ? <JsonLd data={breadcrumbJsonLd(crumbs)} /> : null}
      <div className="hero-glow pointer-events-none absolute inset-0 opacity-80" />
      <div className="grid-overlay pointer-events-none absolute inset-0" />
      <Container className="relative">
        <span className="mb-4 block h-1 w-10 rounded-full bg-cyan" />
        {crumbs ? (
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="flex flex-wrap gap-2 text-xs text-white/55">
              {items.map((item, index) => (
                <li
                  key={item.path + item.name}
                  className="flex items-center gap-2"
                >
                  {index > 0 ? <span aria-hidden="true">/</span> : null}
                  <span
                    className={
                      index === items.length - 1 ? "text-white/80" : ""
                    }
                  >
                    {item.name}
                  </span>
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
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
