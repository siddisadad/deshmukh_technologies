"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[error] Global render failure", error.digest ?? "client");
  }, [error]);

  return (
    <html lang="en-IN">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#06101f] px-6 text-center text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#22d3ee]">
          Something went wrong
        </p>
        <h1 className="mt-4 max-w-xl text-4xl font-semibold">
          The site could not be loaded.
        </h1>
        <p className="mt-4 max-w-md text-white/70">
          Please try again. If this continues, email
          admin@deshmukhtechnologies.com.
        </p>
        <button
          type="button"
          onClick={reset}
          className="mt-8 inline-flex h-12 items-center rounded-full bg-[#22d3ee] px-6 font-semibold text-[#06101f]"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
