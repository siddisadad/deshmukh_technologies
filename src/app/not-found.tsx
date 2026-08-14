import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-navy px-6 pt-28 text-center text-white">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan">
        404
      </p>
      <h1 className="mt-4 max-w-xl font-display text-4xl font-semibold">
        This page is not on the map.
      </h1>
      <p className="mt-4 max-w-md text-white/70">
        The link may be outdated, or the page may have moved. Head back to the
        homepage or start a project conversation.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href="/">Return home</Button>
        <Button href="/contact" variant="outline">
          Start a Project
        </Button>
      </div>
    </section>
  );
}
