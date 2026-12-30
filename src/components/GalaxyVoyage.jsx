import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Rocket,
  Sparkles,
  Trees,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import GalaxyVoyageCanvas from './GalaxyVoyageCanvas';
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

const PLANETS = [
  {
    id: 'bio',
    label: 'Bio',
    name: 'Aurelia Prime',
    sector: 'Sector I · Origin',
    accent: '#D4AF7F',
    glow: 'rgba(212, 175, 127, 0.42)',
    orb: 'radial-gradient(circle at 32% 28%, #fff4d6 0%, #e6b86a 32%, #9f5b1e 72%, #2a1406 100%)',
    hasRing: true,
    atmosphere: 'Golden Dusk Horizon',
  },
  {
    id: 'skills',
    label: 'Skills',
    name: 'Luminar Citadel',
    sector: 'Sector II · Arsenal',
    accent: '#38BDF8',
    glow: 'rgba(56, 189, 248, 0.42)',
    orb: 'radial-gradient(circle at 30% 28%, #e0f2fe 0%, #38bdf8 34%, #0369a1 72%, #082f49 100%)',
    hasRing: true,
    atmosphere: 'Crystal Ion Ocean',
  },
  {
    id: 'projects',
    label: 'Projects',
    name: 'Nebula Foundry',
    sector: 'Sector III · Forge',
    accent: '#34D399',
    glow: 'rgba(52, 211, 153, 0.4)',
    orb: 'radial-gradient(circle at 32% 28%, #d1fae5 0%, #10b981 36%, #065f46 72%, #022c22 100%)',
    hasRing: true,
    atmosphere: 'Emerald Aurora',
  },
  {
    id: 'journey',
    label: 'Journey',
    name: 'Kronos Ring',
    sector: 'Sector IV · Chronicle',
    accent: '#A78BFA',
    glow: 'rgba(167, 139, 250, 0.42)',
    orb: 'radial-gradient(circle at 32% 28%, #ede9fe 0%, #8b5cf6 36%, #4c1d95 72%, #1e0a3f 100%)',
    hasRing: true,
    atmosphere: 'Amethyst Time Mist',
  },
  {
    id: 'stats',
    label: 'Arena',
    name: 'Pulsar IX',
    sector: 'Sector V · Impact',
    accent: '#FB923C',
    glow: 'rgba(251, 146, 60, 0.42)',
    orb: 'radial-gradient(circle at 30% 28%, #ffedd5 0%, #fb923c 35%, #9a3412 72%, #431407 100%)',
    hasRing: false,
    atmosphere: 'Solar Flare Core',
  },
  {
    id: 'contact',
    label: 'Contact',
    name: 'Astraia Beacon',
    sector: 'Sector VI · Comms',
    accent: '#F472B6',
    glow: 'rgba(244, 114, 182, 0.42)',
    orb: 'radial-gradient(circle at 32% 28%, #fce7f3 0%, #ec4899 36%, #831843 72%, #2d0517 100%)',
    hasRing: true,
    atmosphere: 'Rose Nebula Veil',
  },
];

const STATUS_CLASS = {
  Completed: 'completed',
  'In Progress': 'in-progress',
  Prototype: 'prototype',
};

const PROJECT_FILTERS = ['All', 'Completed', 'In Progress', 'Prototype'];

