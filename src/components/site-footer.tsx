"use client";

import { useEffect, useState } from "react";

export function SiteFooter() {
  const [year, setYear] = useState("2026");

  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);

  return (
    <footer>
      <p>
        K. Patrick KONAN - Portfolio - Copyright ©{" "}
        <time dateTime={year}>{year}</time>{" "}
        <a href="https://www.linkedin.com/in/k-patrick-konan" target="_blank" rel="noopener noreferrer">
          LinkedIn Profile
        </a>
      </p>
    </footer>
  );
}
