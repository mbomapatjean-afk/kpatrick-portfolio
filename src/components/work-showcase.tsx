"use client";

import { useState } from "react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  ArrowUpRight01Icon,
  Briefcase01Icon,
  Building06Icon,
  CheckmarkCircle02Icon,
  Database02Icon,
  Globe02Icon,
  Layers01Icon,
  PaintBoardIcon,
  Settings02Icon,
  ShoppingBag01Icon,
} from "@hugeicons/core-free-icons";
import BranchedMenu, { type BranchedMenuItem } from "@/components/ui/branched-menu";

type Project = {
  id: string;
  menuLabel: string;
  category: string;
  title: string;
  monogram: string;
  icon: IconSvgElement;
  time?: string;
  dateTime?: string;
  meta: string;
  description: string;
  highlights: string[];
  tags: string[];
  link?: string;
  linkLabel?: string;
  note: string;
};

const PROJECTS: Record<string, Project> = {
  guce: {
    id: "guce",
    menuLabel: "GUCE CI Website",
    category: "Institutional Web",
    title: "GUCE CI Institutional Website",
    monogram: "GUCE",
    icon: Globe02Icon,
    time: "November 2025",
    dateTime: "2025-11",
    meta: "Institutional Web Redesign",
    description:
      "Redesigned the GUCE CI institutional website on WordPress with a modern frontend, and extended it with a custom plugin that publishes the platform's operational statistics.",
    highlights: [
      "Modern, WordPress-based website architecture",
      "guce-stat, a custom WordPress plugin added in June 2026",
      "Fetches and displays FDI, RFCV, CAA, and ACV statistics on the site",
    ],
    tags: ["WordPress", "Custom Plugin", "Public Sector", "Statistics"],
    link: "https://www.gucecotedivoire.ci/",
    linkLabel: "gucecotedivoire.ci",
    note: "Live public website",
  },
  pwic: {
    id: "pwic",
    menuLabel: "PWIC Trade Portal",
    category: "Government Portal",
    title: "Côte d’Ivoire Trade Information Portal – PWIC",
    monogram: "PWIC",
    icon: Layers01Icon,
    time: "November 2025",
    dateTime: "2025-11",
    meta: "Government Portal Redesign",
    description:
      "Redesigned and deployed Côte d’Ivoire's trade information portal on WordPress, giving the public website a modern interface.",
    highlights: [
      "Website built and deployed on WordPress",
      "Modern redesign of the public-facing interface",
      "Integrated SEO sitemaps and analytics tracking",
    ],
    tags: ["WordPress", "SEO", "Analytics", "Government"],
    link: "https://pwic.gouv.ci/",
    linkLabel: "pwic.gouv.ci",
    note: "Live government portal",
  },
  accountrequest: {
    id: "accountrequest",
    menuLabel: "AccountRequest",
    category: "Enterprise Onboarding",
    title: "AccountRequest Onboarding Platform",
    monogram: "AR",
    icon: Settings02Icon,
    time: "2026",
    dateTime: "2026",
    meta: "Enterprise Full-Stack Application",
    description:
      "Built an account onboarding workflow platform for internal teams at GUCE CI, connecting a Grails service layer to a modern web interface.",
    highlights: [
      "Grails backend service using Oracle Database and PostgreSQL",
      "React and Vite frontend interface",
      "Public UUID tokens and custom URL mappings for cleaner endpoints",
    ],
    tags: ["Grails", "React", "Vite", "Oracle", "PostgreSQL"],
    link: "https://accountrequest.guce.gouv.ci/accountRequest/",
    linkLabel: "accountrequest.guce.gouv.ci",
    note: "Internal GUCE CI onboarding workflow",
  },
  gescom: {
    id: "gescom",
    menuLabel: "gescom Microservices",
    category: "Enterprise Systems",
    title: "gescom Microservices System",
    monogram: "GES",
    icon: Database02Icon,
    time: "2026",
    dateTime: "2026",
    meta: "Multi-Module Architecture",
    description:
      "Developed a modular commercial management system handling orders, payments, banking verification, and HTTP email notifications.",
    highlights: [
      "Backend services built with Spring Boot, Gradle, and MySQL",
      "Frontend built with Next.js and React",
    ],
    tags: ["Spring Boot", "Gradle", "MySQL", "Next.js", "React"],
    note: "Private internal build",
  },
  cetram: {
    id: "cetram",
    menuLabel: "CETRAM Afrique",
    category: "Think Tank Platform",
    title: "CETRAM Afrique",
    monogram: "CA",
    icon: PaintBoardIcon,
    meta: "Developer & Administrator — Think Tank Website",
    description:
      "Designed and built the website of CETRAM Afrique, a pan-African think tank providing expertise, strategic consulting, and innovation in transport, logistics, and mobility.",
    highlights: [
      "Frontend built with React, Vite (pnpm), Tailwind CSS, and Framer Motion",
      "Website development and deployment",
      "Ongoing administration, updates, and technical maintenance",
    ],
    tags: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    link: "https://cetram-afrique.com/",
    linkLabel: "cetram-afrique.com",
    note: "Ongoing administration & updates",
  },
  oyid: {
    id: "oyid",
    menuLabel: "Fondation OYID",
    category: "NGO Platform",
    title: "Fondation OYID",
    monogram: "OYID",
    icon: Building06Icon,
    meta: "Developer & Administrator — NGO Website",
    description:
      "Designed and built the website of Fondation OYID (ODOMIGA-YE INVEST DEVELOPMENT), an Ivorian non-governmental organization dedicated to inclusive finance and empowerment.",
    highlights: [
      "Frontend built with React, Vite (pnpm), Tailwind CSS, and Framer Motion",
      "Website development and deployment",
      "Ongoing administration, updates, and technical maintenance",
    ],
    tags: ["React", "Vite", "Tailwind CSS", "Framer Motion"],
    link: "https://oyidfoundation.org/",
    linkLabel: "oyidfoundation.org",
    note: "Ongoing administration & updates",
  },
  psd: {
    id: "psd",
    menuLabel: "Promotion Saint Daniel",
    category: "Business Tool",
    title: "Promotion Saint Daniel Web App",
    monogram: "PSD",
    icon: ShoppingBag01Icon,
    time: "October 2026",
    dateTime: "2026-10",
    meta: "Mobile-First Business Tool",
    description:
      "Created and deployed a mobile-first generator for proforma invoices and delivery notes.",
    highlights: ["Built with React and deployed via GitHub and Netlify"],
    tags: ["React", "Netlify", "GitHub"],
    link: "https://promotionsaintdaniel.netlify.app/",
    linkLabel: "promotionsaintdaniel.netlify.app",
    note: "Deployed on Netlify",
  },
};

