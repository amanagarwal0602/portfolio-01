import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { projects } from '../data/portfolioData';

const TOTAL = projects.length;

export default function ProjectsOrbit() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [spread, setSpread] = useState(320);
  const touchStartXRef = useRef(null);

  useEffect(() => {
    const updateSpread = () => {
      setSpread(window.innerWidth < 768 ? Math.min(200, window.innerWidth * 0.48) : 320);
    };
    updateSpread();
    window.addEventListener('resize', updateSpread, { passive: true });
    return () => window.removeEventListener('resize', updateSpread);
  }, []);

  const handleSelect = (idx) => {
    setActiveIndex(((idx % TOTAL) + TOTAL) % TOTAL);
  };

  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartXRef.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(dx) > 42) {
      handleSelect(dx < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  };

  return (
    <section id="projects" className="projects-section">
      <div className="container recede-layer" data-recede>
        <div className="section-header">
          <div className="section-kicker">
            <span className="section-kicker-dot" />
            Selected Work
          </div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">Select a card to rotate into focus.</p>
        </div>

        <div
          className="projects-carousel-shell"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="projects-orbit-ring" aria-hidden="true" />

          {projects.map((project, idx) => {
            let offset = idx - activeIndex;
            if (offset > TOTAL / 2) offset -= TOTAL;
            if (offset < -TOTAL / 2) offset += TOTAL;

            const angle = offset * ((Math.PI * 2) / TOTAL);
            const x = Math.sin(angle) * spread;
            const zDepth = (Math.cos(angle) + 1) / 2;
            const y = (1 - zDepth) * 38;
            const scale = 0.68 + zDepth * 0.34;
            const rotateY = -Math.sin(angle) * 16;
            const opacity = idx === activeIndex ? 1 : 0.2 + zDepth * 0.32;
            const isActive = idx === activeIndex;

            return (
              <article
                key={project.id}
                className={`project-planet-card ${isActive ? 'active' : ''}`}
                style={{
                  '--card-accent': project.theme.accent,
                  '--card-glow': project.theme.glow,
                  '--card-ring': project.theme.ringColor,
                  zIndex: Math.round(zDepth * 30),
                  opacity,
                  transform: `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotateY(${rotateY.toFixed(1)}deg)`,
                }}
                onClick={() => handleSelect(idx)}
              >
                <div className="project-card-top">
                  <div className="project-mini-planet">
                    <div className="project-planet-ring" />
                    <div
                      className="project-planet-orb"
                      style={{
                        background: project.theme.core,
                      }}
                    >
                      <div className="planet-shadow" />
                    </div>
                  </div>
                  <div>
                    <div className="project-code">
                      PROJECT {project.code} • {project.year} • {project.category}
                    </div>
                    <h3 className="project-title">{project.title}</h3>
                    <div className="project-context">{project.context}</div>
                  </div>
                </div>

                <div className="project-tags">
                  {project.stack.map((tech) => (
                    <span key={tech} className="project-tag">
                      {tech}
                    </span>
                  ))}
                </div>

                <ul className="detail-highlights" style={{ '--bullet-color': project.theme.accent }}>
                  {project.highlights.map((h) => (
                    <li key={h} style={{ fontSize: '0.82rem' }}>
                      {h}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="projects-nav-bar">
          <button
            type="button"
            className="orbital-arrow-btn"
            onClick={() => handleSelect(activeIndex - 1)}
            aria-label="Previous project"
          >
            <ChevronLeft size={16} />
          </button>

          <span className="orbital-hint">
            {projects[activeIndex].code} / 0{TOTAL}
          </span>

          <button
            type="button"
            className="orbital-arrow-btn"
            onClick={() => handleSelect(activeIndex + 1)}
            aria-label="Next project"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
