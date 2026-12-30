"use client";

import { useRef, useState } from "react";
import { motion } from "motion/react";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Work", "#work"],
  ["Resume", "#resume"],
  ["Contact", "#contact"],
] as const;

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  function closeMenu() {
    setMenuOpen(false);
    document.body.classList.remove("no-scroll");
  }

  function toggleMenu() {
    setMenuOpen((current) => {
      const next = !current;
      document.body.classList.toggle("no-scroll", next);
      return next;
    });
  }

  return (
    <header>
      <p>
        <strong>K. Patrick Konan</strong> — Full-Stack Web &amp; Application Developer
      </p>

      <motion.button
        ref={toggleRef}
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={toggleMenu}
        whileTap={{ scale: 0.94 }}
      >
        <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden="true">
          <line x1="3" y1="12" x2="21" y2="12" className="line-middle" />
          <line x1="3" y1="6" x2="21" y2="6" className="line-top" />
          <line x1="3" y1="18" x2="21" y2="18" className="line-bottom" />
        </svg>
      </motion.button>

      <nav
        id="primary-navigation"
        className={menuOpen ? "active" : ""}
        aria-label="Main navigation"
        onKeyDown={(event) => {
          if (event.key === "Escape" && menuOpen) {
            closeMenu();
            toggleRef.current?.focus();
          }
        }}
      >
        <ul>
          {links.map(([label, href]) => (
            <li key={href}>
              <a href={href} onClick={closeMenu}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