const GROUPS: { label: string; ids: string[] }[] = [
  { label: "Institutional portals", ids: ["guce", "pwic"] },
  { label: "Enterprise systems", ids: ["accountrequest", "gescom"] },
  { label: "Organization sites", ids: ["cetram", "oyid"] },
  { label: "Business tools", ids: ["psd"] },
];

const PROJECT_ORDER = GROUPS.flatMap((group) => group.ids);

const MENU_ITEMS: BranchedMenuItem[] = GROUPS.map((group) => ({
  label: group.label,
  children: group.ids.map((id) => {
    const project = PROJECTS[id];
    return { value: id, label: project.menuLabel, icon: project.icon };
  }),
}));

export function WorkShowcase() {
  const [activeId, setActiveId] = useState("guce");
  const project = PROJECTS[activeId] ?? PROJECTS.guce;
  const projectNumber = String(PROJECT_ORDER.indexOf(project.id) + 1).padStart(
    2,
    "0",
  );

  return (
    <div className="work__layout">
      <aside className="work__sidebar" aria-label="Selected work index">
        <div className="work__sidebar-head">
          <p className="work__sidebar-kicker">Project Index</p>
          <span className="work__sidebar-count">{PROJECT_ORDER.length} builds</span>
        </div>

        <BranchedMenu
          items={MENU_ITEMS}
          defaultOpen={[0]}
          defaultActive="guce"
          onSelect={(value) => setActiveId(value)}
          color="#eef1ff"
          accentColor="#fdcd5f"
          lineColor="#4651a0"
          width={280}
          rowHeight={38}
          indent={42}
          trunk={14}
          radius={10}
          lineWidth={1.5}
          fontSize={14}
          drawDuration={450}
          foldDuration={320}
          className="work__menu"
        />

        <p className="work__sidebar-note">
          <span className="work__sidebar-note-dot" aria-hidden="true" />
          Select a branch to explore a project
        </p>
      </aside>

      <article
        key={project.id}
        className="work-feature"
        aria-live="polite"
        aria-label={`${project.title} — project details`}
      >
        <div className="work-feature__top">
          <span className="work-feature__id">
            <span className="work-feature__number">{projectNumber}</span>
            <span aria-hidden="true">/</span>
            <span>{String(PROJECT_ORDER.length).padStart(2, "0")}</span>
          </span>
          <span className="work-feature__category">{project.category}</span>
        </div>

        <div className="work-feature__intro">
          <div>
            <h3 className="work-feature__title">
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {project.title}
                </a>
              ) : (
                project.title
              )}
            </h3>
            <p className="work-feature__meta">
              {project.time ? (
                <>
                  <time dateTime={project.dateTime}>{project.time}</time>
                  <span aria-hidden="true">—</span>
                </>
              ) : null}
              <span>{project.meta}</span>
            </p>
            <p className="work-feature__desc">{project.description}</p>
          </div>

          <div className="work-feature__emblem" aria-hidden="true">
            <span>{project.monogram}</span>
            <HugeiconsIcon icon={project.icon} size={18} strokeWidth={1.8} />
          </div>
        </div>

        <div className="work-feature__body">
          <div className="work-feature__panel work-feature__highlights">
            <h4 className="work-feature__label">Technical highlights</h4>
            <ul>
              {project.highlights.map((highlight) => (
                <li key={highlight}>
                  <HugeiconsIcon
                    icon={CheckmarkCircle02Icon}
                    size={18}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="work-feature__panel work-feature__stack">
            <h4 className="work-feature__label">Stack &amp; focus</h4>
            <ul className="work-feature__tags">
              {project.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="work-feature__footer">
          {project.link ? (
            <a
              className="work-feature__cta"
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Visit live project</span>
              <HugeiconsIcon
                icon={ArrowUpRight01Icon}
                size={16}
                strokeWidth={2}
                aria-hidden="true"
              />
            </a>
          ) : (
            <span className="work-feature__status">
              <HugeiconsIcon
                icon={Briefcase01Icon}
                size={16}
                strokeWidth={1.8}
                aria-hidden="true"
              />
              Internal enterprise system
            </span>
          )}
          <span className="work-feature__note">
            {project.linkLabel ? `${project.linkLabel} · ` : null}
            {project.note}
          </span>
        </div>
      </article>
    </div>
  );
}
