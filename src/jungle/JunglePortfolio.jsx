import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import JungleCanvas from './JungleCanvas';
import { AnimalIcon } from './JungleIcons';
import junglePortrait from '../assets/amit-jungle-portrait.jpg';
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
import './jungle.css';

const TOTAL_M = orbitalMilestones.length;
const TOTAL_P = projects.length;
const navItems = [
  { id: 'j-home', label: 'Home' },
  { id: 'j-journey', label: 'Journey' },
  { id: 'j-projects', label: 'Projects' },
  { id: 'j-skills', label: 'Skills' },
  { id: 'j-metrics', label: 'Metrics' },
  { id: 'j-contact', label: 'Contact' },
];

export default function JunglePortfolio({ onNavigate }) {
  const [activeNav, setActiveNav] = useState('j-home');
  const activeNavRef = useRef('j-home');
  const gaugeRef = useRef(null);

  // Journey compass state & refs
  const trackRef = useRef(null);
  const nodeRefs = useRef([]);
  const progressFillRef = useRef(null);
  const degreeRef = useRef(null);
  const activeIdxRef = useRef(0);
  const targetPRef = useRef(0);
  const currentPRef = useRef(0);
  const rafRef = useRef(null);
  const [activeMilestone, setActiveMilestone] = useState(0);

  // Projects carousel
  const [activeProj, setActiveProj] = useState(0);
  const [spread, setSpread] = useState(320);
  const touchStartX = useRef(null);

  // Email copy
  const [copied, setCopied] = useState(false);

  // Combined smooth scroll: nav progress + dim-and-recede sections + damped compass revolution
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('.j-recede'));
    let navTicking = false;

    const applyCompass = (progress, isCompact) => {
      const continuous = progress * (TOTAL_M - 1);
      const rx = isCompact ? Math.min(126, window.innerWidth * 0.33) : 200;
      const ry = isCompact ? 46 : 112;
      const step = (Math.PI * 2) / TOTAL_M;

      for (let i = 0; i < TOTAL_M; i++) {
        const el = nodeRefs.current[i];
        if (!el) continue;
        const theta = Math.PI / 2 + (i - continuous) * step;
        const x = Math.cos(theta) * rx;
        const y = Math.sin(theta) * ry - Math.cos(theta) * (isCompact ? 6 : 12);
        const depth = (Math.sin(theta) + 1) / 2;
        const isActive = i === activeIdxRef.current;
        const baseScale = isCompact ? 0.56 + depth * 0.38 : 0.6 + depth * 0.44;
        const scale = baseScale + (isActive ? 0.08 : 0);
        const opacity = isActive ? 1 : 0.2 + depth * 0.38;

        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.zIndex = String(Math.round(10 + depth * 30 + (isActive ? 12 : 0)));
        el.style.opacity = opacity.toFixed(2);
      }

      if (progressFillRef.current) {
        progressFillRef.current.style.transform = `scaleX(${Math.max(0.06, progress).toFixed(3)})`;
      }
      if (degreeRef.current) {
        degreeRef.current.textContent = `${String(Math.round(progress * 360)).padStart(3, '0')}°`;
      }
    };

    const tickCompass = () => {
      rafRef.current = null;
      const isCompact = window.innerWidth <= 980;
      const diff = targetPRef.current - currentPRef.current;
      if (Math.abs(diff) > 0.001) {
        currentPRef.current += diff * (isCompact ? 0.22 : 0.28);
        applyCompass(currentPRef.current, isCompact);
        rafRef.current = requestAnimationFrame(tickCompass);
      } else {
        currentPRef.current = targetPRef.current;
        applyCompass(currentPRef.current, isCompact);
      }
    };

    const updateNavAndDepth = () => {
      navTicking = false;
      const vh = document.documentElement.clientHeight || window.innerHeight;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));

      if (gaugeRef.current) {
        gaugeRef.current.textContent = `${String(Math.round(ratio * 100)).padStart(2, '0')}%`;
      }

      let current = 'j-home';
      if (ratio >= 0.96) {
        current = 'j-contact';
      } else {
        const probe = window.scrollY + vh * 0.35;
        for (const item of navItems) {
          const el = document.getElementById(item.id);
          if (el && el.offsetTop <= probe) current = item.id;
        }
      }
      if (current !== activeNavRef.current) {
        activeNavRef.current = current;
        setActiveNav(current);
      }

      for (let i = 0; i < sections.length; i++) {
        const el = sections[i];
        const rect = el.getBoundingClientRect();
        let fade = 1;
        let shiftY = 0;
        let scale = 1;

        if (rect.bottom < vh * 0.92 && rect.top < 0) {
          const exited = Math.min(1, Math.max(0, 1 - rect.bottom / (vh * 0.92)));
          fade = 1 - exited * 0.72;
          scale = 1 - exited * 0.032;
          shiftY = -exited * 16;
        } else if (rect.top > vh * 0.72) {
          const ahead = Math.min(1, Math.max(0, (rect.top - vh * 0.72) / (vh * 0.45)));
          fade = 1 - ahead * 0.45;
          scale = 1 - ahead * 0.022;
          shiftY = ahead * 16;
        }
        el.style.opacity = fade.toFixed(3);
        el.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      }
    };

    const onScroll = () => {
      if (!navTicking) {
        navTicking = true;
        requestAnimationFrame(updateNavAndDepth);
      }

      const track = trackRef.current;
      if (track) {
        const vh = document.documentElement.clientHeight || window.innerHeight;
        const scrollable = Math.max(1, track.offsetHeight - vh);
        const progress = Math.min(1, Math.max(0, (window.scrollY - track.offsetTop) / scrollable));
        targetPRef.current = progress;
        const nextIdx = Math.min(TOTAL_M - 1, Math.max(0, Math.round(progress * (TOTAL_M - 1))));
        if (nextIdx !== activeIdxRef.current) {
          activeIdxRef.current = nextIdx;
          setActiveMilestone(nextIdx);
        }
        if (rafRef.current === null) rafRef.current = requestAnimationFrame(tickCompass);
      }
    };

    const onResize = () => {
      setSpread(window.innerWidth < 768 ? Math.min(200, window.innerWidth * 0.48) : 320);
      onScroll();
    };

    onResize();
    applyCompass(0, window.innerWidth <= 980);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const selectMilestone = (idx) => {
    const wrapped = ((idx % TOTAL_M) + TOTAL_M) % TOTAL_M;
    activeIdxRef.current = wrapped;
    setActiveMilestone(wrapped);
    const track = trackRef.current;
    if (!track) return;
    const vh = document.documentElement.clientHeight || window.innerHeight;
    const scrollable = Math.max(1, track.offsetHeight - vh);
    window.scrollTo({
      top: track.offsetTop + (wrapped / Math.max(1, TOTAL_M - 1)) * scrollable,
      behavior: 'smooth',
    });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const active = orbitalMilestones[activeMilestone];

  return (
    <div className="jungle-root">
      <JungleCanvas />

      <div className="jungle-shell">
        {/* Minimal Navigation */}
        <nav className="j-nav" aria-label="Jungle Theme Navigation">
          <a href="#j-home" className="j-brand">
            <span className="j-brand-mark">{profile.monogram}</span>
            <span>{profile.name}</span>
          </a>

          <ul className="j-nav-links">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`j-nav-link ${activeNav === item.id ? 'active' : ''}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="j-nav-right">
            <button
              type="button"
              className="j-switch-link"
              onClick={() => onNavigate('/')}
              title="Switch to Galaxy theme"
            >
              Galaxy
            </button>
            <span className="j-gauge" ref={gaugeRef}>
              00%
            </span>
          </div>
        </nav>

        <main>
          {/* Hero */}
          <section id="j-home" className="j-hero">
            <div className="j-container j-recede">
              <div className="j-hero-grid">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="j-hero-kicker">QA &amp; Testing · AI Data Operations</div>
                  <h1 className="j-hero-name">{profile.name}</h1>
                  <p className="j-hero-tagline">{profile.tagline}</p>
                  <p className="j-hero-summary">{profile.objective}</p>

                  <div className="j-hero-actions">
                    <a href="#j-contact" className="j-btn-primary">
                      Get in Touch
                    </a>
                    <a href={profile.linkedin} target="_blank" rel="noreferrer" className="j-text-link">
                      <LinkedinIcon size={15} />
                      LinkedIn
                    </a>
                    <a href={profile.github} target="_blank" rel="noreferrer" className="j-text-link">
                      <GithubIcon size={15} />
                      GitHub
                    </a>
                    <span className="j-location">
                      <MapPin size={13} />
                      {profile.location}
                    </span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.75, delay: 0.1 }}
                >
                  <div className="j-medallion-wrap">
                    <div className="j-ring-outer">
                      <span className="j-ring-bud" />
                    </div>
                    <div className="j-ring-inner" />
                    <div className="j-portrait-circle">
                      <img
                        src={junglePortrait}
                        alt="Amit Agarwal sculpted from tree branches, roots, and leaves"
                        className="j-tree-portrait-img"
                      />
                    </div>
                  </div>
                </motion.div>
              </div>

              <div className="j-stats-strip">
                {heroStats.map((s) => (
                  <div key={s.label}>
                    <div className="j-stat-val">{s.value}</div>
                    <div className="j-stat-label">{s.label}</div>
                    <div className="j-stat-sub">{s.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Scroll-Pinned Expedition Compass */}
          <section id="j-journey" ref={trackRef} className="j-orbit-track">
            <div className="j-orbit-sticky">
              <div className="j-container j-recede">
                <div className="j-orbit-top">
                  <div>
                    <div className="j-kicker">Professional Journey</div>
                    <h2>Experience &amp; Education</h2>
                  </div>
                  <div className="j-orbit-pill">
                    0{activeMilestone + 1} / 0{TOTAL_M} · <span ref={degreeRef}>000°</span>
                  </div>
                </div>

                <div className="j-orbit-stage">
                  <div className="j-compass-viewport">
                    <div className="j-compass-ring j-compass-ring-outer" />
                    <div className="j-compass-ring" />
                    <div className="j-compass-core">
                      WILD
                      <br />
                      TRAIL
                    </div>

                    {orbitalMilestones.map((item, idx) => (
                      <button
                        key={item.id}
                        ref={(n) => {
                          nodeRefs.current[idx] = n;
                        }}
                        type="button"
                        className={`j-node ${idx === activeMilestone ? 'active' : ''}`}
                        onClick={() => selectMilestone(idx)}
                      >
                        <div className="j-node-disc">
                          <AnimalIcon id={item.id} size={32} />
                        </div>
                        <span className="j-node-label">{item.planetName}</span>
                      </button>
                    ))}
                  </div>

                  <div className="j-detail-card">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={active.id}
                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.97 }}
                        transition={{ duration: 0.24 }}
                      >
                        <div className="j-detail-sector">
                          {active.sector} · {active.badge}
                        </div>
                        <h3 className="j-detail-title">{active.title}</h3>
                        <div className="j-detail-org">{active.organization}</div>

                        <div className="j-meta-row">
                          <span className="j-chip">{active.period}</span>
                          <span className="j-chip">{active.location}</span>
                          {active.metrics.map((m) => (
                            <span key={m} className="j-chip">
                              {m}
                            </span>
                          ))}
                        </div>

                        <ul className="j-bullets">
                          {active.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </motion.div>
                    </AnimatePresence>

                    <div className="j-controls">
                      <span className="j-chip" style={{ border: 'none', padding: 0 }}>
                        0{activeMilestone + 1} / 0{TOTAL_M}
                      </span>
                      <div style={{ display: 'flex', gap: '0.45rem' }}>
                        <button
                          type="button"
                          className="j-arrow"
                          onClick={() => selectMilestone(activeMilestone - 1)}
                          aria-label="Previous milestone"
                        >
                          <ChevronLeft size={16} />
                        </button>
                        <button
                          type="button"
                          className="j-arrow"
                          onClick={() => selectMilestone(activeMilestone + 1)}
                          aria-label="Next milestone"
                        >
                          <ChevronRight size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="j-progress-line">
                  <div ref={progressFillRef} className="j-progress-fill" />
                </div>
              </div>
            </div>
          </section>

          {/* Touch-Swipe Projects */}
          <section id="j-projects" className="j-projects">
            <div className="j-container j-recede">
              <div className="j-header">
                <div className="j-kicker">Selected Work</div>
                <h2 className="j-title">Featured Projects</h2>
                <p className="j-subtitle">Swipe or select a card to focus.</p>
              </div>

              <div
                className="j-carousel-shell"
                onTouchStart={(e) => {
                  touchStartX.current = e.touches[0].clientX;
                }}
                onTouchEnd={(e) => {
                  if (touchStartX.current === null) return;
                  const dx = e.changedTouches[0].clientX - touchStartX.current;
                  touchStartX.current = null;
                  if (Math.abs(dx) > 42) {
                    setActiveProj((p) => (p + (dx < 0 ? 1 : -1) + TOTAL_P) % TOTAL_P);
                  }
                }}
              >
                {projects.map((p, idx) => {
                  let offset = idx - activeProj;
                  if (offset > TOTAL_P / 2) offset -= TOTAL_P;
                  if (offset < -TOTAL_P / 2) offset += TOTAL_P;
                  const angle = offset * ((Math.PI * 2) / TOTAL_P);
                  const x = Math.sin(angle) * spread;
                  const zDepth = (Math.cos(angle) + 1) / 2;
                  const y = (1 - zDepth) * 34;
                  const scale = 0.72 + zDepth * 0.3;
                  const opacity = idx === activeProj ? 1 : 0.22 + zDepth * 0.3;

                  return (
                    <article
                      key={p.id}
                      className={`j-project-card ${idx === activeProj ? 'active' : ''}`}
                      style={{
                        zIndex: Math.round(zDepth * 30),
                        opacity,
                        transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`,
                      }}
                      onClick={() => setActiveProj(idx)}
                    >
                      <div className="j-proj-code">
                        PROJECT {p.code} · {p.year} · {p.category}
                      </div>
                      <h3 className="j-proj-title">{p.title}</h3>
                      <div className="j-proj-ctx">{p.context}</div>

                      <div className="j-meta-row">
                        {p.stack.map((t) => (
                          <span key={t} className="j-chip">
                            {t}
                          </span>
                        ))}
                      </div>

                      <ul className="j-bullets">
                        {p.highlights.map((h) => (
                          <li key={h} style={{ fontSize: '0.82rem' }}>
                            {h}
                          </li>
                        ))}
                      </ul>
                    </article>
                  );
                })}
              </div>

              <div className="j-proj-nav">
                <button
                  type="button"
                  className="j-arrow"
                  onClick={() => setActiveProj((p) => (p - 1 + TOTAL_P) % TOTAL_P)}
                  aria-label="Previous project"
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="j-chip" style={{ border: 'none', padding: 0 }}>
                  {projects[activeProj].code} / 0{TOTAL_P}
                </span>
                <button
                  type="button"
                  className="j-arrow"
                  onClick={() => setActiveProj((p) => (p + 1) % TOTAL_P)}
                  aria-label="Next project"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </section>

          {/* Open Editorial Skills */}
          <section id="j-skills" className="j-section">
            <div className="j-container j-recede">
              <div className="j-header">
                <div className="j-kicker">Core Capabilities</div>
                <h2 className="j-title">Technical Skills</h2>
                <p className="j-subtitle">Languages, core CS, tools &amp; quality validation.</p>
              </div>

              <div className="j-skills-grid">
                {skillConstellations.map((c) => (
                  <div key={c.id}>
                    <div className="j-skill-head">
                      <h3>{c.title}</h3>
                      <span className="j-kicker" style={{ margin: 0, color: 'var(--j-dim)' }}>
                        {c.code}
                      </span>
                    </div>
                    <div className="j-skill-list">
                      {c.items.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="j-skills-grid" style={{ marginBottom: 0 }}>
                <div>
                  <div className="j-skill-head">
                    <h3>Soft Skills</h3>
                    <span className="j-kicker" style={{ margin: 0, color: 'var(--j-dim)' }}>
                      05
                    </span>
                  </div>
                  <div className="j-skill-list">
                    {softSkills.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="j-skill-head">
                    <h3>Languages</h3>
                    <span className="j-kicker" style={{ margin: 0, color: 'var(--j-dim)' }}>
                      06
                    </span>
                  </div>
                  <div className="j-skill-list" style={{ gap: '1.6rem' }}>
                    {spokenLanguages.map((l) => (
                      <div key={l.name}>
                        <div style={{ color: 'var(--j-text)', fontWeight: 500 }}>{l.name}</div>
                        <div style={{ fontFamily: 'var(--j-mono)', fontSize: '0.64rem', color: 'var(--j-dim)' }}>
                          {l.level}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Metrics */}
          <section id="j-metrics" className="j-section">
            <div className="j-container j-recede">
              <div className="j-header">
                <div className="j-kicker">Performance Highlights</div>
                <h2 className="j-title">Competitive Programming &amp; Impact</h2>
                <p className="j-subtitle">Problem solving &amp; verified project outcomes.</p>
              </div>

              <div className="j-metrics-top">
                {competitiveStats.map((st) => (
                  <div key={st.id} className="j-metric-big">
                    <div className="j-metric-num">{st.headline}</div>
                    <div>
                      <div style={{ fontFamily: 'var(--j-serif)', fontSize: '1.3rem', fontWeight: 600 }}>
                        {st.platform}
                      </div>
                      <div className="j-kicker" style={{ margin: '0.15rem 0 0.25rem' }}>
                        {st.subtitle}
                      </div>
                      <div style={{ color: 'var(--j-muted)', fontSize: '0.86rem' }}>{st.detail}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="j-metrics-row">
                {impactMetrics.map((m) => (
                  <div key={m.label}>
                    <div className="j-stat-val">
                      {m.prefix || ''}
                      {m.value.toFixed(m.decimals)}
                      {m.suffix}
                    </div>
                    <div className="j-stat-label">{m.label}</div>
                    <div className="j-stat-sub">{m.note}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        {/* Contact */}
        <footer id="j-contact" className="j-footer">
          <div className="j-hill-horizon" aria-hidden="true" />
          <div className="j-container j-recede">
            <div className="j-contact-card">
              <div className="j-kicker">Contact</div>
              <h2 className="j-title">Get in Touch</h2>
              <p className="j-subtitle">Open to QA, testing &amp; software engineering roles.</p>

              <div className="j-contact-grid">
                <button type="button" className="j-contact-tile" onClick={handleCopyEmail}>
                  {copied ? <Check size={17} color="#c8a96b" /> : <Mail size={17} color="#c8a96b" />}
                  <span className="j-kicker" style={{ margin: 0 }}>
                    {copied ? 'Copied' : 'Email'} <Copy size={10} style={{ marginLeft: 3 }} />
                  </span>
                  <span style={{ fontSize: '0.84rem', wordBreak: 'break-word' }}>{profile.email}</span>
                </button>
                <a href={profile.phoneHref} className="j-contact-tile">
                  <Phone size={17} color="#c8a96b" />
                  <span className="j-kicker" style={{ margin: 0 }}>
                    Phone
                  </span>
                  <span style={{ fontSize: '0.84rem' }}>{profile.phone}</span>
                </a>
                <div className="j-contact-tile" style={{ cursor: 'default' }}>
                  <MapPin size={17} color="#c8a96b" />
                  <span className="j-kicker" style={{ margin: 0 }}>
                    Location
                  </span>
                  <span style={{ fontSize: '0.84rem' }}>{profile.location}</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="j-text-link">
                  <LinkedinIcon size={15} />
                  LinkedIn
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="j-text-link">
                  <GithubIcon size={15} />
                  GitHub
                </a>
              </div>
            </div>

            <div className="j-footer-note">
              © {new Date().getFullYear()} {profile.name} · All rights reserved
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
