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
import LandingRocket from './LandingRocket';
import { CraterMoon, GiantPlanet } from './PlanetArt';
import SpaceEncounter from './SpaceEncounters';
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

// Each real gap between planets has a VAST cosmic distance & unique space encounter!
const VOYAGE_GAPS = [
  { heightVh: 170, encounter: 'comet-shower', tag: 'CROSSING COMET STREAM', align: 'right', curveDir: 1 },
  { heightVh: 205, encounter: 'spiral-galaxy', tag: 'PASSING SPIRAL GALAXY', align: 'left', curveDir: -1 },
  { heightVh: 240, encounter: 'alien-ufo', tag: 'ALIEN CRAFT DETECTED', align: 'right', curveDir: 1 },
  { heightVh: 185, encounter: 'asteroid-belt', tag: 'NAVIGATING ASTEROID FIELD', align: 'left', curveDir: -1 },
  { heightVh: 215, encounter: 'binary-pulsar', tag: 'ORBITING BINARY STARS', align: 'right', curveDir: 1 },
];

const VB_W = 1000;
const VB_H = 1000;

function getGapCurve(dir) {
  return {
    p0: { x: 500, y: 0 },
    p1: { x: 500 + dir * 420, y: 270 },
    p2: { x: 500 - dir * 420, y: 690 },
    p3: { x: 500, y: 1000 },
  };
}

function cubicPt(t, c) {
  const mt = 1 - t;
  return {
    x: mt * mt * mt * c.p0.x + 3 * mt * mt * t * c.p1.x + 3 * mt * t * t * c.p2.x + t * t * t * c.p3.x,
    y: mt * mt * mt * c.p0.y + 3 * mt * mt * t * c.p1.y + 3 * mt * t * t * c.p2.y + t * t * t * c.p3.y,
  };
}

function cubicVel(t, c) {
  const mt = 1 - t;
  return {
    x: 3 * mt * mt * (c.p1.x - c.p0.x) + 6 * mt * t * (c.p2.x - c.p1.x) + 3 * t * t * (c.p3.x - c.p2.x),
    y: 3 * mt * mt * (c.p1.y - c.p0.y) + 6 * mt * t * (c.p2.y - c.p1.y) + 3 * t * t * (c.p3.y - c.p2.y),
  };
}

const STATUS_CLASS = {
  Completed: 'completed',
  'In Progress': 'in-progress',
  Prototype: 'prototype',
};

