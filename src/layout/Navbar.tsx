"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { usePathname, Link } from "@/i18n/navigation";
import { Menu, X } from "lucide-react";
import { Container, ThemeToggle, NavLangSelector } from "@/shared/components";

export function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const NAV_LINKS = [
    { label: t("projects"),   href: "/projects"    },
    { label: t("experience"), href: "/#experience" },
    { label: t("services"),   href: "/#services"   },
    { label: t("blog"),       href: "/blog"        },
  ];

  function isActive(href: string): boolean {
    if (href.startsWith("/#")) return false;
    return pathname.startsWith(href);
  }

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-[100] border-b border-line bg-canvas"
      >
        <Container className="flex items-center justify-between gap-4 max-sm:gap-2 px-12 max-md:px-6 max-sm:px-4 h-16">
          <Link
            href="/"
            className="text-[18px] font-semibold text-content tracking-[-0.02em] no-underline"
          >
            Sunnatoff.dev
          </Link>

          {/* Desktop nav */}
          <ul className="max-lg:hidden flex gap-1 list-none m-0 p-0 flex-1 justify-center">
            {NAV_LINKS.map(({ label, href }) => {
              const active = isActive(href);
              return (
                <li key={href}>
                  <Link
                    href={href as "/"}
                    className={`text-[15px] font-medium no-underline transition-colors px-3 py-2 rounded-md ${
                      active
                        ? "text-content underline decoration-accent decoration-2 underline-offset-8"
                        : "text-muted hover:text-content hover:bg-line"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2 max-sm:gap-0.5">
            <NavLangSelector />
            <ThemeToggle />
            {/* Desktop CTA */}
            <Link
              href="/#contact"
              className="max-lg:hidden inline-flex min-h-10 items-center px-5 rounded-lg bg-accent text-[14px] font-semibold text-on-accent no-underline transition-opacity hover:opacity-90"
            >
              {t("cta")}
            </Link>
            {/* Mobile hamburger */}
            <button
              className="lg:hidden flex items-center justify-center size-11 rounded-lg border border-line text-muted hover:text-content hover:border-accent/40 transition-all"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={t("menu")}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </Container>
      </nav>

      {/* Mobile dropdown menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed top-16 left-0 right-0 z-[99] bg-canvas border-b border-line">
          <Container className="px-6 py-4 flex flex-col gap-1">
            {NAV_LINKS.map(({ label, href }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href as "/"}
                  onClick={() => setMobileOpen(false)}
                  className={`text-[15px] font-medium no-underline py-3 px-3 rounded-lg transition-all ${
                    active
                      ? "text-content underline decoration-accent decoration-2 underline-offset-8"
                      : "text-muted hover:text-content hover:bg-line"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
            <div className="border-t border-line mt-2 pt-3">
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="block text-center px-5 py-3 rounded-lg bg-accent text-[15px] font-semibold text-on-accent no-underline"
              >
                {t("cta")}
              </Link>
            </div>
          </Container>
        </div>
      )}
    </>
  );
}
