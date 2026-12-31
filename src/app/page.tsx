import { SiteHeader } from "@/components/site-header";
import { ContactLinks } from "@/components/contact-links";
import { SiteFooter } from "@/components/site-footer";
import ShapeWaves from "@/components/ui/shape-waves";
import FlipCard from "@/components/ui/flip-card";
import { VideoIntro } from "@/components/ui/video-intro";
import Image from "next/image";

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main>
        <section id="home" className="hero">
          <div className="hero__field" aria-hidden="true">
            <ShapeWaves
              text="</>"
              fontFamily='"Roboto", Arial, sans-serif'
              fontWeight={800}
              textSize={0.36}
              shapes="mixed"
              cellSize={12}
              dotSize={0.74}
              color="#4051c7"
              hoverColor="#fdcd5f"
              backgroundColor="#14173a"
              speed={0.85}
              scale={1.15}
              contrast={1.05}
              brightness={0.42}
              flow={0.45}
              direction={22}
              fade={0.32}
              interactive
              splashRadius={55}
              splashStrength={0.5}
              glow={0.5}
              intro
              introDuration={1.5}
            />
          </div>
          <div className="hero__scrim" aria-hidden="true" />

          <div className="hero__content">
            <p className="hero__eyebrow">
              <span className="hero__eyebrow-dot" aria-hidden="true" />
              Full-Stack Web &amp; Application Developer
            </p>
            <h1 className="hero__title">
              Building Reliable <span className="hero__title-accent">Enterprise &amp; Web Applications</span>
            </h1>
            <p className="hero__lead">
              Hi, I&apos;m <strong>Kouadio Patrick Konan</strong>, a full-stack web and application developer based in Abidjan, Côte d&apos;Ivoire.
              I design and build robust backends, responsive web interfaces, and tailored digital tools.
            </p>
            <div className="hero__actions">
              <a className="hero__cta hero__cta--primary" href="#work">
                Explore my projects
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </a>
              <a className="hero__cta hero__cta--secondary" href="#contact">Get in touch</a>
            </div>
            <ul className="hero__meta">
              <li>
                <span className="hero__meta-label">Currently</span>
                <strong>Full-Stack Developer at GUCE CI</strong>
              </li>
              <li>
                <span className="hero__meta-label">Based in</span>
                <strong>Abidjan, Côte d&apos;Ivoire</strong>
              </li>
              <li>
                <span className="hero__meta-label">Certified</span>
                <strong>Professional Scrum Master I</strong>
              </li>
            </ul>
          </div>

          <p className="hero__hint" aria-hidden="true">
            <span className="hero__hint-dot" />
            Move your cursor to ripple
          </p>
        </section>

        <section id="about" className="about">
          <div className="about__inner">
            <figure className="about__media">
              <FlipCard
                className="about__flip"
                width={360}
                height={460}
                radius={26}
                background="#14173a"
                color="#f5f7ff"
                shadowColor="#2d3278"
                shadowOpacity={0.32}
                glareOpacity={0.18}
                tiltMax={10}
                hoverScale={1.02}
                ariaLabel="Flip card to view a short profile of Kouadio Patrick Konan"
                front={
                  <div className="about-card-front">
                    <Image
                      src="/images/patrick-konan.jpg"
                      alt="Portrait de Kouadio Patrick Konan"
                      fill
                      sizes="(max-width: 600px) 80vw, 360px"
                      style={{
                        objectFit: "cover",
                        objectPosition: "center 30%",
                      }}
                    />
                    <div className="about-card-front__shade" aria-hidden="true" />
                    <span className="about-card-front__badge">Full-Stack Developer</span>
                  </div>
                }
                back={
                  <div className="about-card-back">
                    <span className="about-card-back__eyebrow">Profile</span>
                    <div className="about-card-back__identity">
                      <span className="about-card-back__monogram">KP</span>
                      <div>
                        <h3>Kouadio Patrick Konan</h3>
                        <p>Full-Stack Web &amp; Application Developer</p>
                      </div>
                    </div>
                    <ul className="about-card-back__list">
                      <li><span>Company</span><strong>GUCE CI</strong></li>
                      <li><span>Education</span><strong>MSc Computer Science (in progress)</strong></li>
                      <li><span>Certification</span><strong>Professional Scrum Master I</strong></li>
                    </ul>
                    <div className="about-card-back__footer">
                      <span>Abidjan, Côte d&apos;Ivoire</span>
                      <span className="about-card-back__pill">Click to flip back</span>
                    </div>
                  </div>
                }
              />
              <figcaption className="about__caption">
                <span>Kouadio Patrick Konan — Abidjan, Côte d&apos;Ivoire</span>
                <span className="about__flip-hint">Click or drag to flip</span>
              </figcaption>
            </figure>

            <div className="about__main">
              <p className="about__eyebrow">
                <span className="about__eyebrow-dot" aria-hidden="true" />
                01 — Profile
              </p>
              <h2 className="about__title">
                About <span className="about__title-accent">Me</span>
              </h2>
              <p className="about__lead">
                I work as a full-stack web and application developer at <strong>GUCE CI</strong>{" "}
                (<em>Guichet Unique du Commerce Extérieur de Côte d&apos;Ivoire</em>), where I contribute to enterprise portals,
                onboarding platforms, API integrations, and institutional website administration. Alongside my day-to-day engineering work,
                I am currently enrolled in a Master of Science in Computer Science program with Woolf and GoMyCode Côte d&apos;Ivoire.
              </p>

              <div className="about__panel about__facts">
                <h3 className="about__panel-title">Quick Facts</h3>
                <ul className="about__facts-list">
                  <li>
                    <span className="about__fact-label">Location</span>
                    <span className="about__fact-value">Abidjan, Côte d&apos;Ivoire</span>
                  </li>
                  <li>
                    <span className="about__fact-label">Languages</span>
                    <span className="about__fact-value">French (native), English (working proficiency)</span>
                  </li>
                  <li>
                    <span className="about__fact-label">Focus</span>
                    <span className="about__fact-value">Enterprise Java/Spring Boot &amp; Grails backends, React/Vite frontends, and relational databases</span>
                  </li>
                  <li className="about__fact--link">
                    <span className="about__fact-label">GitHub</span>
                    <a href="https://github.com/mbomapatjean-afk" target="_blank" rel="noopener noreferrer">@mbomapatjean-afk</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="video-introduction" className="video-showcase">
          <div className="video-showcase__inner">
            <div className="video-showcase__head">
              <p className="video-showcase__eyebrow">02 — Watch</p>
              <h2 className="video-showcase__title">
                Video <span>Introduction</span>
              </h2>
            </div>

            <figure className="video-showcase__figure">
              <VideoIntro />
              <figcaption className="video-showcase__caption">
                <span>A short introduction to my journey and engineering approach.</span>
                <span className="video-showcase__meta">Kouadio Patrick Konan · Full-Stack Developer</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section id="work">
          <h2>Selected Work</h2>
          <p>Here are several enterprise, institutional, and web applications I have designed, built, or maintained.</p>

          <article>
            <a href="https://www.gucecotedivoire.ci/" target="_blank" rel="noopener noreferrer"><h3>GUCE CI Institutional Website (gucecotedivoire.ci)</h3></a>
            <p><time dateTime="2025-11">November 2025</time> — Institutional Web Redesign</p>
            <p>Redesigned the GUCE CI institutional website on WordPress with a modern frontend, and extended it with a custom plugin that publishes the platform&apos;s operational statistics.</p>
            <details>
              <summary>Technical highlights</summary>
              <ul>
                <li>Modern, WordPress-based website architecture</li>
                <li><strong>guce-stat</strong>, a custom WordPress plugin added in <time dateTime="2026-06">June 2026</time></li>
                <li>Plugin fetches and displays FDI, RFCV, CAA, and ACV statistics on the site</li>
              </ul>
            </details>
          </article>

          <article>
            <a href="https://pwic.gouv.ci/" target="_blank" rel="noopener noreferrer"><h3>Côte d’Ivoire Trade Information Portal – PWIC</h3></a>
            <p><time dateTime="2025-11">November 2025</time> — Government Portal Redesign</p>
            <p>Redesigned and deployed Côte d’Ivoire&apos;s trade information portal on WordPress, giving the public website a modern interface.</p>
            <details>
              <summary>Technical highlights</summary>
              <ul>
                <li>Website built and deployed on WordPress</li>
                <li>Modern redesign of the public-facing interface</li>
                <li>Integrated SEO sitemaps and analytics tracking</li>
              </ul>
            </details>
          </article>

          <article>
            <a href="https://accountrequest.guce.gouv.ci/accountRequest/" target="_blank" rel="noopener noreferrer"><h3>AccountRequest Onboarding Platform</h3></a>
            <p><time dateTime="2026">2026</time> — Enterprise Full-Stack Application</p>
            <p>Built an account onboarding workflow platform for internal teams at GUCE CI, connecting a Grails service layer to a modern web interface.</p>
            <details>
              <summary>Technical highlights</summary>
              <ul>
                <li>Grails backend service using Oracle Database and PostgreSQL</li>
                <li>React and Vite frontend interface</li>
                <li>Public UUID tokens and custom URL mappings for cleaner endpoints</li>
              </ul>
            </details>
          </article>

          <article>
            <a href="https://cetram-afrique.com/" target="_blank" rel="noopener noreferrer"><h3>CETRAM Afrique (cetram-afrique.com)</h3></a>
            <p>Developer &amp; Administrator — Think Tank Website</p>
            <p>Designed and built the website of CETRAM Afrique, a pan-African think tank providing expertise, strategic consulting, and innovation in transport, logistics, and mobility.</p>
            <details>
              <summary>Technical highlights</summary>
              <ul>
                <li>Frontend built with React, Vite (pnpm), Tailwind CSS, and Framer Motion</li>
                <li>Website development and deployment</li>
                <li>Ongoing administration, updates, and technical maintenance</li>
              </ul>
            </details>
          </article>

          <article>
            <a href="https://oyidfoundation.org/" target="_blank" rel="noopener noreferrer"><h3>Fondation OYID (oyidfoundation.org)</h3></a>
            <p>Developer &amp; Administrator — NGO Website</p>
            <p>Designed and built the website of Fondation OYID (ODOMIGA-YE INVEST DEVELOPMENT), an Ivorian non-governmental organization dedicated to inclusive finance and empowerment.</p>
            <details>
              <summary>Technical highlights</summary>
              <ul>
                <li>Frontend built with React, Vite (pnpm), Tailwind CSS, and Framer Motion</li>
                <li>Website development and deployment</li>
                <li>Ongoing administration, updates, and technical maintenance</li>
              </ul>
            </details>
          </article>

          <article>
            <h3>gescom Microservices System</h3>
            <p><time dateTime="2026">2026</time> — Multi-Module Architecture</p>
            <p>Developed a modular commercial management system handling orders, payments, banking verification, and HTTP email notifications.</p>
            <details>
              <summary>Technical highlights</summary>
              <ul>
                <li>Backend services built with Spring Boot, Gradle, and MySQL</li>
                <li>Frontend built with Next.js and React</li>
              </ul>
            </details>
          </article>

          <article>
            <h3>Promotion Saint Daniel (psd) Web App (<a href="https://promotionsaintdaniel.netlify.app/" target="_blank" rel="noopener noreferrer">psd.app</a>)</h3>
            <p><time dateTime="2026-10">October 2026</time> — Mobile-First Business Tool</p>
            <p>Created and deployed a mobile-first generator for proforma invoices and delivery notes.</p>
            <details>
              <summary>Technical highlights</summary>
              <ul>
                <li>Built with React and deployed via GitHub and Netlify</li>
              </ul>
            </details>
          </article>

          <p>
            Browse more projects and coursework repositories on{" "}
            <a href="https://github.com/mbomapatjean-afk" target="_blank" rel="noopener noreferrer">GitHub (@mbomapatjean-afk)</a>.
          </p>
        </section>

        <section id="resume">
          <h2>Resume</h2>
          <h3>Technical Skills</h3>
          <ul>
            <li><strong>Backend:</strong> Java (8, 17, 21), Spring Boot 3.x, Groovy, Grails, PHP, C# / .NET Core</li>
            <li><strong>Frontend:</strong> HTML5, React (including React 19), Vite, Next.js, Tailwind CSS, Bootstrap, jQuery</li>
            <li><strong>Databases:</strong> PostgreSQL, Oracle Database (PL/SQL), MySQL, Microsoft SQL Server</li>
            <li><strong>Tools &amp; CMS:</strong> IntelliJ IDEA, VS Code, Git, Docker, Postman, WordPress (Elementor, Contact Form 7)</li>
          </ul>

          <h3>Experience, Education &amp; Certification</h3>
          <table>
            <caption>Summary of Experience, Education, and Credentials</caption>
            <thead>
              <tr>
                <th scope="col">Period</th>
                <th scope="col">Role / Credential</th>
                <th scope="col">Organization</th>
                <th scope="col">Key Focus</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Present</td>
                <td>Full-Stack Web &amp; Application Developer</td>
                <td>GUCE CI (Abidjan)</td>
                <td>Enterprise platforms, REST APIs, institutional portals, Oracle &amp; PostgreSQL</td>
              </tr>
              <tr>
                <td>2026 – Present</td>
                <td>MSc in Computer Science (In Progress)</td>
                <td>Woolf &amp; GoMyCode Côte d&apos;Ivoire</td>
                <td>Software engineering fundamentals, Git workflows, web development</td>
              </tr>
              <tr>
                <td>Certified</td>
                <td>Professional Scrum Master I (PSM I)</td>
                <td>Scrum.org</td>
                <td>Agile delivery, iterative collaboration, and Scrum framework</td>
              </tr>
            </tbody>
          </table>

          <h3>How I Approach a Project</h3>
          <ol>
            <li>Clarify user requirements, edge cases, and business rules.</li>
            <li>Design clean database schemas, API contracts, and URL structures.</li>
            <li>Implement modular, readable backend and frontend code.</li>
            <li>Test workflows, containerize with Docker when needed, and deploy reliably.</li>
          </ol>

          <p>Want a PDF version of my full CV? <a href="#contact">Get in touch</a>.</p>
        </section>

        <section id="contact">
          <h2>Contact Me</h2>
          <p>Have a project in mind or a technical question? The best way to reach me is directly on WhatsApp or send me mail.</p>
          <div className="contact-card">
            <p>I usually respond within a few hours.</p>
            <ContactLinks />
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
