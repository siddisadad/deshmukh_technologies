"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/Button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[error] Render failure", error.digest ?? "client");
  }, [error]);

  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center bg-navy px-6 pt-28 text-center text-white">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan">
        Something went wrong
      </p>
      <h1 className="mt-4 max-w-xl font-display text-4xl font-semibold">
        This page could not be loaded.
      </h1>
      <p className="mt-4 max-w-md text-white/70">
        Please try again. If the problem continues, email
        admin@deshmukhtechnologies.com or call +91 98811 56655.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button onClick={reset}>Try again</Button>
        <Button href="/" variant="outline">
          Return home
        </Button>
      </div>
    </section>
  );
}
