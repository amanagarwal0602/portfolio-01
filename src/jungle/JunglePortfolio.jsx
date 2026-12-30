import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Check, Copy, ExternalLink, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons';
import JungleCanvas from './JungleCanvas';
import { AnimalIcon } from './JungleIcons';
import junglePortrait from '../assets/amit-jungle-portrait.jpg';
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
import './jungle.css';

const ROMAN = ['I', 'II', 'III', 'IV', 'V'];
const J_STATUS_CLASS = {
  Completed: 'completed',
  'In Progress': 'in-progress',
  Prototype: 'prototype',
};
const navItems = [
  { id: 'j-home', label: 'Home' },
  { id: 'j-journey', label: 'Journey' },
  { id: 'j-projects', label: 'Projects' },
  { id: 'j-skills', label: 'Skills' },
  { id: 'j-metrics', label: 'Metrics' },
  { id: 'j-contact', label: 'Contact' },
];

function SpecimenLeafMark() {
  return (
    <svg className="j-specimen-leaf-bg" viewBox="0 0 120 120" fill="none" aria-hidden="true">
      <path
        d="M18 104 C22 64, 52 28, 102 16 C92 64, 62 96, 18 104 Z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="currentColor"
        fillOpacity="0.22"
      />
      <path d="M18 104 L102 16" stroke="currentColor" strokeWidth="1.2" />
      <path d="M40 82 L44 54 M58 64 L62 40 M76 46 L78 28" stroke="currentColor" strokeWidth="1" />
      <path d="M40 82 L68 76 M58 64 L84 58 M76 46 L94 40" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export default function JunglePortfolio({ onNavigate }) {
  const [activeNav, setActiveNav] = useState('j-home');
  const activeNavRef = useRef('j-home');
  const gaugeRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [showAllCerts, setShowAllCerts] = useState(false);
  const visibleCertificates = showAllCerts
    ? certificates
    : certificates.filter((c) => c.featured);
  const hiddenCertCount = certificates.length - certificates.filter((c) => c.featured).length;

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('.j-recede'));
    let ticking = false;

    const updateNavAndDepth = () => {
      ticking = false;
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
          fade = 1 - exited * 0.55;
          scale = 1 - exited * 0.025;
          shiftY = -exited * 14;
        } else if (rect.top > vh * 0.78) {
          const ahead = Math.min(1, Math.max(0, (rect.top - vh * 0.78) / (vh * 0.45)));
          fade = 1 - ahead * 0.4;
          scale = 1 - ahead * 0.02;
          shiftY = ahead * 14;
        }
        el.style.opacity = fade.toFixed(3);
        el.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateNavAndDepth);
      }
    };

    updateNavAndDepth();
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

  return (
    <div className="jungle-root">
      <JungleCanvas />

      <div className="jungle-shell">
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
                    <a
                      href={profile.resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="j-text-link"
                    >
                      <FileText size={15} />
                      Resume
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
                        alt="Amit Agarwal sculpted strictly from tree branches and twigs"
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

          {/* Experience & Education: Wild Trail Botanical Field Log */}
          <section id="j-journey" className="j-trail-section">
            <div className="j-container j-recede">
              <div className="j-header">
                <div className="j-kicker">Field Expedition Log</div>
                <h2 className="j-title">Experience &amp; Education</h2>
                <p className="j-subtitle">Chronological chapters along the vine trail.</p>
              </div>

              <div className="j-vine-timeline">
                <div className="j-vine-spine" aria-hidden="true" />

                {orbitalMilestones.map((item, idx) => {
                  const side = idx % 2 === 0 ? 'left' : 'right';
                  return (
                    <motion.div
                      key={item.id}
                      className={`j-log-row ${side}`}
                      initial={{ opacity: 0, y: 26 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <article className="j-log-plate">
                        <span className="j-roman-mark" aria-hidden="true">
                          {ROMAN[idx]}
                        </span>

                        <div className="j-log-meta-bar">
                          <span>{item.sector}</span>
                          <span>·</span>
                          <span>{item.period}</span>
                          <span>·</span>
                          <span>{item.location}</span>
                        </div>

                        <h3 className="j-log-title">{item.title}</h3>
                        <div className="j-log-org">{item.organization}</div>

                        <div className="j-log-tags">
                          {item.metrics.map((m) => (
                            <span key={m} className="j-log-tag">
                              {m}
                            </span>
                          ))}
                        </div>

                        <ul className="j-bullets">
                          {item.highlights.map((h) => (
                            <li key={h}>{h}</li>
                          ))}
                        </ul>
                      </article>

                      <div className="j-log-node" title={item.planetName}>
                        <AnimalIcon id={item.id} size={30} />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Featured Projects: Botanical Specimen Herbarium Atlas */}
          <section id="j-projects" className="j-projects">
            <div className="j-container j-recede">
              <div className="j-header">
                <div className="j-kicker">Botanical Herbarium</div>
                <h2 className="j-title">Featured Projects</h2>
                <p className="j-subtitle">Archived engineering plates &amp; field builds.</p>
              </div>

              <div className="j-herbarium-grid">
                {projects.map((p, idx) => (
                  <motion.article
                    key={p.id}
                    className="j-specimen-card"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                  >
                    <SpecimenLeafMark />

                    <div className="j-specimen-top">
                      <span>SPECIMEN NO. {p.code}</span>
                      <span className="j-specimen-top-right">
                        {p.year} · {p.category}
                        {p.status && (
                          <span
                            className={`j-status-pill ${J_STATUS_CLASS[p.status] || ''}`}
                          >
                            {p.status}
                          </span>
                        )}
                      </span>
                    </div>

                    <h3 className="j-specimen-title">{p.title}</h3>
                    <div className="j-specimen-ctx">{p.context}</div>
                    <div className="j-specimen-stack">{p.stack.join(' · ')}</div>

                    <ul className="j-bullets">
                      {p.highlights.map((h) => (
                        <li key={h} style={{ fontSize: '0.86rem' }}>
                          {h}
                        </li>
                      ))}
                    </ul>

                    {(p.githubUrl || p.liveUrl) && (
                      <div className="j-specimen-actions">
                        {p.githubUrl && (
                          <a
                            href={p.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="j-specimen-link"
                            aria-label={`View ${p.title} source code on GitHub`}
                            title="View source code on GitHub"
                          >
                            <GithubIcon size={15} />
                            <span>Code</span>
                          </a>
                        )}
                        {p.liveUrl && (
                          <a
                            href={p.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="j-specimen-link secondary"
                            aria-label={`Open ${p.title} live demo`}
                            title="Open live demo"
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

              <div className="j-certs-section">
                <div className="j-certs-head">
                  <h3 className="j-certs-title">
                    <Award size={17} /> Selected Certificates
                  </h3>
                  <a
                    href={certificatesRepoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="j-text-link"
                  >
                    All on GitHub <ExternalLink size={13} />
                  </a>
                </div>
                <div className="j-certs-grid">
                  {visibleCertificates.map((cert) => (
                    <a
                      key={cert.id}
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="j-cert-card"
                    >
                      <div className="j-cert-meta">
                        <span>{cert.tag}</span>
                        <span>{cert.date}</span>
                      </div>
                      <div className="j-cert-name">{cert.title}</div>
                      <div className="j-cert-issuer">{cert.issuer}</div>
                      <div className="j-cert-open">
                        View <ExternalLink size={12} />
                      </div>
                    </a>
                  ))}
                </div>
                {hiddenCertCount > 0 && (
                  <div className="j-certs-more-wrap">
                    <button
                      type="button"
                      className="j-certs-more-btn"
                      onClick={() => setShowAllCerts((prev) => !prev)}
                    >
                      {showAllCerts ? 'Show Less' : `More (${hiddenCertCount} more)`}
                    </button>
                  </div>
                )}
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
