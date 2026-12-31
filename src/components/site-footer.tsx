"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const footerLinks = [
  { name: "Home", link: "#home" },
  { name: "About", link: "#about" },
  { name: "Work", link: "#work" },
  { name: "Resume", link: "#resume" },
  { name: "Contact", link: "#contact" },
];

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.03c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.09-.75.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.13-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.25 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.8 5.62-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.78C.8 0 0 .8 0 1.78v20.44C0 23.2.8 24 1.78 24h20.44c.98 0 1.78-.8 1.78-1.78V1.78C24 .8 23.2 0 22.22 0Z" />
    </svg>
  );
}

export function SiteFooter() {
  const [year, setYear] = useState("2026");

  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <a
            className="site-footer__brand"
            href="#home"
            aria-label="K. Patrick Konan — back to top"
          >
            <span className="site-footer__mark" aria-hidden="true">
              KP
            </span>
            <span className="site-footer__brand-copy">
              <strong>K. Patrick Konan</strong>
              <span>Full-Stack Web &amp; Application Developer</span>
            </span>
          </a>

          <div
            className="site-footer__nav"
            role="navigation"
            aria-label="Footer navigation"
          >
            <ul>
              {footerLinks.map((item) => (
                <li key={item.link}>
                  <a href={item.link}>{item.name}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__socials">
            <a
              href="https://github.com/mbomapatjean-afk"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
            >
              <GitHubIcon />
            </a>
            <a
              href="https://www.linkedin.com/in/k-patrick-konan"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
            >
              <LinkedInIcon />
            </a>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © <time dateTime={year}>{year}</time> K. Patrick Konan. All rights reserved.
          </p>
          <p className="site-footer__location">Based in Abidjan, Côte d&apos;Ivoire</p>
          <a className="site-footer__back-top" href="#home">
            Back to top
            <ArrowUp size={15} strokeWidth={2.4} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