export default function GalaxyVoyage({ onNavigate }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isWarping, setIsWarping] = useState(false);
  const [warpLabel, setWarpLabel] = useState('');
  const [projectFilter, setProjectFilter] = useState('All');
  const [copied, setCopied] = useState(false);
  const warpTimerRef = useRef(null);
  const scrollContainerRef = useRef(null);

  const planet = PLANETS[activeIdx];
  const prevPlanet = PLANETS[(activeIdx - 1 + PLANETS.length) % PLANETS.length];
  const nextPlanet = PLANETS[(activeIdx + 1) % PLANETS.length];

  const jumpToPlanet = useCallback(
    (targetIdx) => {
      const normalized = (targetIdx + PLANETS.length) % PLANETS.length;
      if (normalized === activeIdx) return;

      const dir = normalized > activeIdx ? 1 : -1;
      setDirection(dir);
      setIsWarping(true);
      setWarpLabel(PLANETS[normalized].name);

      if (warpTimerRef.current) clearTimeout(warpTimerRef.current);

      setTimeout(() => {
        setActiveIdx(normalized);
        if (scrollContainerRef.current) {
          scrollContainerRef.current.scrollTo({ top: 0, behavior: 'auto' });
        }
      }, 220);

      warpTimerRef.current = setTimeout(() => {
        setIsWarping(false);
      }, 780);
    },
    [activeIdx]
  );

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') {
        jumpToPlanet(activeIdx + 1);
      } else if (e.key === 'ArrowLeft') {
        jumpToPlanet(activeIdx - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIdx, jumpToPlanet]);

  useEffect(() => {
    return () => {
      if (warpTimerRef.current) clearTimeout(warpTimerRef.current);
    };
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
    <div
      className="voyage-shell"
      style={{
        '--p-accent': planet.accent,
        '--p-glow': planet.glow,
      }}
    >
      <GalaxyVoyageCanvas isWarping={isWarping} accentColor={planet.accent} />

      {/* Top Flight Deck HUD */}
      <header className="voyage-hud">
        <button
          type="button"
          className="voyage-brand"
          onClick={() => jumpToPlanet(0)}
          title="Return to Bio (Aurelia Prime)"
        >
          <span className="voyage-monogram">{profile.monogram}</span>
          <span className="voyage-brand-name">{profile.name}</span>
        </button>

        <nav className="voyage-planet-nav" aria-label="Galaxy planets">
          {PLANETS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              className={`voyage-nav-pill ${idx === activeIdx ? 'active' : ''}`}
              style={{ '--pill-color': p.accent }}
              onClick={() => jumpToPlanet(idx)}
            >
              <span className="voyage-nav-dot" />
              <span className="voyage-nav-text">{p.label}</span>
            </button>
          ))}
        </nav>

        <button
          type="button"
          className="voyage-theme-btn"
          onClick={() => onNavigate('/jungle')}
          title="Switch to Jungle Portfolio"
        >
          <Trees size={14} />
          <span>Jungle</span>
        </button>
      </header>

      {/* Warp Status Toast */}
      <AnimatePresence>
        {isWarping && (
          <motion.div
            className="voyage-warp-banner"
            initial={{ opacity: 0, scale: 0.9, y: -14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <Rocket size={15} className="voyage-warp-icon" />
            <span>Landing on {warpLabel}…</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Planet Stage */}
      <main className="voyage-stage" ref={scrollContainerRef}>
        <div className="voyage-container">
          {/* Planet Orbit Header + Live Animated Shuttle */}
          <div className="voyage-planet-header">
            <motion.div
              key={`orb-${planet.id}`}
              className="voyage-orb-stage"
              initial={{ opacity: 0, scale: 0.65, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="voyage-orb-halo" />
              {planet.hasRing && <div className="voyage-orb-ring" />}
              <div className="voyage-orb-body" style={{ background: planet.orb }}>
                <div className="voyage-orb-shadow" />
                <div className="voyage-orb-glint" />
              </div>

              <div className="voyage-shuttle-dock">
                <SpaceShuttle
                  isWarping={isWarping}
                  accentColor={planet.accent}
                  direction={direction}
                />
              </div>
            </motion.div>

            <motion.div
              key={`meta-${planet.id}`}
              className="voyage-planet-meta"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
            >
              <div className="voyage-sector">
                <Sparkles size={12} />
                <span>{planet.sector}</span>
              </div>
              <h1 className="voyage-planet-name">{planet.name}</h1>
              <p className="voyage-atmosphere">{planet.atmosphere}</p>
            </motion.div>
          </div>

          {/* Animated Interior Content of Each Planet */}
          <AnimatePresence mode="wait">
            <motion.section
              key={planet.id}
              className="voyage-content"
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -22, scale: 0.96 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* PLANET 1: BIO */}
              {planet.id === 'bio' && (
                <div className="voyage-bio-grid">
                  <div className="voyage-bio-card">
                    <div className="voyage-bio-kicker">Commander Profile</div>
                    <h2 className="voyage-hero-name">{profile.name}</h2>
                    <p className="voyage-hero-tagline">{profile.tagline}</p>
                    <p className="voyage-hero-objective">{profile.objective}</p>

                    <div className="voyage-bio-actions">
                      <button
                        type="button"
                        className="voyage-launch-cta"
                        onClick={() => jumpToPlanet(1)}
                      >
                        <Rocket size={16} />
                        <span>Begin Voyage</span>
                      </button>

                      <a
                        href={profile.github}
                        target="_blank"
                        rel="noreferrer"
                        className="voyage-social-btn"
                      >
                        <GithubIcon size={16} />
                        <span>GitHub</span>
                      </a>

                      <a
                        href={profile.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="voyage-social-btn"
                      >
                        <LinkedinIcon size={16} />
                        <span>LinkedIn</span>
                      </a>

                      <span className="voyage-loc-chip">
                        <MapPin size={13} />
                        {profile.location}
                      </span>
                    </div>

                    <div className="voyage-stats-grid">
                      {heroStats.map((st, idx) => (
                        <motion.div
                          key={st.label}
                          className="voyage-stat-crystal"
                          initial={{ opacity: 0, y: 14 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.14 + idx * 0.06 }}
                        >
                          <div className="voyage-stat-val">{st.value}</div>
                          <div className="voyage-stat-label">{st.label}</div>
                          <div className="voyage-stat-sub">{st.sub}</div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <motion.div
                    className="voyage-portrait-frame"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.12 }}
                  >
                    <div className="voyage-portrait-ring outer" />
                    <div className="voyage-portrait-ring inner" />
                    <div className="voyage-portrait-circle">
                      <img
                        src={starPortrait}
                        alt="Amit Agarwal cosmic portrait"
                        className="voyage-portrait-img"
                      />
                    </div>
                  </motion.div>
                </div>
              )}

              {/* PLANET 2: SKILLS */}
              {planet.id === 'skills' && (
                <div className="voyage-skills-wrap">
                  <div className="voyage-skills-grid">
                    {skillConstellations.map((group, idx) => (
                      <motion.div
                        key={group.id}
                        className="voyage-glass-card"
                        style={{ '--card-accent': group.accent }}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.07 }}
                      >
                        <div className="voyage-skill-head">
                          <h3>{group.title}</h3>
                          <span>{group.code}</span>
                        </div>
                        <div className="voyage-chip-cloud">
                          {group.items.map((item) => (
                            <span key={item} className="voyage-skill-chip">
                              {item}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="voyage-skills-grid bottom">
                    <motion.div
                      className="voyage-glass-card"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3 }}
                    >
                      <div className="voyage-skill-head">
                        <h3>Soft Skills</h3>
                        <span>05</span>
                      </div>
                      <div className="voyage-chip-cloud">
                        {softSkills.map((s) => (
                          <span key={s} className="voyage-skill-chip soft">
                            {s}
                          </span>
                        ))}
                      </div>
                    </motion.div>

                    <motion.div
                      className="voyage-glass-card"
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.36 }}
                    >
                      <div className="voyage-skill-head">
                        <h3>Spoken Languages</h3>
                        <span>06</span>
                      </div>
                      <div className="voyage-lang-row">
                        {spokenLanguages.map((l) => (
                          <div key={l.name} className="voyage-lang-pill">
                            <strong>{l.name}</strong>
                            <span>{l.level}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                </div>
              )}

              {/* PLANET 3: PROJECTS (All 11 cards + Filter + GitHub & Live links) */}
              {planet.id === 'projects' && (
                <div className="voyage-projects-wrap">
                  <div className="voyage-filter-bar">
                    {PROJECT_FILTERS.map((f) => {
                      const count =
                        f === 'All'
                          ? projects.length
                          : projects.filter((p) => p.status === f).length;
                      return (
                        <button
                          key={f}
                          type="button"
                          className={`voyage-filter-btn ${projectFilter === f ? 'active' : ''}`}
                          onClick={() => setProjectFilter(f)}
                        >
                          {f} <span>{count}</span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="voyage-projects-grid">
                    {filteredProjects.map((project, idx) => (
                      <motion.article
                        key={project.id}
                        className="voyage-project-card"
                        style={{ '--card-accent': project.theme.accent }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.35) }}
                      >
                        <div className="voyage-project-top">
                          <div
                            className="voyage-project-orb"
                            style={{ background: project.theme.core }}
                          />
                          <div className="voyage-project-head">
                            <div className="voyage-project-code-row">
                              <span className="voyage-project-code">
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
                            <h3 className="voyage-project-title">{project.title}</h3>
                            <div className="voyage-project-ctx">{project.context}</div>
                          </div>
                        </div>

                        <div className="voyage-project-tags">
                          {project.stack.map((tech) => (
                            <span key={tech} className="voyage-project-tag">
                              {tech}
                            </span>
                          ))}
                        </div>

                        <ul className="voyage-bullet-list">
                          {project.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>

                        {(project.githubUrl || project.liveUrl) && (
                          <div className="voyage-project-actions">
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
              )}

              {/* PLANET 4: JOURNEY (Experience & Education) */}
              {planet.id === 'journey' && (
                <div className="voyage-timeline">
                  {orbitalMilestones.map((m, idx) => (
                    <motion.article
                      key={m.id}
                      className="voyage-milestone-card"
                      style={{ '--card-accent': m.theme.accent }}
                      initial={{ opacity: 0, x: idx % 2 === 0 ? -24 : 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.4, delay: idx * 0.08 }}
                    >
                      <div
                        className="voyage-milestone-orb"
                        style={{ background: m.theme.core }}
                      />
                      <div className="voyage-milestone-body">
                        <div className="voyage-milestone-meta">
                          <span>{m.sector}</span>
                          <span>·</span>
                          <span>{m.period}</span>
                          <span>·</span>
                          <span>{m.location}</span>
                        </div>
                        <h3 className="voyage-milestone-title">{m.title}</h3>
                        <div className="voyage-milestone-org">{m.organization}</div>

                        <div className="voyage-chip-cloud">
                          {m.metrics.map((metric) => (
                            <span key={metric} className="voyage-project-tag">
                              {metric}
                            </span>
                          ))}
                        </div>

                        <ul className="voyage-bullet-list">
                          {m.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}

              {/* PLANET 5: ARENA (Competitive Stats & Impact) */}
              {planet.id === 'stats' && (
                <div className="voyage-arena-wrap">
                  <div className="voyage-cp-grid">
                    {competitiveStats.map((st, idx) => (
                      <motion.div
                        key={st.id}
                        className="voyage-cp-card"
                        style={{ '--card-accent': st.color }}
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                      >
                        <div className="voyage-cp-headline">{st.headline}</div>
                        <div>
                          <div className="voyage-cp-platform">{st.platform}</div>
                          <div className="voyage-cp-sub">{st.subtitle}</div>
                          <div className="voyage-cp-detail">{st.detail}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="voyage-impact-grid">
                    {impactMetrics.map((m, idx) => (
                      <motion.div
                        key={m.label}
                        className="voyage-stat-crystal"
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.18 + idx * 0.06 }}
                      >
                        <div className="voyage-stat-val">
                          {m.prefix || ''}
                          {m.value.toFixed(m.decimals)}
                          {m.suffix}
                        </div>
                        <div className="voyage-stat-label">{m.label}</div>
                        <div className="voyage-stat-sub">{m.note}</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* PLANET 6: CONTACT */}
              {planet.id === 'contact' && (
                <motion.div
                  className="voyage-contact-card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="voyage-bio-kicker">Open Frequency</div>
                  <h2 className="voyage-contact-title">Send a Transmission</h2>
                  <p className="voyage-contact-sub">
                    Open to software QA, testing, AI data quality &amp; engineering roles.
                  </p>

                  <div className="voyage-contact-grid">
                    <button
                      type="button"
                      className="voyage-contact-tile"
                      onClick={handleCopyEmail}
                    >
                      {copied ? <Check size={20} /> : <Mail size={20} />}
                      <span className="voyage-contact-label">
                        {copied ? 'Copied!' : 'Email'} <Copy size={11} />
                      </span>
                      <span className="voyage-contact-value">{profile.email}</span>
                    </button>

                    <a href={profile.phoneHref} className="voyage-contact-tile">
                      <Phone size={20} />
                      <span className="voyage-contact-label">Phone</span>
                      <span className="voyage-contact-value">{profile.phone}</span>
                    </a>

                    <div className="voyage-contact-tile static">
                      <MapPin size={20} />
                      <span className="voyage-contact-label">Base Station</span>
                      <span className="voyage-contact-value">{profile.location}</span>
                    </div>
                  </div>

                  <div className="voyage-contact-links">
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="voyage-social-btn"
                    >
                      <LinkedinIcon size={16} />
                      <span>LinkedIn</span>
                    </a>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                      className="voyage-social-btn"
                    >
                      <GithubIcon size={16} />
                      <span>GitHub</span>
                    </a>
                  </div>
                </motion.div>
              )}
            </motion.section>
          </AnimatePresence>
        </div>
      </main>

      {/* Bottom Warp Dock Controls */}
      <footer className="voyage-dock">
        <button
          type="button"
          className="voyage-dock-btn"
          onClick={() => jumpToPlanet(activeIdx - 1)}
          aria-label={`Jump to ${prevPlanet.name}`}
        >
          <ChevronLeft size={16} />
          <span className="voyage-dock-label">{prevPlanet.label}</span>
        </button>

        <div className="voyage-dock-progress">
          {PLANETS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              className={`voyage-dock-dot ${idx === activeIdx ? 'active' : ''}`}
              style={{ '--pill-color': p.accent }}
              onClick={() => jumpToPlanet(idx)}
              aria-label={`Land on ${p.name}`}
              title={`${p.label} — ${p.name}`}
            />
          ))}
          <span className="voyage-dock-counter">
            {String(activeIdx + 1).padStart(2, '0')} / {String(PLANETS.length).padStart(2, '0')}
          </span>
        </div>

        <button
          type="button"
          className="voyage-dock-btn next"
          onClick={() => jumpToPlanet(activeIdx + 1)}
          aria-label={`Launch to ${nextPlanet.name}`}
        >
          <span className="voyage-dock-label">Launch to {nextPlanet.label}</span>
          <ChevronRight size={16} />
        </button>
      </footer>
    </div>
  );
}
