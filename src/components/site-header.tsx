"use client";

import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";

const links = [
  { name: "Home", link: "#home" },
  { name: "About", link: "#about" },
  { name: "Work", link: "#work" },
  { name: "Resume", link: "#resume" },
  { name: "Contact", link: "#contact" },
];

export function SiteHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    const sections = links
      .map((item) => document.querySelector<HTMLElement>(item.link))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActiveLink(`#${visible.target.id}`);
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", isMobileMenuOpen);
    return () => document.body.classList.remove("no-scroll");
  }, [isMobileMenuOpen]);

  return (
    <Navbar>
      {/* Desktop Navigation */}
      <NavBody>
        <NavbarLogo />
        <NavItems items={links} activeLink={activeLink} />
        <div className="relative z-20 flex items-center gap-2.5">
          <NavbarButton
            href="https://github.com/mbomapatjean-afk"
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
          >
            GitHub
          </NavbarButton>
          <NavbarButton href="#contact" variant="primary">
            Let&apos;s talk
          </NavbarButton>
        </div>
      </NavBody>

      {/* Mobile Navigation */}
      <MobileNav>
        <MobileNavHeader>
          <NavbarLogo />
          <MobileNavToggle
            isOpen={isMobileMenuOpen}
            onClick={() => setIsMobileMenuOpen((open) => !open)}
          />
        </MobileNavHeader>

        <MobileNavMenu isOpen={isMobileMenuOpen} onClose={closeMobileMenu}>
          {links.map((item) => (
            <a
              key={item.link}
              href={item.link}
              onClick={closeMobileMenu}
              aria-current={activeLink === item.link ? "location" : undefined}
              className={cn(
                "block w-full rounded-[12px] px-4 py-3 text-left text-[0.98rem] font-medium text-[color:var(--text)] no-underline transition-colors duration-300 hover:bg-[rgb(56_71_188/0.1)] hover:text-[color:var(--cobalt)]",
                activeLink === item.link &&
                  "bg-[rgb(56_71_188/0.1)] text-[color:var(--cobalt)]",
              )}
            >
              {item.name}
            </a>
          ))}

          <div className="mt-3 flex w-full flex-col gap-3">
            <NavbarButton
              href="https://github.com/mbomapatjean-afk"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMobileMenu}
              variant="secondary"
              className="w-full"
            >
              GitHub
            </NavbarButton>
            <NavbarButton
              href="#contact"
              onClick={closeMobileMenu}
              variant="primary"
              className="w-full"
            >
              Let&apos;s talk
            </NavbarButton>
          </div>
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
}
