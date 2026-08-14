import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { Container } from "@/components/ui/Container";
import { company, footerColumns } from "@/lib/data";
import { formatPhoneHref } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="bg-navy pb-24 text-white xl:pb-0">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_repeat(4,minmax(0,1fr))]">
          <div className="max-w-sm">
            <Logo inverted />
            <p className="mt-6 text-sm leading-7 text-white/65">
              A modern technology studio building software, websites, mobile
              applications, and intelligent systems for companies that want to
              move faster.
            </p>
            <p className="mt-4 text-sm text-white/55">
              Founded by {company.founder}
            </p>
            <p className="mt-1 text-sm text-white/45">{company.address}</p>
            <a
              href={`mailto:${company.email}`}
              className="mt-1 block text-sm text-white/45 hover:text-cyan"
            >
              {company.email}
            </a>
            <a
              href={formatPhoneHref(company.phone)}
              className="mt-1 block text-sm text-white/45 hover:text-cyan"
            >
              {company.phone}
            </a>
            <div className="mt-6">
              <SocialLinks inverted />
            </div>
          </div>

          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-sm font-semibold tracking-wide text-white">
                {column.title}
              </h3>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/65 transition hover:text-cyan"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {company.legalName}. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-cyan">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-cyan">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