const PROJECT_FILTERS = ['All', 'Completed', 'In Progress', 'Prototype'];

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function GalaxyVoyage({ onNavigate }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [projectFilter, setProjectFilter] = useState('All');
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [copied, setCopied] = useState(false);
  const [autoFlyingTo, setAutoFlyingTo] = useState(null);

  const worldRefs = useRef([]);
  const planetRefs = useRef([]);
  const moonRefs = useRef([]);
  const expandRefs = useRef([]);
  const gapRefs = useRef([]);
  const gapRocketRefs = useRef([]);
  const gapTrailRefs = useRef([]);
  const gapEncRefs = useRef([]);
  const gapDotRefs = useRef([]);
  const gapPlanetRefs = useRef([]);
  const activeIdxRef = useRef(0);
  const autoScrollRafRef = useRef(0);

  const activeWorld = WORLDS[activeIdx];

  const stopAutoScroll = useCallback(() => {
    if (autoScrollRafRef.current) {
      window.cancelAnimationFrame(autoScrollRafRef.current);
      autoScrollRafRef.current = 0;
    }
    setAutoFlyingTo(null);
  }, []);

  // Real smooth auto-scroll flight straight down (or up!) through the actual galaxy page
  const flyToPlanet = useCallback(
    (targetIdx) => {
      const targetEl = worldRefs.current[targetIdx];
      if (!targetEl) return;

      stopAutoScroll();
      const startY = window.scrollY;
      const targetY = Math.max(0, targetEl.offsetTop);
      const distance = Math.abs(targetY - startY);
      if (distance < 10) return;

      // Duration scales naturally with real vast distance (clamped so it feels cinematic yet brisk!)
      const duration = Math.min(4200, Math.max(1850, distance * 0.62));
      const startTime = performance.now();
      setAutoFlyingTo(WORLDS[targetIdx].title);

      const step = (now) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = easeInOutCubic(progress);
        window.scrollTo({ top: startY + (targetY - startY) * eased, behavior: 'auto' });

        if (progress < 1) {
          autoScrollRafRef.current = window.requestAnimationFrame(step);
        } else {
          autoScrollRafRef.current = 0;
          setAutoFlyingTo(null);
        }
      };

      autoScrollRafRef.current = window.requestAnimationFrame(step);
    },
    [stopAutoScroll]
  );

  // Cancel auto-scroll instantly on Space, Escape, or manual wheel/touch
  useEffect(() => {
    const onKey = (e) => {
      if ((e.code === 'Space' || e.key === ' ' || e.key === 'Escape') && autoScrollRafRef.current) {
        e.preventDefault();
        stopAutoScroll();
      }
    };
    const onManual = () => {
      if (autoScrollRafRef.current) stopAutoScroll();
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('wheel', onManual, { passive: true });
    window.addEventListener('touchstart', onManual, { passive: true });
    return () => {
      stopAutoScroll();
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('wheel', onManual);
      window.removeEventListener('touchstart', onManual);
    };
  }, [stopAutoScroll]);

  // Single ultra-smooth RAF scroll engine (ZERO React re-renders during scroll!):
  // 1. Moves each giant ringed planet & moon smoothly horizontally
  // 2. Flies the REAL vertical rocket straight down each Deep Space Voyage Gap (lifting off pad -> encountering galaxy/UFO/asteroids -> landing on next planet!)
  // 3. Gently EXPANDS each planet's card grid open as the rocket lands!
  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight || 800;

      let bestIdx = activeIdxRef.current;
      let bestDist = Infinity;

      // Planets + moons + landing card expansion
      for (let i = 0; i < WORLDS.length; i++) {
        const sec = worldRefs.current[i];
        const pEl = planetRefs.current[i];
        const mEl = moonRefs.current[i];
        const expEl = expandRefs.current[i];
        if (!sec) continue;

        const rect = sec.getBoundingClientRect();
        const centerDist = Math.abs(rect.top + Math.min(rect.height, vh) * 0.5 - vh * 0.5);
        if (centerDist < bestDist) {
          bestDist = centerDist;
          bestIdx = i;
        }
        if (rect.bottom < -vh * 0.6 || rect.top > vh * 1.6) continue;

        const effectiveH = Math.min(rect.height, vh);
        const offset = Math.max(-1.4, Math.min(1.4, (rect.top + effectiveH * 0.5 - vh * 0.5) / vh));
        const dir = WORLDS[i].side === 'left' ? 1 : -1;

        if (pEl) {
          const px = -offset * 95 * dir;
          const py = offset * 36;
          const sc = 0.92 + (1 - Math.min(1, Math.abs(offset))) * 0.14;
          pEl.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scale(${sc.toFixed(3)})`;
        }

        if (mEl) {
          const mx = offset * 42 * dir;
          const my = offset * 14;
          mEl.style.transform = `translate3d(${mx.toFixed(1)}px, ${my.toFixed(1)}px, 0)`;
        }

        // Smoothly EXPAND planet's cards/info when arriving onto that planet!
        if (expEl && i > 0) {
          const enter = Math.max(0, Math.min(1, (vh * 0.92 - rect.top) / (vh * 0.55)));
          const eased = 1 - Math.pow(1 - enter, 3);
          expEl.style.opacity = (0.18 + eased * 0.82).toFixed(3);
          expEl.style.transform = `translate3d(0, ${((1 - eased) * 28).toFixed(1)}px, 0) scale(${(0.94 + eased * 0.06).toFixed(3)})`;
        }
      }

      // Real on-page rocket flying along winding left-right S-curve with exact nose-forward tangent!
      for (let g = 0; g < VOYAGE_GAPS.length; g++) {
        const gap = gapRefs.current[g];
        const rEl = gapRocketRefs.current[g];
        const tEl = gapTrailRefs.current[g];
        const eEl = gapEncRefs.current[g];
        const dotEl = gapDotRefs.current[g];
        const apEl = gapPlanetRefs.current[g];
        if (!gap || !rEl) continue;

        const rect = gap.getBoundingClientRect();
        if (rect.bottom < -vh * 0.5 || rect.top > vh * 1.5) continue;

        const curve = getGapCurve(VOYAGE_GAPS[g].curveDir);
        const prog = Math.max(0, Math.min(1, (vh * 0.68 - rect.top) / (rect.height + vh * 0.08)));

        const pos = cubicPt(prog, curve);
        const vel = cubicVel(prog, curve);

        // Compute exact screen-space tangent angle so rocket nose ALWAYS faces movement direction!
        const sx = rect.width / VB_W;
        const sy = rect.height / VB_H;
        const rawAngle = Math.atan2(vel.y * sy, vel.x * sx) * (180 / Math.PI);
        // Smooth vertical departure off the bottom edge of the previous card (90deg down)
        const departBlend = Math.min(1, prog / 0.12);
        const angle = 90 + (rawAngle - 90) * departBlend;

        const rScale = 0.88 + Math.sin(prog * Math.PI) * 0.28;
        const rOpacity = prog > 0.9 ? Math.max(0, 1 - (prog - 0.9) / 0.1) : 1;
        rEl.style.left = `${(pos.x / VB_W) * 100}%`;
        rEl.style.top = `${(pos.y / VB_H) * 100}%`;
        rEl.style.opacity = rOpacity.toFixed(3);
        rEl.style.transform = `translate3d(-50%, -50%, 0) rotate(${angle.toFixed(1)}deg) scale(${rScale.toFixed(3)})`;

        // Draw glowing flight trail right behind the rocket
        if (tEl) {
          const totalLen = Number(tEl.dataset.len) || 1400;
          tEl.style.strokeDasharray = `${totalLen}`;
          tEl.style.strokeDashoffset = `${(totalLen * (1 - prog)).toFixed(1)}`;
        }

        // First the next planet is ONLY a tiny glowing dot...
        if (dotEl) {
          const dotOpacity = prog < 0.28 ? 0.55 + prog * 1.6 : Math.max(0, 1 - (prog - 0.28) / 0.26);
          const dotScale = 0.7 + prog * 1.6;
          dotEl.style.opacity = dotOpacity.toFixed(3);
          dotEl.style.transform = `translate3d(-50%, 50%, 0) scale(${dotScale.toFixed(3)})`;
        }

        // ...then it smoothly ENLARGES into a massive glowing ringed planet as you approach!
        if (apEl) {
          const growRaw = Math.max(0, Math.min(1, (prog - 0.18) / 0.72));
          const growEased = Math.pow(growRaw, 1.55);
          const pScale = 0.03 + growEased * 1.05;
          const pOp = Math.min(1, growRaw * 1.8);
          apEl.style.transform = `translate3d(-50%, 42%, 0) scale(${pScale.toFixed(3)})`;
          apEl.style.opacity = pOp.toFixed(3);
        }

        // Mid-space encounter drifts gracefully past
        if (eEl) {
          const ex = (prog - 0.5) * (VOYAGE_GAPS[g].align === 'left' ? 95 : -95);
          const eSc = 0.84 + Math.sin(prog * Math.PI) * 0.22;
          const eOp = Math.max(0.15, Math.sin(prog * Math.PI) * 1.15);
          eEl.style.transform = `translate3d(${ex.toFixed(1)}px, 0, 0) scale(${eSc.toFixed(3)})`;
          eEl.style.opacity = Math.min(1, eOp).toFixed(3);
        }
      }

      if (bestIdx !== activeIdxRef.current) {
        activeIdxRef.current = bestIdx;
        setActiveIdx(bestIdx);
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

  const renderPlanetContent = (world, idx) => {
    if (world.id === 'planet-about') {
      return (
        <div className="cw-about-layout">
          <div className="cw-about-card">
            <h1 className="cw-hero-name">{profile.name}</h1>
            <p className="cw-hero-tag">{profile.tagline}</p>
            <p className="cw-hero-bio">{profile.objective}</p>

            <div className="cw-links-row">
              <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="cw-pill-btn solid">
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
      );
    }

    if (world.id === 'planet-skills') {
      return (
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
      );
    }

    if (world.id === 'planet-projects') {
      return (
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
                  <span className="cw-project-dot" style={{ background: project.theme.core }} />
                  <div className="cw-project-head">
                    <div className="cw-project-code-row">
                      <span className="cw-project-code">
                        #{project.code} · {project.year} · {project.category}
                      </span>
                      {project.status && (
                        <span className={`project-status-badge ${STATUS_CLASS[project.status] || ''}`}>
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
      );
    }

    if (world.id === 'planet-experience') {
      return (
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
      );
    }

    if (world.id === 'planet-achievements') {
      return (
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
              <a href={certificatesRepoUrl} target="_blank" rel="noreferrer" className="cw-certs-all">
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
      );
    }

    // Contact (last planet)
    return (
      <div data-idx={idx}>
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

        <div className="cw-return-home-pad">
          <button
            type="button"
            className="cw-horizon-launch"
            style={{ '--next-c': WORLDS[0].accent }}
            onClick={() => flyToPlanet(0)}
          >
            <LandingRocket accentColor={WORLDS[0].accent} className="cw-pad-rocket-up" />
            <span>
              Launch back to {WORLDS[0].title} <ArrowUp size={13} />
            </span>
          </button>
        </div>

        <div className="cw-copyright">© {profile.name} · Galaxy Portfolio</div>
      </div>
    );
  };

  return (
    <div className="cw-shell" style={{ '--w-accent': activeWorld.accent }}>
      {/* Live atmospheric sky cross-fade */}
      <div className="cw-sky" aria-hidden="true">
        {WORLDS.map((w, idx) => (
          <div
            key={w.id}
            className={`cw-sky-layer ${idx === activeIdx ? 'active' : ''}`}
            style={{ background: w.bg }}
          />
        ))}
      </div>

      <GalaxyVoyageCanvas />

      {/* Top HUD */}
      <header className="cw-hud">
        <button
          type="button"
          className="cw-brand cw-brand-btn"
          onClick={() => flyToPlanet(0)}
          title="Return to Planet About Me"
        >
          <span className="cw-brand-mark">{profile.monogram}</span>
          <span className="cw-brand-text">{profile.name}</span>
        </button>

        <div className="cw-announcement" role="status" aria-live="polite">
          <Volume2 size={14} className="cw-ann-icon" />
          <span className="cw-ann-text">
            {autoFlyingTo ? `FLYING TO ${autoFlyingTo}` : activeWorld.announcement}
          </span>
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
                onClick={() => flyToPlanet(idx)}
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

      {/* Subtle status pill ONLY while auto-scrolling through the real page */}
      {autoFlyingTo && (
        <button type="button" className="cw-autofly-pill" onClick={stopAutoScroll}>
          SPACE TO STOP
        </button>
      )}

      {/* Continuous Real Solar System Page: Planet -> Standing Rocket on Curved Horizon -> Real Variable Space Gap -> Next Planet! */}
      <main className="cw-main">
        {WORLDS.map((world, idx) => {
          const gap = VOYAGE_GAPS[idx];
          const nextWorld = WORLDS[idx + 1];

          return (
            <div key={world.id} className="cw-chapter">
              <section
                id={world.id}
                data-world-idx={idx}
                ref={(el) => { worldRefs.current[idx] = el; }}
                className={`cw-world ${world.side} ${idx === 0 ? 'is-about' : ''}`}
                style={{ '--w-accent': world.accent }}
              >
                <div
                  className={`cw-backdrop-planet ${world.side}`}
                  ref={(el) => { planetRefs.current[idx] = el; }}
                  aria-hidden="true"
                >
                  <GiantPlanet id={world.id} {...world.planet} flip={world.side === 'right'} />
                </div>

                <div className="cw-inner">
                  <div
                    className={`cw-world-hero-row ${world.side === 'right' ? 'reverse' : ''} ${
                      idx === 0 ? 'compact' : ''
                    }`}
                  >
                    <div className="cw-world-head">
                      <div className="cw-world-title">{world.title}</div>
                      <p className="cw-world-invite">{world.invite}</p>
                    </div>
                    <div className="cw-orbit-moon" ref={(el) => { moonRefs.current[idx] = el; }}>
                      <div className="cw-moon-kicker">{world.moonLabel}</div>
                      <CraterMoon id={world.id} {...world.moon} size={idx === 0 ? 86 : 132} />
                      <div className="cw-moon-title">{world.moonTitle}</div>
                    </div>
                  </div>

                  {/* Planet cards expand smoothly right as the rocket touches down! */}
                  <div
                    className="cw-expand-body"
                    ref={(el) => { expandRefs.current[idx] = el; }}
                  >
                    {renderPlanetContent(world, idx)}
                  </div>

                  {/* Launch Horizon CTA docked cleanly right on the bottom edge of the planet's last card! */}
                  {nextWorld && (
                    <div className="cw-launch-row">
                      <button
                        type="button"
                        className="cw-horizon-launch"
                        style={{ '--next-c': nextWorld.accent }}
                        onClick={() => flyToPlanet(idx + 1)}
                      >
                        <ArrowDown size={13} />
                        <span>Scroll down to launch to {nextWorld.title}</span>
                      </button>
                    </div>
                  )}
                </div>
              </section>

              {/* VAST DEEP SPACE VOYAGE GAP (170vh-240vh): winding S-curve rocket -> dot enlarges into planet! */}
              {gap && nextWorld && (() => {
                const c = getGapCurve(gap.curveDir);
                const dPath = `M ${c.p0.x} ${c.p0.y} C ${c.p1.x} ${c.p1.y}, ${c.p2.x} ${c.p2.y}, ${c.p3.x} ${c.p3.y}`;
                return (
                  <div
                    className="cw-voyage-gap"
                    style={{ height: `${gap.heightVh}vh`, '--next-c': nextWorld.accent }}
                    ref={(el) => { gapRefs.current[idx] = el; }}
                    aria-hidden="true"
                  >
                    {/* Faint docked launch collar flush at top edge (under the previous planet's last card) */}
                    <div className="cw-surface-arc top" style={{ borderColor: world.accent }} />

                    {/* Winding S-curve dashed guide + live glowing trajectory trail */}
                    <svg
                      viewBox={`0 0 ${VB_W} ${VB_H}`}
                      preserveAspectRatio="none"
                      className="cw-curve-svg"
                    >
                      <path
                        d={dPath}
                        fill="none"
                        stroke="rgba(255,255,255,0.1)"
                        strokeWidth="2"
                        strokeDasharray="6 12"
                        vectorEffect="non-scaling-stroke"
                      />
                      <path
                        ref={(el) => {
                          gapTrailRefs.current[idx] = el;
                          if (el && !el.dataset.len) {
                            el.dataset.len = String(Math.round(el.getTotalLength()));
                          }
                        }}
                        d={dPath}
                        fill="none"
                        stroke={nextWorld.accent}
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        opacity="0.86"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>

                    {/* Unique space encounter drifting past along the long journey */}
                    <div
                      className={`cw-gap-encounter ${gap.align}`}
                      ref={(el) => { gapEncRefs.current[idx] = el; }}
                    >
                      <SpaceEncounter type={gap.encounter} accent={nextWorld.accent} />
                      <span className="cw-gap-tag">{gap.tag}</span>
                    </div>

                    {/* Next planet starts as a TINY DOT ahead... */}
                    <div
                      className="cw-gap-star-dot"
                      ref={(el) => { gapDotRefs.current[idx] = el; }}
                    />

                    {/* ...and ENLARGES smoothly into the full giant ringed planet! */}
                    <div
                      className="cw-gap-approach-planet"
                      ref={(el) => { gapPlanetRefs.current[idx] = el; }}
                    >
                      <GiantPlanet
                        id={`gap-dest-${nextWorld.id}`}
                        {...nextWorld.planet}
                        flip={nextWorld.side === 'right'}
                      />
                    </div>

                    {/* SLEEK ROCKET following the exact curve — nose ALWAYS pointed in movement direction! */}
                    <div
                      className="cw-curve-rocket"
                      ref={(el) => { gapRocketRefs.current[idx] = el; }}
                    >
                      <LandingRocket accentColor={nextWorld.accent} firing />
                    </div>

                    {/* Curved arrival planet horizon crest at the bottom of the gap */}
                    <div className="cw-surface-arc bottom" style={{ borderColor: nextWorld.accent }} />
                  </div>
                );
              })()}
            </div>
          );
        })}
      </main>
    </div>
  );
}
