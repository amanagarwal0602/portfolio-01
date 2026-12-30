import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Award,
  Check,
  Copy,
  ExternalLink,
  FileText,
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
import { ENCOUNTERS } from './SpaceEncounters';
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
    invite: "Here you'll see my CodeChef 3-Star rating, 115+ LeetCode problems, impact, and certificates.",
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

  const planetRef = useRef(null);
  const moonRef = useRef(null);
  const activeIdxRef = useRef(0);
  const transitActiveRef = useRef(false);
  const cooldownUntilRef = useRef(0);
  const timersRef = useRef([]);
  const pendingTargetRef = useRef(null);
  const touchStartYRef = useRef(null);
  const edgeAccumulatorRef = useRef(0);
  const encounterCountRef = useRef(0);

  const activeWorld = WORLDS[activeIdx];
  const prevWorld = activeIdx > 0 ? WORLDS[activeIdx - 1] : null;
  const nextWorld = activeIdx < WORLDS.length - 1 ? WORLDS[activeIdx + 1] : null;

  const clearTransitTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  const finishTransit = useCallback(
    (targetIdx) => {
      clearTransitTimers();
      document.body.style.overflow = '';
      setShaking(false);
      setTransit(null);
      setActiveIdx(targetIdx);
      activeIdxRef.current = targetIdx;
      transitActiveRef.current = false;
      edgeAccumulatorRef.current = 0;
      cooldownUntilRef.current = performance.now() + 950;
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [clearTransitTimers]
  );

  const launchMovieTransit = useCallback(
    (targetIdx) => {
      if (targetIdx < 0 || targetIdx >= WORLDS.length) return;
      const fromIdx = activeIdxRef.current;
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
      edgeAccumulatorRef.current = 0;
      const direction = targetIdx > fromIdx ? 1 : -1;
      const from = WORLDS[fromIdx];
      const to = WORLDS[targetIdx];
      const encounter = ENCOUNTERS[encounterCountRef.current % ENCOUNTERS.length];
      encounterCountRef.current += 1;

      // Compute exact intermediate planets to fly past during multi-planet jumps
      // (e.g. Planet Contact -> Planet About Me passes Achievements, Experience, Projects, Skills!)
      const passBy = [];
      if (Math.abs(targetIdx - fromIdx) > 1) {
        const step = direction;
        for (let i = fromIdx + step; i !== targetIdx; i += step) {
          passBy.push(WORLDS[i]);
        }
      }

      document.body.style.overflow = 'hidden';
      setTransit({ from, to, phase: 'ignition', direction, encounter, passBy, activePassIdx: -1 });
      setShaking(true);

      const warpStart = 480;
      const perPassMs = 540;
      const warpDuration = passBy.length > 0 ? passBy.length * perPassMs + 340 : 1240;
      const landingStart = warpStart + warpDuration;

      // Phase 2: Big rocket leaves origin planet; multi-jump zips past every intermediate planet in order!
      timersRef.current.push(
        window.setTimeout(() => {
          setShaking(false);
          setTransit({
            from,
            to,
            phase: 'warp',
            direction,
            encounter,
            passBy,
            activePassIdx: passBy.length > 0 ? 0 : -1,
          });
          setActiveIdx(targetIdx);
          activeIdxRef.current = targetIdx;
          window.scrollTo({ top: 0, behavior: 'auto' });
        }, warpStart)
      );

      // Cycle through each intermediate passing planet outside the window
      if (passBy.length > 1) {
        for (let pIdx = 1; pIdx < passBy.length; pIdx++) {
          timersRef.current.push(
            window.setTimeout(() => {
              setTransit((prev) => (prev ? { ...prev, activePassIdx: pIdx } : prev));
            }, warpStart + pIdx * perPassMs)
          );
        }
      }

      // Phase 3: Entering planet atmosphere, touchdown shockwave & landing vibration
      timersRef.current.push(
        window.setTimeout(() => {
          setTransit({ from, to, phase: 'landing', direction, encounter, passBy, activePassIdx: -1 });
          setShaking(true);
        }, landingStart)
      );

      timersRef.current.push(
        window.setTimeout(() => {
          setShaking(false);
        }, landingStart + 400)
      );

      // Phase 4: Reveal pure destination planet environment cleanly
      timersRef.current.push(
        window.setTimeout(() => {
          document.body.style.overflow = '';
          setTransit(null);
          transitActiveRef.current = false;
          cooldownUntilRef.current = performance.now() + 950;
        }, landingStart + 680)
      );
    },
    [clearTransitTimers, finishTransit]
  );

  useEffect(() => {
    return () => {
      clearTransitTimers();
      document.body.style.overflow = '';
    };
  }, [clearTransitTimers]);

  // Press SPACE or ESCAPE during the movie cut to skip straight to the planet
  useEffect(() => {
    if (!transit) return;
    const onKeyDown = (e) => {
      if (e.code === 'Space' || e.key === ' ' || e.key === 'Escape') {
        e.preventDefault();
        if (pendingTargetRef.current !== null) {
          finishTransit(pendingTargetRef.current);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [transit, finishTransit]);

  // Scroll-boundary launch: NO peeking of the next planet!
  // Scroll down past the bottom star horizon -> launch forward.
  // Scroll up at the top of a planet -> rocket flies backwards to return.
  useEffect(() => {
    const canTrigger = () =>
      !transitActiveRef.current && performance.now() >= cooldownUntilRef.current;

    const onWheel = (e) => {
      if (!canTrigger()) return;
      const vh = window.innerHeight || 800;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
      const atBottom = scrollY >= maxScroll - 8;
      const atTop = scrollY <= 4;

      if (e.deltaY > 12 && atBottom) {
        edgeAccumulatorRef.current += e.deltaY;
        if (edgeAccumulatorRef.current > 65) {
          const target = activeIdxRef.current < WORLDS.length - 1 ? activeIdxRef.current + 1 : 0;
          launchMovieTransit(target);
        }
      } else if (e.deltaY < -12 && atTop && activeIdxRef.current > 0) {
        edgeAccumulatorRef.current += Math.abs(e.deltaY);
        if (edgeAccumulatorRef.current > 65) {
          launchMovieTransit(activeIdxRef.current - 1);
        }
      } else {
        edgeAccumulatorRef.current = 0;
      }
    };

    const onTouchStart = (e) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchEnd = (e) => {
      if (!canTrigger() || touchStartYRef.current === null) return;
      const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
      const dy = touchStartYRef.current - endY;
      touchStartYRef.current = null;
      if (Math.abs(dy) < 55) return;

      const vh = window.innerHeight || 800;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);

      if (dy > 0 && scrollY >= maxScroll - 14) {
        const target = activeIdxRef.current < WORLDS.length - 1 ? activeIdxRef.current + 1 : 0;
        launchMovieTransit(target);
      } else if (dy < 0 && scrollY <= 8 && activeIdxRef.current > 0) {
        launchMovieTransit(activeIdxRef.current - 1);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [launchMovieTransit]);

  // Smooth horizontal parallax of active planet & moon as user scrolls inside the planet
  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight || 800;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const isLeft = activeWorld.side === 'left';
      const dir = isLeft ? 1 : -1;

      if (planetRef.current) {
        const px = ratio * -90 * dir;
        const py = ratio * 36;
        const scale = 1 + ratio * 0.08;
        planetRef.current.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      }
      if (moonRef.current) {
        const mx = ratio * 42 * dir;
        const my = ratio * 16;
        moonRef.current.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0)`;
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
  }, [activeIdx, activeWorld.side]);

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
      {/* Full-screen Movie Transit: Star -> Expanding Planet + Big Rocket + Spacebar Skip */}
      <PlanetTransitOverlay
        transit={transit}
        onSkip={() => {
          if (pendingTargetRef.current !== null) finishTransit(pendingTargetRef.current);
        }}
      />

      {/* Sector atmosphere background */}
      <div className="cw-sky" aria-hidden="true">
        <div
          className="cw-sky-layer active"
          style={{ background: activeWorld.bg }}
        />
      </div>

      <GalaxyVoyageCanvas />

      {/* Top HUD */}
      <header className="cw-hud">
        <button
          type="button"
          className="cw-brand cw-brand-btn"
          onClick={() => launchMovieTransit(0)}
          title="Return to Planet About Me"
        >
          <span className="cw-brand-mark">{profile.monogram}</span>
          <span className="cw-brand-text">{profile.name}</span>
        </button>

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

      {/* ONLY the current active planet is rendered — next planet stays a tiny distant star! */}
      <main className="cw-main">
        <section
          key={activeWorld.id}
          id={activeWorld.id}
          className={`cw-world cw-world-enter ${activeWorld.side} ${
            activeWorld.id === 'planet-about' ? 'is-about' : ''
          }`}
          style={{ '--w-accent': activeWorld.accent }}
        >
          <div
            className={`cw-backdrop-planet ${activeWorld.side}`}
            ref={planetRef}
            aria-hidden="true"
          >
            <GiantPlanet
              id={activeWorld.id}
              {...activeWorld.planet}
              flip={activeWorld.side === 'right'}
            />
          </div>

          <div className="cw-inner">
            {/* Subtle return star beacon at top when on later planets */}
            {prevWorld && (
              <button
                type="button"
                className="cw-star-beacon top"
                style={{ '--beacon-c': prevWorld.accent }}
                onClick={() => launchMovieTransit(activeIdx - 1)}
              >
                <span className="cw-tiny-star" />
                <ArrowUp size={12} />
                <span>Scroll up to return to {prevWorld.title}</span>
              </button>
            )}

            <div
              className={`cw-world-hero-row ${activeWorld.side === 'right' ? 'reverse' : ''} ${
                activeWorld.id === 'planet-about' ? 'compact' : ''
              }`}
            >
              <div className="cw-world-head">
                <div className="cw-world-title">{activeWorld.title}</div>
                <p className="cw-world-invite">{activeWorld.invite}</p>
              </div>
              <div className="cw-orbit-moon" ref={moonRef}>
                <div className="cw-moon-kicker">{activeWorld.moonLabel}</div>
                <CraterMoon
                  id={activeWorld.id}
                  {...activeWorld.moon}
                  size={activeWorld.id === 'planet-about' ? 92 : 136}
                />
                <div className="cw-moon-title">{activeWorld.moonTitle}</div>
              </div>
            </div>

            {/* WORLD 01: ABOUT ME (Seamless, borderless, fits cleanly in 100vh without scrolling!) */}
            {activeWorld.id === 'planet-about' && (
              <div className="cw-about-layout">
                <div className="cw-about-seamless">
                  <h1 className="cw-hero-name">{profile.name}</h1>
                  <p className="cw-hero-tag">{profile.tagline}</p>
                  <p className="cw-hero-bio">{profile.objective}</p>

                  <div className="cw-links-row">
                    <a
                      href={profile.resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="cw-pill-btn solid"
                    >
                      <FileText size={15} />
                      <span>Resume</span>
                    </a>
                    <a href={profile.github} target="_blank" rel="noreferrer" className="cw-pill-btn">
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
            )}

            {/* WORLD 02: SKILLS */}
            {activeWorld.id === 'planet-skills' && (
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
            )}

            {/* WORLD 03: PROJECTS */}
            {activeWorld.id === 'planet-projects' && (
              <>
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
              </>
            )}

            {/* WORLD 04: EXPERIENCE */}
            {activeWorld.id === 'planet-experience' && (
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
            )}

            {/* WORLD 05: ACHIEVEMENTS & CERTIFICATES */}
            {activeWorld.id === 'planet-achievements' && (
              <>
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
              </>
            )}

            {/* WORLD 06: CONTACT */}
            {activeWorld.id === 'planet-contact' && (
              <>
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
              </>
            )}

            {/* Distant star horizon with exact next planet name — or golden return home beacon from the very last planet! */}
            <div className="cw-star-horizon">
              {nextWorld ? (
                <button
                  type="button"
                  className="cw-star-beacon bottom"
                  style={{ '--beacon-c': nextWorld.accent }}
                  onClick={() => launchMovieTransit(activeIdx + 1)}
                  aria-label={`Scroll down to launch to ${nextWorld.title}`}
                >
                  <span className="cw-distant-star" />
                  <span className="cw-star-label">
                    Scroll down to launch to {nextWorld.title} <ArrowDown size={13} />
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  className="cw-star-beacon bottom"
                  style={{ '--beacon-c': WORLDS[0].accent }}
                  onClick={() => launchMovieTransit(0)}
                  aria-label="Launch back to Planet About Me"
                >
                  <span className="cw-distant-star" />
                  <span className="cw-star-label">
                    Launch back to {WORLDS[0].title} (Fly past all planets) <ArrowUp size={13} />
                  </span>
                </button>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
