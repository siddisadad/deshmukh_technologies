"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Mail } from "lucide-react";
import { company } from "@/lib/data";

export function MobileDock() {
  const pathname = usePathname();
  if (pathname === "/contact") return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-navy/10 bg-white/92 px-4 py-3 backdrop-blur-xl lg:hidden">
      <div className="mx-auto flex max-w-lg gap-2">
        <a
          href={`mailto:${company.email}`}
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-mist text-sm font-semibold text-navy"
        >
          <Mail className="h-4 w-4" />
          Email
        </a>
        <Link
          href="/contact"
          className="inline-flex h-12 flex-[1.4] items-center justify-center gap-2 rounded-full bg-navy text-sm font-semibold text-white"
        >
          Free Consultation
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
