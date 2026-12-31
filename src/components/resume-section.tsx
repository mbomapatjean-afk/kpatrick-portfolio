import {
  ArrowRight,
  Award,
  BriefcaseBusiness,
  Code2,
  Database,
  FileText,
  GraduationCap,
  MonitorSmartphone,
  Rocket,
  Search,
  Server,
  Sparkles,
  Workflow,
  Wrench,
  type LucideIcon,
} from "lucide-react";

type SkillGroup = {
  title: string;
  icon: LucideIcon;
  items: string[];
};

const skillGroups: SkillGroup[] = [
  {
    title: "Backend",
    icon: Server,
    items: [
      "Java (8, 17, 21)",
      "Spring Boot 3.x",
      "Groovy",
      "Grails",
      "PHP",
      "C# / .NET Core",
    ],
  },
  {
    title: "Frontend",
    icon: MonitorSmartphone,
    items: [
      "HTML5",
      "React (including React 19)",
      "Vite",
      "Next.js",
      "Tailwind CSS",
      "Bootstrap",
      "jQuery",
    ],
  },
  {
    title: "Databases",
    icon: Database,
    items: [
      "PostgreSQL",
      "Oracle Database (PL/SQL)",
      "MySQL",
      "Microsoft SQL Server",
    ],
  },
  {
    title: "Tools & CMS",
    icon: Wrench,
    items: [
      "IntelliJ IDEA",
      "VS Code",
      "Git",
      "Docker",
      "Postman",
      "WordPress (Elementor, Contact Form 7)",
    ],
  },
];

type Credential = {
  kind: string;
  icon: LucideIcon;
  period: string;
  role: string;
  org: string;
  focus: string;
};

const credentials: Credential[] = [
  {
    kind: "Experience",
    icon: BriefcaseBusiness,
    period: "Present",
    role: "Full-Stack Web & Application Developer",
    org: "GUCE CI (Abidjan)",
    focus: "Enterprise platforms, REST APIs, institutional portals, Oracle & PostgreSQL",
  },
  {
    kind: "Education",
    icon: GraduationCap,
    period: "2026 – Present",
    role: "MSc in Computer Science (In Progress)",
    org: "Woolf & GoMyCode Côte d'Ivoire",
    focus: "Software engineering fundamentals, Git workflows, web development",
  },
  {
    kind: "Certification",
    icon: Award,
    period: "Certified",
    role: "Professional Scrum Master I (PSM I)",
    org: "Scrum.org",
    focus: "Agile delivery, iterative collaboration, and Scrum framework",
  },
];

const processSteps = [
  {
    icon: Search,
    title: "Clarify requirements",
    copy: "Clarify user requirements, edge cases, and business rules.",
  },
  {
    icon: Workflow,
    title: "Design the structure",
    copy: "Design clean database schemas, API contracts, and URL structures.",
  },
  {
    icon: Code2,
    title: "Build modular code",
    copy: "Implement modular, readable backend and frontend code.",
  },
  {
    icon: Rocket,
    title: "Test and deploy",
    copy: "Test workflows, containerize with Docker when needed, and deploy reliably.",
  },
];

export function ResumeSection() {
  return (
    <section id="resume" className="resume" aria-labelledby="resume-title">
      <div className="resume__inner">
        <div className="resume__head">
          <div className="resume__heading">
            <p className="resume__eyebrow">
              <span className="resume__eyebrow-dot" aria-hidden="true" />
              04 — Resume
            </p>
            <h2 id="resume-title" className="resume__title">
              Resume <span>&amp; Expertise</span>
            </h2>
          </div>
          <p className="resume__lead">
            A concise overview of the tools I work with, the experience behind them,
            and how I approach every build.
          </p>
        </div>

        <div className="resume__skills">
          <div className="resume__block-head">
            <div className="resume__block-title">
              <span className="resume__block-icon" aria-hidden="true">
                <Sparkles size={15} strokeWidth={2.2} />
              </span>
              <h3>Technical Skills</h3>
            </div>
            <span className="resume__block-meta">04 disciplines</span>
          </div>

          <div className="resume__skill-grid">
            {skillGroups.map(({ title, icon: Icon, items }) => (
              <div className="resume__skill-card" key={title}>
                <div className="resume__skill-head">
                  <span className="resume__skill-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={2} />
                  </span>
                  <h4>{title}</h4>
                  <span className="resume__skill-count" aria-label={`${items.length} skills`}>
                    {items.length}
                  </span>
                </div>
                <ul className="resume__chips">
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="resume__lower">
          <div className="resume__panel">
            <div className="resume__block-head">
              <div className="resume__block-title">
                <span className="resume__block-icon" aria-hidden="true">
                  <BriefcaseBusiness size={15} strokeWidth={2.2} />
                </span>
                <h3>Experience, Education &amp; Certification</h3>
              </div>
              <span className="resume__block-meta">03 milestones</span>
            </div>

            <ol className="resume__timeline">
              {credentials.map(({ kind, icon: Icon, period, role, org, focus }) => (
                <li className="resume__timeline-item" key={role}>
                  <span className="resume__timeline-marker" aria-hidden="true">
                    <Icon size={17} strokeWidth={2} />
                  </span>
                  <div className="resume__timeline-body">
                    <div className="resume__timeline-meta">
                      <span className="resume__timeline-kind">{kind}</span>
                      <span className="resume__timeline-period">{period}</span>
                    </div>
                    <h4>{role}</h4>
                    <p className="resume__timeline-org">{org}</p>
                    <p className="resume__timeline-focus">{focus}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="resume__panel">
            <div className="resume__block-head">
              <div className="resume__block-title">
                <span className="resume__block-icon" aria-hidden="true">
                  <Workflow size={15} strokeWidth={2.2} />
                </span>
                <h3>How I Approach a Project</h3>
              </div>
              <span className="resume__block-meta">04 steps</span>
            </div>

            <ol className="resume__process">
              {processSteps.map(({ icon: Icon, title, copy }, index) => (
                <li key={title}>
                  <div className="resume__process-top">
                    <span className="resume__process-num" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="resume__process-icon" aria-hidden="true">
                      <Icon size={16} strokeWidth={2} />
                    </span>
                    <h4>{title}</h4>
                  </div>
                  <p>{copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <div className="resume__cta">
          <div className="resume__cta-copy">
            <span className="resume__cta-icon" aria-hidden="true">
              <FileText size={22} strokeWidth={2} />
            </span>
            <div>
              <h3>Want a PDF version of my full CV?</h3>
              <p>Get in touch and I&apos;ll send you the complete document.</p>
            </div>
          </div>
          <a className="resume__cta-link" href="#contact">
            Get in touch
            <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
