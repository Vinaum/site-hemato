"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { doctor, navItems } from "@/content/site";
import { getContactLinks } from "@/lib/contact";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import { withBase } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = getContactLinks();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className={`sticky top-0 z-30 border-b bg-background/75 backdrop-blur transition-shadow duration-300 ${scrolled ? "border-transparent shadow-header" : "border-line"}`}>
      <Container className="relative flex h-18 items-center justify-between gap-4">
        <Link
          href="/"
          className="shrink-0 rounded-md"
          onClick={() => setOpen(false)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBase("/images/marca/logo-2x.webp")}
            srcSet={`${withBase("/images/marca/logo-2x.webp")} 2x, ${withBase("/images/marca/logo-3x.webp")} 3x`}
            width={199}
            height={44}
            alt={`${doctor.name}, página inicial`}
            fetchPriority="high"
            className="h-10 w-auto md:h-11"
          />
        </Link>

        <nav
          id="menu-principal"
          aria-label="Principal"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-1 border-b border-line bg-background px-6 py-4 md:static md:bg-transparent md:flex md:flex-row md:gap-2 md:border-0 md:p-0`}
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`rounded-full px-4 py-3 text-base transition-colors hover:bg-sage md:py-2 ${
                isActive(item.href)
                  ? "bg-sage font-semibold text-primary-dark"
                  : "text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {links.whatsappReady && links.whatsapp && (
            <div className="hidden md:block">
              <ButtonLink href={links.whatsapp}>
                Agendar pelo WhatsApp
              </ButtonLink>
            </div>
          )}

          <button
            type="button"
            className="inline-flex h-12 w-12 items-center justify-center rounded-md border border-primary text-primary md:hidden"
            aria-expanded={open}
            aria-controls="menu-principal"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </Container>
    </header>
  );
}
