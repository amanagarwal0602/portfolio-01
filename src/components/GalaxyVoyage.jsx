import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Trees,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import GalaxyVoyageCanvas from './GalaxyVoyageCanvas';
import FlightCorridor from './FlightCorridor';
import SpaceShuttle from './SpaceShuttle';
import starPortrait from '../assets/amit-star-portrait.jpg';
import {
  competitiveStats,
  heroStats,
  impactMetrics,
  orbitalMilestones,
  profile,
  projects,
  skillConstellations,
  softSkills,
  spokenLanguages,
} from '../data/portfolioData';

const PLANETS = {
  about: {
    id: 'about',
    number: '01',
    label: 'About Me',
    accent: '#D4AF7F',
    orb: 'radial-gradient(circle at 32% 28%, #fff4d6 0%, #e6b86a 32%, #9f5b1e 72%, #2a1406 100%)',
    hasRing: true,
  },
  skills: {
    id: 'skills',
    number: '02',
    label: 'Skills',
    accent: '#38BDF8',
    orb: 'radial-gradient(circle at 30% 28%, #e0f2fe 0%, #38bdf8 34%, #0369a1 72%, #082f49 100%)',
    hasRing: true,
  },
  projects: {
    id: 'projects',
    number: '03',
    label: 'Projects',
    accent: '#34D399',
    orb: 'radial-gradient(circle at 32% 28%, #d1fae5 0%, #10b981 36%, #065f46 72%, #022c22 100%)',
    hasRing: true,
  },
  experience: {
    id: 'experience',
    number: '04',
    label: 'Experience',
    accent: '#A78BFA',
    orb: 'radial-gradient(circle at 32% 28%, #ede9fe 0%, #8b5cf6 36%, #4c1d95 72%, #1e0a3f 100%)',
    hasRing: true,
  },
  achievements: {
    id: 'achievements',
    number: '05',
    label: 'Achievements',
    accent: '#FB923C',
    orb: 'radial-gradient(circle at 30% 28%, #ffedd5 0%, #fb923c 35%, #9a3412 72%, #431407 100%)',
    hasRing: false,
  },
  contact: {
    id: 'contact',
    number: '06',
    label: 'Contact',
    accent: '#F472B6',
    orb: 'radial-gradient(circle at 32% 28%, #fce7f3 0%, #ec4899 36%, #831843 72%, #2d0517 100%)',
    hasRing: true,
  },
};

const NAV_ITEMS = [
  { id: 'planet-about', label: 'About', color: PLANETS.about.accent },
  { id: 'planet-skills', label: 'Skills', color: PLANETS.skills.accent },
  { id: 'planet-projects', label: 'Projects', color: PLANETS.projects.accent },
  { id: 'planet-experience', label: 'Experience', color: PLANETS.experience.accent },
  { id: 'planet-achievements', label: 'Achievements', color: PLANETS.achievements.accent },
  { id: 'planet-contact', label: 'Contact', color: PLANETS.contact.accent },
];

const STATUS_CLASS = {
  Completed: 'completed',
  'In Progress': 'in-progress',
  Prototype: 'prototype',
};

const PROJECT_FILTERS = ['All', 'Completed', 'In Progress', 'Prototype'];

