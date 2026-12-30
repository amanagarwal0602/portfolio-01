import { useEffect, useRef, useState } from 'react';
import {
  Award,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Trees,
  Volume2,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import GalaxyVoyageCanvas from './GalaxyVoyageCanvas';
import { CraterMoon, GiantPlanet } from './PlanetArt';
import PlanetTransitOverlay from './PlanetTransitOverlay';
import starPortrait from '../assets/amit-star-portrait.jpg';
import {
  certificates,
  certificatesRepoUrl,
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

const WORLDS = [
  {
    id: 'planet-about',
    short: 'About',
    title: 'PLANET ABOUT ME',
    announcement: 'WELCOME TO PLANET ABOUT ME',
    invite: "Here you'll meet Amit Agarwal, his background in QA & AI data, and core highlights.",
    moonLabel: 'MOON OF ABOUT ME',
    moonTitle: 'QA · AI · DSA',
    side: 'left',
    accent: '#e6be82',
    bg: 'radial-gradient(circle at 22% 45%, #2a1c0a 0%, #0d0904 52%, #050402 100%)',
    planet: {
      lightColor: '#f3d08a',
      midColor: '#b57b32',
      darkColor: '#3a2209',
      bandColor: '#8d581d',
      ringColor: '#d9b574',
    },
    moon: { tint: '#f0e2c0', shade: '#6f5c3a' },
  },
  {
    id: 'planet-skills',
    short: 'Skills',
    title: 'PLANET SKILLS',
    announcement: 'APPROACHING PLANET SKILLS',
    invite: "Here you'll explore my programming languages, core CS foundations, tools, and AI quality skills.",
    moonLabel: 'MOON OF PLANET SKILLS',
    moonTitle: 'AI & QUALITY',
    side: 'right',
    accent: '#5eead4',
    bg: 'radial-gradient(circle at 78% 45%, #082c3d 0%, #03111c 54%, #02080e 100%)',
    planet: {
      lightColor: '#67e8f9',
      midColor: '#0e7490',
      darkColor: '#062c3d',
      bandColor: '#155e75',
      ringColor: '#7dd3fc',
    },
    moon: { tint: '#cdeef2', shade: '#3c6268' },
  },
  {
    id: 'planet-projects',
    short: 'Projects',
    title: 'PLANET PROJECTS',
    announcement: 'LANDING ON PLANET PROJECTS',
    invite: "Here you'll explore all 11 builds — status badges, live demos, and clickable GitHub code links.",
    moonLabel: 'MOON OF PLANET PROJECTS',
    moonTitle: '11 BUILDS & CODE',
    side: 'left',
    accent: '#4ade80',
    bg: 'radial-gradient(circle at 22% 45%, #0a3520 0%, #03140b 52%, #020a05 100%)',
    planet: {
      lightColor: '#4ade80',
      midColor: '#15803d',
      darkColor: '#052e16',
      bandColor: '#0f5132',
      ringColor: '#6ee7b7',
    },
    moon: { tint: '#dfe3bc', shade: '#5e6243' },
  },
  {
    id: 'planet-experience',
    short: 'Experience',
    title: 'PLANET EXPERIENCE',
    announcement: 'ENTERING PLANET EXPERIENCE',
    invite: "Here you'll trace my internship at MidCentury Labs, AI voice data work, SIH 2025, and studies.",
    moonLabel: 'MOON OF EXPERIENCE',
    moonTitle: 'MIDCENTURY LABS',
    side: 'right',
    accent: '#c4b5fd',
    bg: 'radial-gradient(circle at 78% 45%, #23144a 0%, #0c061d 54%, #06030f 100%)',
    planet: {
      lightColor: '#c4b5fd',
      midColor: '#6d28d9',
      darkColor: '#250e4f',
      bandColor: '#4c1d95',
      ringColor: '#a78bfa',
    },
    moon: { tint: '#e4dcf8', shade: '#5e4f82' },
  },
  {
    id: 'planet-achievements',
    short: 'Achievements',
    title: 'PLANET ACHIEVEMENTS',
    announcement: 'ARRIVING AT PLANET ACHIEVEMENTS',
    invite: "Here you'll see my CodeChef 3-Star rating, 115+ LeetCode problems, and verified impact numbers.",
    moonLabel: 'MOON OF ACHIEVEMENTS',
    moonTitle: '3★ CODECHEF',
    side: 'left',
    accent: '#fdba74',
    bg: 'radial-gradient(circle at 22% 45%, #3a170c 0%, #160704 54%, #0b0302 100%)',
    planet: {
      lightColor: '#fdba74',
      midColor: '#c2410c',
      darkColor: '#431407',
      bandColor: '#7c2d12',
      ringColor: '#fb923c',
    },
    moon: { tint: '#f6dcc0', shade: '#785035' },
  },
  {
    id: 'planet-contact',
    short: 'Contact',
    title: 'PLANET CONTACT',
    announcement: 'FINAL STOP · PLANET CONTACT',
    invite: 'Open to software QA, testing, AI data quality, and engineering roles. Send a signal anytime.',
    moonLabel: 'MOON OF CONTACT',
    moonTitle: 'OPEN TO ROLES',
    side: 'right',
    accent: '#f9a8d4',
    bg: 'radial-gradient(circle at 78% 45%, #331026 0%, #12050d 54%, #080206 100%)',
    planet: {
      lightColor: '#f9a8d4',
      midColor: '#be185d',
      darkColor: '#450a25',
      bandColor: '#831843',
      ringColor: '#f472b6',
    },
    moon: { tint: '#f4d9e8', shade: '#73455f' },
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
  const [projectFilter, setProjectFilter] = useState('All');
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [copied, setCopied] = useState(false);
  const [transit, setTransit] = useState(null);
  const [shaking, setShaking] = useState(false);

  const worldRefs = useRef([]);
  const planetRefs = useRef([]);
  const moonRefs = useRef([]);
  const activeIdxRef = useRef(0);
  const transitActiveRef = useRef(false);
  const cooldownUntilRef = useRef(0);
  const timersRef = useRef([]);
  const pendingTargetRef = useRef(null);

  const activeWorld = WORLDS[activeIdx];

  const clearTransitTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  const finishTransit = (targetIdx) => {
    clearTransitTimers();
    const el = worldRefs.current[targetIdx];
    if (el) {
      window.scrollTo({ top: el.offsetTop, behavior: 'auto' });
    }
    document.body.style.overflow = '';
    setShaking(false);
    setTransit(null);
    setActiveIdx(targetIdx);
    activeIdxRef.current = targetIdx;
    transitActiveRef.current = false;
    cooldownUntilRef.current = performance.now() + 1400;
  };

  const launchMovieTransit = (targetIdx, fromIdxOverride) => {
    if (targetIdx < 0 || targetIdx >= WORLDS.length) return;
    const fromIdx = fromIdxOverride ?? activeIdxRef.current;
    if (targetIdx === fromIdx || transitActiveRef.current) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      finishTransit(targetIdx);
      return;
    }

    clearTransitTimers();
    transitActiveRef.current = true;
    pendingTargetRef.current = targetIdx;
    const direction = targetIdx > fromIdx ? 1 : -1;
    const from = WORLDS[fromIdx];
    const to = WORLDS[targetIdx];

    // Freeze everything while the movie transition plays
    document.body.style.overflow = 'hidden';
    setTransit({ from, to, phase: 'ignition', direction });
    setShaking(true);

    // Phase 2: Big rocket warps full screen & quietly aligns viewport to destination
    timersRef.current.push(
      window.setTimeout(() => {
        setShaking(false);
        setTransit({ from, to, phase: 'warp', direction });
        const el = worldRefs.current[targetIdx];
        if (el) window.scrollTo({ top: el.offsetTop, behavior: 'auto' });
        setActiveIdx(targetIdx);
        activeIdxRef.current = targetIdx;
      }, 420)
    );

    // Phase 3: Entering planet atmosphere, touchdown shockwave & landing rumble
    timersRef.current.push(
      window.setTimeout(() => {
        setTransit({ from, to, phase: 'landing', direction });
        setShaking(true);
      }, 1220)
    );

    timersRef.current.push(
      window.setTimeout(() => {
        setShaking(false);
      }, 1620)
    );

    // Phase 4: Reveal destination planet environment cleanly
    timersRef.current.push(
      window.setTimeout(() => {
        document.body.style.overflow = '';
        setTransit(null);
        transitActiveRef.current = false;
        cooldownUntilRef.current = performance.now() + 1400;
      }, 1900)
    );
  };

  useEffect(() => {
    return () => {
      clearTransitTimers();
      document.body.style.overflow = '';
    };
  }, []);

  // Trigger big-rocket movie transition smoothly when scrolling into a new planet zone
  useEffect(() => {
    const sections = worldRefs.current.filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (transitActiveRef.current) return;
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!hit) return;

        const nextIdx = Number(hit.target.dataset.worldIdx);
        if (Number.isNaN(nextIdx) || nextIdx === activeIdxRef.current) return;

        const now = performance.now();
        if (now < cooldownUntilRef.current) {
          setActiveIdx(nextIdx);
          activeIdxRef.current = nextIdx;
          return;
        }

        // Launch movie cut only when user crosses forward or backward into a new planet
        launchMovieTransit(nextIdx, activeIdxRef.current);
      },
      { rootMargin: '-32% 0px -46% 0px', threshold: [0.05, 0.25] }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Single ultra-lightweight RAF scroll loop: ZERO React re-renders!
  // Drives left-right galaxy panning for giant planets, orbiting moons & gliding shuttle.
  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;

    const update = () => {
      ticking = false;
      const vh = window.innerHeight || 800;

      // Pan each giant planet & its cratered moon horizontally with depth!
      for (let i = 0; i < WORLDS.length; i++) {
        const sec = worldRefs.current[i];
        const pEl = planetRefs.current[i];
        const mEl = moonRefs.current[i];
        if (!sec || !pEl) continue;

        const rect = sec.getBoundingClientRect();
        // Skip off-screen worlds for maximum FPS
        if (rect.bottom < -vh * 0.5 || rect.top > vh * 1.5) continue;

        const effectiveH = Math.min(rect.height, vh);
        const centerOffset = (rect.top + effectiveH * 0.5 - vh * 0.5) / vh;
        const clamped = Math.max(-1.4, Math.min(1.4, centerOffset));
        const isLeft = WORLDS[i].side === 'left';
        const dir = isLeft ? 1 : -1;

        // Horizontal camera pan + smooth planet expansion as it arrives in view
        const px = -clamped * 120 * dir;
        const py = clamped * 44;
        const scale = 0.88 + (1 - Math.min(1, Math.abs(clamped))) * 0.16;

        pEl.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;

        if (mEl) {
          const mx = clamped * 38 * dir;
          const my = clamped * 14;
          const mScale = 0.92 + (1 - Math.min(1, Math.abs(clamped))) * 0.1;
          mEl.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0) scale(${mScale.toFixed(3)})`;
        }
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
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

  const visibleCertificates = showAllCerts
    ? certificates
    : certificates.filter((c) => c.featured);
  const hiddenCertCount = certificates.length - certificates.filter((c) => c.featured).length;

  return (
    <div
      className={`cw-shell ${shaking ? 'cw-shaking' : ''}`}
      style={{ '--w-accent': activeWorld.accent }}
    >
      {/* Full-screen Movie Transit: Big Rocket Launch -> Warp -> Touchdown -> Planet Reveal */}
      <PlanetTransitOverlay
        transit={transit}
        onSkip={() => {
          if (pendingTargetRef.current !== null) finishTransit(pendingTargetRef.current);
        }}
      />
      {/* Dynamic deep-space sector atmosphere (pure CSS radial gradient crossfade) */}
      <div className="cw-sky" aria-hidden="true">
        {WORLDS.map((w, idx) => (
          <div
            key={w.id}
            className={`cw-sky-layer ${idx === activeIdx ? 'active' : ''}`}
            style={{ background: w.bg }}
          />
        ))}
      </div>

      {/* Lightweight realistic deep-space starfield */}
      <GalaxyVoyageCanvas />

      {/* Top HUD matching the reference screenshot: Brand left · CABIN ANNOUNCEMENT center · Jump & Jungle right */}
      <header className="cw-hud">
        <a
          href="#planet-about"
          className="cw-brand"
          onClick={(e) => {
            e.preventDefault();
            launchMovieTransit(0);
          }}
        >
          <span className="cw-brand-mark">{profile.monogram}</span>
          <span className="cw-brand-text">{profile.name}</span>
        </a>

        <div className="cw-announcement" role="status" aria-live="polite">
          <Volume2 size={14} className="cw-ann-icon" />
          <span className="cw-ann-text">{activeWorld.announcement}</span>
        </div>

        <div className="cw-hud-right">
          <div className="cw-jump-dots" aria-label="Jump to planet">
            {WORLDS.map((w, idx) => (
              <button
                key={w.id}
                type="button"
                className={`cw-jump-dot ${idx === activeIdx ? 'active' : ''}`}
                style={{ '--dot-c': w.accent }}
                title={w.title}
                aria-label={w.title}
                onClick={() => launchMovieTransit(idx)}
              />
            ))}
          </div>

          <button
            type="button"
            className="cw-jungle-btn"
            onClick={() => onNavigate('/jungle')}
            title="Switch to Jungle Portfolio"
          >
            <Trees size={13} />
            <span>Jungle</span>
          </button>
        </div>
      </header>

      <main className="cw-main">
        {/* ======================================================
            WORLD 01 — PLANET ABOUT ME (GOLD)
            ====================================================== */}
        <section
          id="planet-about"
          data-world-idx={0}
          ref={(el) => { worldRefs.current[0] = el; }}
          className="cw-world left"
          style={{ '--w-accent': WORLDS[0].accent }}
        >
          <div className="cw-backdrop-planet left" ref={(el) => { planetRefs.current[0] = el; }}>
            <GiantPlanet id="about" {...WORLDS[0].planet} />
          </div>

          <div className="cw-inner">
            <div className="cw-world-hero-row">
              <div className="cw-world-head">
                <div className="cw-world-title">{WORLDS[0].title}</div>
                <p className="cw-world-invite">{WORLDS[0].invite}</p>
              </div>
              <div className="cw-orbit-moon" ref={(el) => { moonRefs.current[0] = el; }}>
                <div className="cw-moon-kicker">{WORLDS[0].moonLabel}</div>
                <CraterMoon id="about" {...WORLDS[0].moon} size={136} />
                <div className="cw-moon-title">{WORLDS[0].moonTitle}</div>
              </div>
            </div>

            <div className="cw-about-layout">
              <div className="cw-open-content">
                <h1 className="cw-hero-name">{profile.name}</h1>
                <p className="cw-hero-tag">{profile.tagline}</p>
                <p className="cw-hero-bio">{profile.objective}</p>

                <div className="cw-links-row">
                  <a href={profile.github} target="_blank" rel="noreferrer" className="cw-pill-btn solid">
                    <GithubIcon size={15} />
                    <span>GitHub</span>
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="cw-pill-btn">
                    <LinkedinIcon size={15} />
                    <span>LinkedIn</span>
                  </a>
                  <span className="cw-loc">
                    <MapPin size={13} />
                    {profile.location}
                  </span>
                </div>

                <div className="cw-metrics-strip">
                  {heroStats.map((s) => (
                    <div key={s.label} className="cw-metric-item">
                      <div className="cw-metric-val">{s.value}</div>
                      <div className="cw-metric-label">{s.label}</div>
                      <div className="cw-metric-sub">{s.sub}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="cw-portrait-box">
                <div className="cw-portrait-ring" />
                <div className="cw-portrait-inner">
                  <img src={starPortrait} alt="Amit Agarwal" className="cw-portrait-img" />
                </div>
              </div>
            </div>

            <div className="cw-scroll-cue">SCROLL DOWN TO FLY TO PLANET SKILLS ↓</div>
          </div>
        </section>

        {/* ======================================================
            WORLD 02 — PLANET SKILLS (SAPPHIRE / CYAN)
            ====================================================== */}
        <section
          id="planet-skills"
          data-world-idx={1}
          ref={(el) => { worldRefs.current[1] = el; }}
          className="cw-world right"
          style={{ '--w-accent': WORLDS[1].accent }}
        >
          <div className="cw-backdrop-planet right" ref={(el) => { planetRefs.current[1] = el; }}>
            <GiantPlanet id="skills" {...WORLDS[1].planet} flip />
          </div>

          <div className="cw-inner">
            <div className="cw-world-hero-row reverse">
              <div className="cw-world-head">
                <div className="cw-world-title">{WORLDS[1].title}</div>
                <p className="cw-world-invite">{WORLDS[1].invite}</p>
              </div>
              <div className="cw-orbit-moon" ref={(el) => { moonRefs.current[1] = el; }}>
                <div className="cw-moon-kicker">{WORLDS[1].moonLabel}</div>
                <CraterMoon id="skills" {...WORLDS[1].moon} size={132} />
                <div className="cw-moon-title">{WORLDS[1].moonTitle}</div>
              </div>
            </div>

            <div className="cw-skills-grid">
              {skillConstellations.map((group) => (
                <div key={group.id} className="cw-surface">
                  <div className="cw-surface-head">
                    <h3>{group.title}</h3>
                    <span>{group.code}</span>
                  </div>
                  <div className="cw-chip-row">
                    {group.items.map((item) => (
                      <span key={item} className="cw-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

              <div className="cw-surface">
                <div className="cw-surface-head">
                  <h3>Soft Skills</h3>
                  <span>05</span>
                </div>
                <div className="cw-chip-row">
                  {softSkills.map((s) => (
                    <span key={s} className="cw-chip subtle">
                      {s}
                    </span>
                  ))}
                </div>
              </div>

              <div className="cw-surface">
                <div className="cw-surface-head">
                  <h3>Spoken Languages</h3>
                  <span>06</span>
                </div>
                <div className="cw-lang-grid">
                  {spokenLanguages.map((l) => (
                    <div key={l.name} className="cw-lang-item">
                      <strong>{l.name}</strong>
                      <span>{l.level}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================================================
            WORLD 03 — PLANET PROJECTS (EMERALD — LIKE SCREENSHOT!)
            ====================================================== */}
        <section
          id="planet-projects"
          data-world-idx={2}
          ref={(el) => { worldRefs.current[2] = el; }}
          className="cw-world left"
          style={{ '--w-accent': WORLDS[2].accent }}
        >
          <div className="cw-backdrop-planet left" ref={(el) => { planetRefs.current[2] = el; }}>
            <GiantPlanet id="projects" {...WORLDS[2].planet} />
          </div>

          <div className="cw-inner">
            <div className="cw-world-hero-row">
              <div className="cw-world-head">
                <div className="cw-world-title">{WORLDS[2].title}</div>
                <p className="cw-world-invite">{WORLDS[2].invite}</p>
              </div>
              <div className="cw-orbit-moon" ref={(el) => { moonRefs.current[2] = el; }}>
                <div className="cw-moon-kicker">{WORLDS[2].moonLabel}</div>
                <CraterMoon id="projects" {...WORLDS[2].moon} size={140} />
                <div className="cw-moon-title">{WORLDS[2].moonTitle}</div>
              </div>
            </div>

            <div className="cw-filters">
              {PROJECT_FILTERS.map((f) => {
                const count =
                  f === 'All'
                    ? projects.length
                    : projects.filter((p) => p.status === f).length;
                return (
                  <button
                    key={f}
                    type="button"
                    className={`cw-filter-btn ${projectFilter === f ? 'active' : ''}`}
                    onClick={() => setProjectFilter(f)}
                  >
                    {f} <span>{count}</span>
                  </button>
                );
              })}
            </div>

            <div className="cw-projects-grid">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="cw-surface cw-project-card"
                  style={{ '--card-accent': project.theme.accent }}
                >
                  <div className="cw-project-top">
                    <span
                      className="cw-project-dot"
                      style={{ background: project.theme.core }}
                    />
                    <div className="cw-project-head">
                      <div className="cw-project-code-row">
                        <span className="cw-project-code">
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
                      <h3 className="cw-project-title">{project.title}</h3>
                      <div className="cw-project-ctx">{project.context}</div>
                    </div>
                  </div>

                  <div className="cw-tag-row">
                    {project.stack.map((tech) => (
                      <span key={tech} className="cw-tag">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <ul className="cw-bullets">
                    {project.highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>

                  {(project.githubUrl || project.liveUrl) && (
                    <div className="cw-card-actions">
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
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================
            WORLD 04 — PLANET EXPERIENCE (AMETHYST / VIOLET)
            ====================================================== */}
        <section
          id="planet-experience"
          data-world-idx={3}
          ref={(el) => { worldRefs.current[3] = el; }}
          className="cw-world right"
          style={{ '--w-accent': WORLDS[3].accent }}
        >
          <div className="cw-backdrop-planet right" ref={(el) => { planetRefs.current[3] = el; }}>
            <GiantPlanet id="experience" {...WORLDS[3].planet} flip />
          </div>

          <div className="cw-inner">
            <div className="cw-world-hero-row reverse">
              <div className="cw-world-head">
                <div className="cw-world-title">{WORLDS[3].title}</div>
                <p className="cw-world-invite">{WORLDS[3].invite}</p>
              </div>
              <div className="cw-orbit-moon" ref={(el) => { moonRefs.current[3] = el; }}>
                <div className="cw-moon-kicker">{WORLDS[3].moonLabel}</div>
                <CraterMoon id="experience" {...WORLDS[3].moon} size={132} />
                <div className="cw-moon-title">{WORLDS[3].moonTitle}</div>
              </div>
            </div>

            <div className="cw-timeline">
              {orbitalMilestones.map((m) => (
                <article
                  key={m.id}
                  className="cw-surface cw-milestone"
                  style={{ '--card-accent': m.theme.accent }}
                >
                  <div className="cw-milestone-orb" style={{ background: m.theme.core }} />
                  <div className="cw-milestone-body">
                    <div className="cw-milestone-meta">
                      <span>{m.sector}</span>
                      <span>·</span>
                      <span>{m.period}</span>
                      <span>·</span>
                      <span>{m.location}</span>
                    </div>
                    <h3 className="cw-milestone-title">{m.title}</h3>
                    <div className="cw-milestone-org">{m.organization}</div>

                    <div className="cw-tag-row">
                      {m.metrics.map((metric) => (
                        <span key={metric} className="cw-tag">
                          {metric}
                        </span>
                      ))}
                    </div>

                    <ul className="cw-bullets compact">
                      {m.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ======================================================
            WORLD 05 — PLANET ACHIEVEMENTS (SOLAR CRIMSON)
            ====================================================== */}
        <section
          id="planet-achievements"
          data-world-idx={4}
          ref={(el) => { worldRefs.current[4] = el; }}
          className="cw-world left"
          style={{ '--w-accent': WORLDS[4].accent }}
        >
          <div className="cw-backdrop-planet left" ref={(el) => { planetRefs.current[4] = el; }}>
            <GiantPlanet id="achievements" {...WORLDS[4].planet} />
          </div>

          <div className="cw-inner">
            <div className="cw-world-hero-row">
              <div className="cw-world-head">
                <div className="cw-world-title">{WORLDS[4].title}</div>
                <p className="cw-world-invite">{WORLDS[4].invite}</p>
              </div>
              <div className="cw-orbit-moon" ref={(el) => { moonRefs.current[4] = el; }}>
                <div className="cw-moon-kicker">{WORLDS[4].moonLabel}</div>
                <CraterMoon id="achievements" {...WORLDS[4].moon} size={132} />
                <div className="cw-moon-title">{WORLDS[4].moonTitle}</div>
              </div>
            </div>

            <div className="cw-cp-grid">
              {competitiveStats.map((st) => (
                <div key={st.id} className="cw-surface cw-cp-card">
                  <div className="cw-cp-val" style={{ color: st.color }}>
                    {st.headline}
                  </div>
                  <div>
                    <div className="cw-cp-plat">{st.platform}</div>
                    <div className="cw-cp-sub" style={{ color: st.color }}>
                      {st.subtitle}
                    </div>
                    <div className="cw-cp-detail">{st.detail}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cw-impact-strip">
              {impactMetrics.map((m) => (
                <div key={m.label} className="cw-surface cw-impact-item">
                  <div className="cw-metric-val">
                    {m.prefix || ''}
                    {m.value.toFixed(m.decimals)}
                    {m.suffix}
                  </div>
                  <div className="cw-metric-label">{m.label}</div>
                  <div className="cw-metric-sub">{m.note}</div>
                </div>
              ))}
            </div>

            {/* Curated Certificates Showcase (clean, uncluttered, direct PDF links) */}
            <div className="cw-certs-wrap">
              <div className="cw-certs-head">
                <div className="cw-certs-title-row">
                  <Award size={18} className="cw-certs-icon" />
                  <h3 className="cw-certs-heading">SELECTED CERTIFICATES</h3>
                </div>
                <a
                  href={certificatesRepoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="cw-certs-all"
                >
                  <span>All Certificates on GitHub</span>
                  <ExternalLink size={13} />
                </a>
              </div>

              <div className="cw-certs-grid">
                {visibleCertificates.map((cert) => (
                  <a
                    key={cert.id}
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="cw-surface cw-cert-card"
                    style={{ '--card-accent': cert.accent }}
                  >
                    <div className="cw-cert-top">
                      <span className="cw-cert-tag">{cert.tag}</span>
                      <span className="cw-cert-date">{cert.date}</span>
                    </div>
                    <h4 className="cw-cert-title">{cert.title}</h4>
                    <div className="cw-cert-issuer">{cert.issuer}</div>
                    <div className="cw-cert-link">
                      <span>View</span>
                      <ExternalLink size={12} />
                    </div>
                  </a>
                ))}
              </div>

              {hiddenCertCount > 0 && (
                <div className="cw-certs-more-wrap">
                  <button
                    type="button"
                    className="cw-certs-more-btn"
                    onClick={() => setShowAllCerts((prev) => !prev)}
                  >
                    {showAllCerts ? 'Show Less' : `More (${hiddenCertCount} more)`}
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ======================================================
            WORLD 06 — PLANET CONTACT (ROSE MIDNIGHT)
            ====================================================== */}
        <footer
          id="planet-contact"
          data-world-idx={5}
          ref={(el) => { worldRefs.current[5] = el; }}
          className="cw-world right cw-footer-world"
          style={{ '--w-accent': WORLDS[5].accent }}
        >
          <div className="cw-backdrop-planet right" ref={(el) => { planetRefs.current[5] = el; }}>
            <GiantPlanet id="contact" {...WORLDS[5].planet} flip />
          </div>

          <div className="cw-inner">
            <div className="cw-world-hero-row reverse">
              <div className="cw-world-head">
                <div className="cw-world-title">{WORLDS[5].title}</div>
                <p className="cw-world-invite">{WORLDS[5].invite}</p>
              </div>
              <div className="cw-orbit-moon" ref={(el) => { moonRefs.current[5] = el; }}>
                <div className="cw-moon-kicker">{WORLDS[5].moonLabel}</div>
                <CraterMoon id="contact" {...WORLDS[5].moon} size={132} />
                <div className="cw-moon-title">{WORLDS[5].moonTitle}</div>
              </div>
            </div>

            <div className="cw-contact-grid">
              <button type="button" className="cw-surface cw-contact-tile" onClick={handleCopyEmail}>
                {copied ? <Check size={20} /> : <Mail size={20} />}
                <span className="cw-contact-k">
                  {copied ? 'COPIED' : 'EMAIL'} <Copy size={11} />
                </span>
                <span className="cw-contact-v">{profile.email}</span>
              </button>

              <a href={profile.phoneHref} className="cw-surface cw-contact-tile">
                <Phone size={20} />
                <span className="cw-contact-k">PHONE</span>
                <span className="cw-contact-v">{profile.phone}</span>
              </a>

              <div className="cw-surface cw-contact-tile static">
                <MapPin size={20} />
                <span className="cw-contact-k">LOCATION</span>
                <span className="cw-contact-v">{profile.location}</span>
              </div>
            </div>

            <div className="cw-contact-socials">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="cw-pill-btn">
                <LinkedinIcon size={15} />
                <span>LinkedIn</span>
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="cw-pill-btn">
                <GithubIcon size={15} />
                <span>GitHub</span>
              </a>
            </div>

            <div className="cw-copyright">
              © {profile.name} · Galaxy Portfolio
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
