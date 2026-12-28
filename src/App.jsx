import { useEffect, useState } from "react";
import EdgeDial from "./components/EdgeDial";
import HeroOrb from "./components/HeroOrbs";
import ProjectVisual from "./components/ProjectVisual";
import {
  ABOUT,
  CREDENTIALS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from "./data/projects";
import { useScrollReveal } from "./utils/useReveal";
import "./App.css";

const DIAL_SECTIONS = [
  { id: "top", code: "00", label: "00 // TOP" },
  { id: "work", code: "01", label: "01 // WORK" },
  { id: "about", code: "02", label: "02 // ABOUT" },
  { id: "skills", code: "03", label: "03 // SKILLS" },
  { id: "credentials", code: "04", label: "04 // EDU" },
  { id: "contact", code: "05", label: "05 // CONTACT" },
];

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeNav, setActiveNav] = useState("work");
  const [selectedSkillId, setSelectedSkillId] = useState(SKILL_CATEGORIES[0].id);
  const [activeProject, setActiveProject] = useState(null);

  useScrollReveal();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = ["work", "about", "contact"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180 && rect.bottom >= 180) {
            setActiveNav(id);
            break;
          }
        }
      }
    };

    const onKeyDown = (e) => {
      if (e.key === "Escape") setActiveProject(null);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const currentCategory =
    SKILL_CATEGORIES.find((cat) => cat.id === selectedSkillId) ||
    SKILL_CATEGORIES[0];

  const relatedProjects = PROJECTS.filter((p) =>
    currentCategory.relatedProjectIds.includes(p.id)
  );

  return (
    <div className="site-wrapper">
      <EdgeDial sections={DIAL_SECTIONS} />

      {/* Sticky Navigation */}
      <header className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
        <div className="container navbar__inner">
          <a href="#top" className="navbar__brand">
            {PROFILE.brand}
          </a>

          <nav className="navbar__links" aria-label="Primary Navigation">
            <a
              href="#work"
              className={activeNav === "work" ? "is-active" : ""}
            >
              Work
            </a>
            <a
              href="#about"
              className={activeNav === "about" ? "is-active" : ""}
            >
              About
            </a>
            <a
              href="#contact"
              className={activeNav === "contact" ? "is-active" : ""}
            >
              Contact
            </a>
            <a href={PROFILE.resumeUrl} download className="navbar__pill">
              Resume ↗
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* 01 — Hero Section */}
        <section className="hero">
          <div className="hero__glow" aria-hidden="true" />
          <div className="container hero__grid">
            <div className="hero__content">
              <div className="status-badge">
                <span className="status-badge__dot" />
                <span>{PROFILE.availability}</span>
              </div>

              <h1 className="hero__headline">{PROFILE.headline}</h1>
              <p className="hero__intro">{PROFILE.intro}</p>

              <div className="hero__actions">
                <a href="#work" className="btn btn--primary">
                  Explore My Work ↗
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--secondary"
                >
                  GitHub
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download
                  className="btn btn--ghost"
                >
                  Download Resume
                </a>
              </div>
            </div>

            <div className="hero__visual">
              <HeroOrb />
            </div>
          </div>
        </section>

        {/* 02 — Selected Work */}
        <section id="work" className="section">
          <div className="container">
            <div className="section__header" data-reveal>
              <span className="mono-label">01 / SELECTED WORK</span>
              <h2 className="section__title">Things I&apos;ve built.</h2>
              <p className="section__subtitle">
                Selected projects exploring machine learning, AI applications,
                data analytics and engineering.
              </p>
            </div>

            <div className="projects-grid">
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  data-reveal
                  className="project-card"
                  onPointerMove={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    e.currentTarget.style.setProperty(
                      "--mx",
                      `${e.clientX - rect.left}px`
                    );
                    e.currentTarget.style.setProperty(
                      "--my",
                      `${e.clientY - rect.top}px`
                    );
                  }}
                  onClick={() => setActiveProject(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveProject(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Explore case study for ${project.title}`}
                >
                  <ProjectVisual project={project} />

                  <div className="project-card__body">
                    <h3 className="project-card__title">{project.title}</h3>
                    <p className="project-card__summary">{project.summary}</p>

                    <div className="tag-row">
                      {project.stack.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="project-card__footer">
                      <span className="project-card__cta">
                        View Project <span className="arrow">→</span>
                      </span>
                      <div
                        className="project-card__ext"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                        >
                          GitHub ↗
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Live ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 03 — About Me */}
        <section id="about" className="section section--alt">
          <div className="container about-grid" data-reveal>
            <div className="about-grid__copy">
              <span className="mono-label">02 / ABOUT ME</span>
              <h2 className="section__title">{ABOUT.heading}</h2>
              <p className="about-grid__text">{ABOUT.intro}</p>

              <div className="highlights-row">
                {ABOUT.highlights.map((item) => (
                  <div key={item} className="highlight-pill">
                    <span className="highlight-pill__dot" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="about-grid__panel" aria-hidden="true">
              <div className="architecture-card">
                <span className="mono-label">ENGINEERING FOCUS</span>
                <div className="arch-node">01. Data Ingestion &amp; Modeling</div>
                <div className="arch-node">02. Applied ML &amp; LLM Workflows</div>
                <div className="arch-node">03. Interactive Web Delivery</div>
              </div>
            </div>
          </div>
        </section>

        {/* 04 — Technical Expertise */}
        <section id="skills" className="section">
          <div className="container">
            <div className="section__header" data-reveal>
              <span className="mono-label">03 / TECHNICAL EXPERTISE</span>
              <h2 className="section__title">Tools behind the work.</h2>
            </div>

            <div
              className="skill-tabs"
              role="tablist"
              aria-label="Technical skill categories"
            >
              {SKILL_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={cat.id === selectedSkillId}
                  className={`skill-tab ${
                    cat.id === selectedSkillId ? "is-active" : ""
                  }`}
                  onClick={() => setSelectedSkillId(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="skill-panel" role="tabpanel" data-reveal>
              <div className="skill-panel__chips">
                {currentCategory.items.map((tech) => (
                  <span key={tech} className="skill-chip">
                    {tech}
                  </span>
                ))}
              </div>

              {relatedProjects.length > 0 && (
                <div className="skill-panel__related">
                  <span className="mono-label">APPLIED IN:</span>
                  <div className="related-links">
                    {relatedProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        className="related-btn"
                        onClick={() => setActiveProject(proj)}
                      >
                        {proj.title} ↗
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 05 — Education & Credentials */}
        <section id="credentials" className="section section--alt">
          <div className="container">
            <div className="section__header" data-reveal>
              <span className="mono-label">04 / EDUCATION &amp; CREDENTIALS</span>
              <h2 className="section__title">Learning never stops.</h2>
            </div>

            <div className="edu-card" data-reveal>
              <div>
                <span className="mono-label">DEGREE · {EDUCATION.period}</span>
                <h3 className="edu-card__degree">{EDUCATION.degree}</h3>
                <p className="edu-card__inst">{EDUCATION.institution}</p>
              </div>
              <span className="edu-card__score">{EDUCATION.score}</span>
            </div>

            <div className="credentials-grid">
              {CREDENTIALS.map((cred) => (
                <div key={cred.title} className="cred-card" data-reveal>
                  <span className="cred-card__type">{cred.type}</span>
                  <h3 className="cred-card__title">{cred.title}</h3>
                  <p className="cred-card__issuer">{cred.issuer}</p>
                  <div className="cred-card__footer">
                    <span className="cred-card__date">{cred.date}</span>
                    {cred.verifyUrl && (
                      <a
                        href={cred.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="related-btn"
                      >
                        Verify ↗
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 06 — Contact */}
        <section id="contact" className="section contact-section">
          <div className="contact-section__glow" aria-hidden="true" />
          <div className="container contact-box" data-reveal>
            <span className="mono-label">05 / CONTACT</span>
            <h2 className="contact-box__title">
              Have an interesting problem? Let&apos;s build something.
            </h2>
            <p className="contact-box__text">
              Open to AI/ML, Python development and data engineering
              opportunities. Always interested in learning, collaborating and
              building useful technology.
            </p>

            <div className="contact-box__actions">
              <a
                href={`mailto:${PROFILE.email}`}
                className="btn btn--primary"
              >
                Get in Touch ↗
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn--secondary"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn--secondary"
              >
                LinkedIn
              </a>
              <a
                href={PROFILE.resumeUrl}
                download
                className="btn btn--ghost"
              >
                Download Resume
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container footer__inner">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <div className="footer__right">
            <span>Built with curiosity.</span>
            <a href="#top" className="back-to-top">
              Back to Top ↑
            </a>
          </div>
        </div>
      </footer>

      {/* Project Detail Drawer */}
      {activeProject && (
        <div
          className="modal-backdrop"
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          <aside
            className="detail-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="detail-drawer__top">
              <span className="mono-label">
                PROJECT {activeProject.code} · {activeProject.category}
              </span>
              <button
                type="button"
                className="close-btn"
                onClick={() => setActiveProject(null)}
              >
                Close ✕
              </button>
            </div>

            <h2 id="drawer-project-title" className="detail-drawer__title">
              {activeProject.title}
            </h2>

            <div className="detail-block">
              <h4>1. Project Overview</h4>
              <p>{activeProject.overview}</p>
            </div>

            <div className="detail-block">
              <h4>2. Problem Being Addressed</h4>
              <p>{activeProject.problem}</p>
            </div>

            <div className="detail-block">
              <h4>3. Dataset &amp; Technologies</h4>
              {activeProject.dataset && (
                <p style={{ marginBottom: "10px" }}>{activeProject.dataset}</p>
              )}
              <div className="tag-row">
                {activeProject.stack.map((tech) => (
                  <span key={tech} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="detail-block">
              <h4>4. Implementation Process</h4>
              <p>{activeProject.implementation}</p>
            </div>

            {activeProject.results && (
              <div className="detail-block">
                <h4>5. Results &amp; Evaluation</h4>
                <p>{activeProject.results}</p>
              </div>
            )}

            <div className="detail-block">
              <h4>6. Challenges &amp; What Was Learned</h4>
              <p>{activeProject.challenges}</p>
            </div>

            <div className="detail-drawer__links">
              <a
                href={activeProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn--primary"
              >
                GitHub Repository ↗
              </a>
              {activeProject.liveUrl && (
                <a
                  href={activeProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn--secondary"
                >
                  Live Demo ↗
                </a>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