export default function GalaxyVoyage({ onNavigate }) {
  const [activeId, setActiveId] = useState('planet-about');
  const [projectFilter, setProjectFilter] = useState('All');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -45% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const filteredProjects =
    projectFilter === 'All'
      ? projects
      : projects.filter((p) => p.status === projectFilter);

  return (
    <div className="vg-shell">
      <GalaxyVoyageCanvas />

      {/* Minimal Top Navigation — Scroll Only, Click Optional for Quick Jump */}
      <header className="vg-header">
        <a href="#planet-about" className="vg-brand">
          <span className="vg-monogram">{profile.monogram}</span>
          <span className="vg-brand-name">{profile.name}</span>
        </a>

        <nav className="vg-nav" aria-label="Planet sections">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`vg-nav-link ${activeId === item.id ? 'active' : ''}`}
              style={{ '--pill-color': item.color }}
            >
              <span className="vg-nav-dot" />
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="vg-jungle-btn"
          onClick={() => onNavigate('/jungle')}
          title="Switch to Jungle Portfolio"
        >
          <Trees size={14} />
          <span>Jungle</span>
        </button>
      </header>

      <main className="vg-main">
        {/* =======================================
            PLANET 01 — ABOUT ME (OPENING LANDING)
            ======================================= */}
        <section id="planet-about" className="vg-section vg-hero-section">
          <div className="vg-container">
            <motion.div
              className="vg-hero-banner"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="vg-hero-planet-wrap" aria-hidden="true">
                <div className="vg-hero-ring" />
                <div className="vg-hero-orb" style={{ background: PLANETS.about.orb }}>
                  <div className="vg-orb-shade" />
                </div>
                <motion.div
                  className="vg-hero-rocket"
                  initial={{ x: -95, y: -35, rotate: 24, opacity: 0 }}
                  animate={{ x: 0, y: 0, rotate: -6, opacity: 1 }}
                  transition={{ duration: 1.05, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                >
                  <SpaceShuttle accentColor={PLANETS.about.accent} />
                </motion.div>
              </div>

              <div>
                <div className="vg-kicker" style={{ color: PLANETS.about.accent }}>
                  01 · About Me Planet
                </div>
                <div className="vg-invite-line">
                  Welcome to My About Me Planet — here you&apos;ll get to know who I am, what I build, and my journey.
                </div>
              </div>
            </motion.div>

            <div className="vg-bio-grid">
              <motion.div
                className="vg-panel"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.12 }}
              >
                <h1 className="vg-hero-name">{profile.name}</h1>
                <p className="vg-hero-tagline">{profile.tagline}</p>
                <p className="vg-hero-objective">{profile.objective}</p>

                <div className="vg-bio-actions">
                  <a href={profile.github} target="_blank" rel="noreferrer" className="vg-btn-accent">
                    <GithubIcon size={16} />
                    <span>GitHub</span>
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="vg-btn-ghost">
                    <LinkedinIcon size={16} />
                    <span>LinkedIn</span>
                  </a>
                  <span className="vg-loc-chip">
                    <MapPin size={13} />
                    {profile.location}
                  </span>
                </div>

                <div className="vg-stats-grid">
                  {heroStats.map((st) => (
                    <div key={st.label} className="vg-stat-card">
                      <div className="vg-stat-val">{st.value}</div>
                      <div className="vg-stat-label">{st.label}</div>
                      <div className="vg-stat-sub">{st.sub}</div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                className="vg-portrait-wrap"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.18 }}
              >
                <div className="vg-portrait-ring outer" />
                <div className="vg-portrait-ring inner" />
                <div className="vg-portrait-circle">
                  <img
                    src={starPortrait}
                    alt="Amit Agarwal portrait"
                    className="vg-portrait-img"
                  />
                </div>
              </motion.div>
            </div>

            <div className="vg-scroll-hint">
              <ArrowDown size={14} className="vg-scroll-arrow" />
              <span>Scroll down to launch to Skills Planet</span>
            </div>
          </div>
        </section>

        {/* FLIGHT 01 → 02: ABOUT ME → SKILLS */}
        <FlightCorridor
          fromPlanet={PLANETS.about}
          toPlanet={PLANETS.skills}
          welcomeTitle="Welcome to Skills Planet"
          welcomeText="Here you'll see the programming languages, core CS foundations, developer tools, and AI quality skills I use every day."
        />

        {/* =======================================
            PLANET 02 — SKILLS
            ======================================= */}
        <section id="planet-skills" className="vg-section" style={{ '--p-accent': PLANETS.skills.accent }}>
          <div className="vg-container">
            <div className="vg-skills-grid">
              {skillConstellations.map((group, idx) => (
                <motion.div
                  key={group.id}
                  className="vg-panel vg-skill-card"
                  style={{ '--card-accent': group.accent }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.42, delay: idx * 0.05 }}
                >
                  <div className="vg-skill-head">
                    <h3>{group.title}</h3>
                    <span>{group.code}</span>
                  </div>
                  <div className="vg-chip-cloud">
                    {group.items.map((item) => (
                      <span key={item} className="vg-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="vg-skills-grid vg-skills-bottom">
              <motion.div
                className="vg-panel vg-skill-card"
                style={{ '--card-accent': PLANETS.skills.accent }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42 }}
              >
                <div className="vg-skill-head">
                  <h3>Soft Skills</h3>
                  <span>05</span>
                </div>
                <div className="vg-chip-cloud">
                  {softSkills.map((s) => (
                    <span key={s} className="vg-chip soft">
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>

              <motion.div
                className="vg-panel vg-skill-card"
                style={{ '--card-accent': PLANETS.skills.accent }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.42, delay: 0.06 }}
              >
                <div className="vg-skill-head">
                  <h3>Spoken Languages</h3>
                  <span>06</span>
                </div>
                <div className="vg-lang-row">
                  {spokenLanguages.map((l) => (
                    <div key={l.name} className="vg-lang-pill">
                      <strong>{l.name}</strong>
                      <span>{l.level}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FLIGHT 02 → 03: SKILLS → PROJECTS */}
        <FlightCorridor
          fromPlanet={PLANETS.skills}
          toPlanet={PLANETS.projects}
          reverse
          welcomeTitle="Welcome to Projects Planet"
          welcomeText="Here you'll explore all 11 projects — live full-stack web apps, AI chatbots, microservices, prototypes, and clickable GitHub code links."
        />

        {/* =======================================
            PLANET 03 — PROJECTS
            ======================================= */}
        <section id="planet-projects" className="vg-section" style={{ '--p-accent': PLANETS.projects.accent }}>
          <div className="vg-container">
            <div className="vg-filter-bar">
              {PROJECT_FILTERS.map((f) => {
                const count =
                  f === 'All'
                    ? projects.length
                    : projects.filter((p) => p.status === f).length;
                return (
                  <button
                    key={f}
                    type="button"
                    className={`vg-filter-btn ${projectFilter === f ? 'active' : ''}`}
                    onClick={() => setProjectFilter(f)}
                  >
                    {f} <span>{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="vg-projects-grid">
              {filteredProjects.map((project, idx) => (
                <motion.article
                  key={project.id}
                  className="vg-panel vg-project-card"
                  style={{ '--card-accent': project.theme.accent }}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.24) }}
                >
                  <div className="vg-project-top">
                    <div
                      className="vg-project-orb"
                      style={{ background: project.theme.core }}
                    />
                    <div className="vg-project-head">
                      <div className="vg-project-code-row">
                        <span className="vg-project-code">
                          #{project.code} · {project.year} · {project.category}
                        </span>
                        {project.status && (
                          <span
                            className={`project-status-badge ${STATUS_CLASS[project.status] || ''}`}
                          >
                            {project.status}
                          </span>
                        )}
                      </div>
                      <h3 className="vg-project-title">{project.title}</h3>
                      <div className="vg-project-ctx">{project.context}</div>
                    </div>
                  </div>

                  <div className="vg-tag-row">
                    {project.stack.map((tech) => (
                      <span key={tech} className="vg-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className="vg-bullets">
                    {project.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>

                  {(project.githubUrl || project.liveUrl) && (
                    <div className="vg-project-actions">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-icon-link"
                          aria-label={`View ${project.title} source code on GitHub`}
                        >
                          <GithubIcon size={15} />
                          <span>Code</span>
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-icon-link secondary"
                          aria-label={`Open ${project.title} live demo`}
                        >
                          <ExternalLink size={14} />
                          <span>Live</span>
                        </a>
                      )}
                    </div>
                  )}
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* FLIGHT 03 → 04: PROJECTS → EXPERIENCE & EDUCATION */}
        <FlightCorridor
          fromPlanet={PLANETS.projects}
          toPlanet={PLANETS.experience}
          welcomeTitle="Welcome to Experience & Education Planet"
          welcomeText="Here you'll travel through my paid internship at MidCentury Labs, AI voice data work, Smart India Hackathon leadership, and academic journey."
        />

        {/* =======================================
            PLANET 04 — EXPERIENCE & EDUCATION
            ======================================= */}
        <section id="planet-experience" className="vg-section" style={{ '--p-accent': PLANETS.experience.accent }}>
          <div className="vg-container">
            <div className="vg-timeline">
              {orbitalMilestones.map((m, idx) => (
                <motion.article
                  key={m.id}
                  className="vg-panel vg-milestone-card"
                  style={{ '--card-accent': m.theme.accent }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                >
                  <div
                    className="vg-milestone-orb"
                    style={{ background: m.theme.core }}
                  />
                  <div className="vg-milestone-body">
                    <div className="vg-milestone-meta">
                      <span>{m.sector}</span>
                      <span>·</span>
                      <span>{m.period}</span>
                      <span>·</span>
                      <span>{m.location}</span>
                    </div>
                    <h3 className="vg-milestone-title">{m.title}</h3>
                    <div className="vg-milestone-org">{m.organization}</div>

                    <div className="vg-tag-row">
                      {m.metrics.map((metric) => (
                        <span key={metric} className="vg-tag">
                          {metric}
                        </span>
                      ))}
                    </div>

                    <ul className="vg-bullets vg-bullets-compact">
                      {m.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* FLIGHT 04 → 05: MIDCENTURY LABS → ACHIEVEMENTS */}
        <FlightCorridor
          fromPlanet={PLANETS.experience}
          toPlanet={PLANETS.achievements}
          reverse
          launchLabel="MidCentury Labs & Experience"
          welcomeTitle="Welcome to Achievements Planet"
          welcomeText="Here you'll see my competitive programming ratings on CodeChef and LeetCode alongside verified project impact numbers."
        />

        {/* =======================================
            PLANET 05 — ACHIEVEMENTS & IMPACT
            ======================================= */}
        <section id="planet-achievements" className="vg-section" style={{ '--p-accent': PLANETS.achievements.accent }}>
          <div className="vg-container">
            <div className="vg-cp-grid">
              {competitiveStats.map((st, idx) => (
                <motion.div
                  key={st.id}
                  className="vg-panel vg-cp-card"
                  style={{ '--card-accent': st.color }}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                >
                  <div className="vg-cp-headline">{st.headline}</div>
                  <div>
                    <div className="vg-cp-platform">{st.platform}</div>
                    <div className="vg-cp-sub">{st.subtitle}</div>
                    <div className="vg-cp-detail">{st.detail}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="vg-impact-grid">
              {impactMetrics.map((m, idx) => (
                <motion.div
                  key={m.label}
                  className="vg-panel vg-stat-card vg-impact-card"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                >
                  <div className="vg-stat-val">
                    {m.prefix || ''}
                    {m.value.toFixed(m.decimals)}
                    {m.suffix}
                  </div>
                  <div className="vg-stat-label">{m.label}</div>
                  <div className="vg-stat-sub">{m.note}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* FLIGHT 05 → 06: ACHIEVEMENTS → CONTACT */}
        <FlightCorridor
          fromPlanet={PLANETS.achievements}
          toPlanet={PLANETS.contact}
          welcomeTitle="Welcome to Contact Planet"
          welcomeText="You've reached the final planet! Here you can copy my email, give me a call, or connect directly on LinkedIn and GitHub."
        />

        {/* =======================================
            PLANET 06 — CONTACT
            ======================================= */}
        <footer id="planet-contact" className="vg-section vg-footer" style={{ '--p-accent': PLANETS.contact.accent }}>
          <div className="vg-container">
            <motion.div
              className="vg-panel vg-contact-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45 }}
            >
              <div className="vg-kicker" style={{ color: PLANETS.contact.accent }}>
                Final Destination · Contact
              </div>
              <h2 className="vg-contact-title">Let&apos;s Connect</h2>
              <p className="vg-contact-sub">
                Open to QA, testing, AI data quality &amp; software engineering opportunities.
              </p>

              <div className="vg-contact-grid">
                <button
                  type="button"
                  className="vg-contact-tile"
                  onClick={handleCopyEmail}
                >
                  {copied ? <Check size={20} /> : <Mail size={20} />}
                  <span className="vg-contact-label">
                    {copied ? 'Copied!' : 'Email'} <Copy size={11} />
                  </span>
                  <span className="vg-contact-value">{profile.email}</span>
                </button>

                <a href={profile.phoneHref} className="vg-contact-tile">
                  <Phone size={20} />
                  <span className="vg-contact-label">Phone</span>
                  <span className="vg-contact-value">{profile.phone}</span>
                </a>

                <div className="vg-contact-tile static">
                  <MapPin size={20} />
                  <span className="vg-contact-label">Location</span>
                  <span className="vg-contact-value">{profile.location}</span>
                </div>
              </div>

              <div className="vg-contact-links">
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="vg-btn-ghost">
                  <LinkedinIcon size={16} />
                  <span>LinkedIn</span>
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="vg-btn-ghost">
                  <GithubIcon size={16} />
                  <span>GitHub</span>
                </a>
              </div>
            </motion.div>

            <div className="vg-copyright">
              © {profile.name} · Galaxy Portfolio
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
