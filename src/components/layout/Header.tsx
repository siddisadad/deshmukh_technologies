"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const isHome = pathname === "/";
  const inverted = isHome && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        inverted
          ? "bg-transparent"
          : "border-b border-navy/10 bg-white/90 shadow-[0_10px_40px_-24px_rgba(6,16,31,0.35)] backdrop-blur-xl",
      )}
    >
      <Container className="flex h-[72px] items-center justify-between gap-4 xl:h-20">
        <Link
          href="/"
          aria-label="Deshmukh Technologies home"
          className="shrink-0"
          onClick={() => setOpen(false)}
        >
          <Logo inverted={inverted} />
        </Link>

        <nav className="hidden items-center gap-0.5 xl:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  inverted
                    ? active
                      ? "text-cyan"
                      : "text-white/75 hover:text-white"
                    : active
                      ? "text-navy"
                      : "text-muted hover:text-navy",
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden xl:block">
          <Button
            href="/contact"
            size="sm"
            variant={inverted ? "primary" : "light"}
            className="px-5"
          >
            Get a Free Consultation
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        </div>

        <button
          type="button"
          className={cn(
            "inline-flex h-11 w-11 items-center justify-center rounded-full xl:hidden",
            inverted ? "text-white" : "text-navy",
          )}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      <div
        id="mobile-nav"
        className={cn(
          "overflow-hidden border-t border-white/10 transition-[max-height,opacity] duration-300 xl:hidden",
          open ? "max-h-[520px] opacity-100" : "max-h-0 opacity-0",
          inverted ? "bg-navy-800/95 backdrop-blur-xl" : "bg-white",
        )}
      >
        <nav className="flex flex-col gap-1 px-5 py-4" aria-label="Mobile">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={cn(
                "rounded-xl px-4 py-3 text-base font-medium",
                inverted ? "text-white hover:bg-white/5" : "text-navy hover:bg-ice",
              )}
            >
              {link.label}
            </Link>
          ))}
          <Button
            href="/contact"
            className="mt-3 w-full"
            variant="primary"
            onClick={() => setOpen(false)}
          >
            Get a Free Consultation
          </Button>
        </nav>
      </div>
    </header>
  );
}
