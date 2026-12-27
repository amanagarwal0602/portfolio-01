import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, ChevronLeft, ChevronRight, MapPin, Orbit } from 'lucide-react';
import { orbitalMilestones } from '../data/portfolioData';

const TOTAL = orbitalMilestones.length;

export default function OrbitalShowcase() {
  const trackRef = useRef(null);
  const planetRefs = useRef([]);
  const progressFillRef = useRef(null);
  const degreeRef = useRef(null);
  const activeIdxRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const applyOrbitPositions = (continuousIndex, isCompact) => {
    const radiusX = isCompact ? Math.min(130, window.innerWidth * 0.34) : 210;
    const radiusY = isCompact ? 54 : 118;
    const stepAngle = (Math.PI * 2) / TOTAL;

    for (let idx = 0; idx < TOTAL; idx++) {
      const el = planetRefs.current[idx];
      if (!el) continue;
      const theta = Math.PI / 2 + (idx - continuousIndex) * stepAngle;
      const x = Math.cos(theta) * radiusX;
      const y = Math.sin(theta) * radiusY - Math.cos(theta) * (isCompact ? 6 : 12);
      const depth = (Math.sin(theta) + 1) / 2;
      const isActive = idx === activeIdxRef.current;
      const baseScale = isCompact ? 0.5 + depth * 0.42 : 0.52 + depth * 0.56;
      const scale = baseScale + (isActive ? 0.08 : 0);
      const opacity = isActive ? 1 : 0.16 + depth * 0.4;

      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      el.style.zIndex = String(Math.round(10 + depth * 30 + (isActive ? 12 : 0)));
      el.style.opacity = opacity.toFixed(2);
      el.style.filter = isActive ? 'none' : 'brightness(0.68) saturate(0.7)';
    }

    const ratio = continuousIndex / Math.max(1, TOTAL - 1);
    if (progressFillRef.current) {
      progressFillRef.current.style.transform = `scaleX(${Math.max(0.06, ratio).toFixed(3)})`;
    }
    if (degreeRef.current) {
      degreeRef.current.textContent = `${String(Math.round(ratio * 360)).padStart(3, '0')}°`;
    }
  };

  useEffect(() => {
    let ticking = false;

    const updateFromScroll = () => {
      ticking = false;
      const isCompact = window.innerWidth <= 980;
      const track = trackRef.current;
      if (!track) return;

      const trackTop = track.offsetTop;
      const scrollable = Math.max(1, track.offsetHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, (window.scrollY - trackTop) / scrollable));
      const continuousIndex = progress * (TOTAL - 1);
      const nextIdx = Math.min(TOTAL - 1, Math.max(0, Math.round(continuousIndex)));

      if (nextIdx !== activeIdxRef.current) {
        activeIdxRef.current = nextIdx;
        setActiveIndex(nextIdx);
      }

      applyOrbitPositions(continuousIndex, isCompact);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateFromScroll);
      }
    };

    updateFromScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const selectMilestone = (idx) => {
    const wrapped = ((idx % TOTAL) + TOTAL) % TOTAL;
    activeIdxRef.current = wrapped;
    setActiveIndex(wrapped);

    if (!trackRef.current) {
      applyOrbitPositions(wrapped, window.innerWidth <= 980);
      return;
    }

    const trackTop = trackRef.current.offsetTop;
    const scrollable = Math.max(1, trackRef.current.offsetHeight - window.innerHeight);
    const targetY = trackTop + (wrapped / Math.max(1, TOTAL - 1)) * scrollable;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const active = orbitalMilestones[activeIndex];

  return (
    <section id="orbit" ref={trackRef} className="orbital-track">
      <div className="orbital-sticky">
        <div className="container recede-layer" data-recede>
          <div className="orbital-topbar">
            <div className="orbital-title-wrap">
              <div className="section-kicker">
                <span className="section-kicker-dot" />
                Professional Journey
              </div>
              <h2>Experience &amp; Education</h2>
            </div>

            <div className="orbital-telemetry">
              <Orbit size={15} />
              <span>
                0{activeIndex + 1} / 0{TOTAL}
              </span>
              <span>•</span>
              <span ref={degreeRef}>000°</span>
            </div>
          </div>

          <div className="orbital-stage">
            <div className="orrery-viewport" aria-label="Interactive orbital timeline">
              <div className="orrery-ellipse orrery-ellipse-outer" />
              <div className="orrery-ellipse" />

              <div className="orrery-center-star">
                <span>
                  CAREER
                  <br />
                  ORBIT
                </span>
              </div>

              {orbitalMilestones.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    ref={(node) => {
                      planetRefs.current[idx] = node;
                    }}
                    type="button"
                    className="planet-node"
                    onClick={() => selectMilestone(idx)}
                    style={{
                      '--planet-size': '70px',
                      '--ring-color': item.theme.ringColor,
                    }}
                    aria-label={`View ${item.title} at ${item.organization}`}
                  >
                    <div className="planet-sphere-wrap">
                      {item.theme.ring && <div className="planet-ring" />}
                      <div
                        className="planet-sphere"
                        style={{
                          background: item.theme.core,
                          borderColor: isActive ? '#d4af7f' : 'rgba(255,255,255,0.14)',
                        }}
                      >
                        <div className="planet-bands" />
                        <div className="planet-shadow" />
                      </div>
                      {item.theme.hasMoon && <div className="planet-mini-moon" />}
                    </div>

                    <span
                      className="planet-node-label"
                      style={{
                        borderColor: isActive ? '#d4af7f' : 'rgba(255,255,255,0.08)',
                        color: isActive ? '#f4f5f7' : '#8b92a1',
                      }}
                    >
                      {item.planetName}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="glass-panel orbital-detail-card">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 16, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -14, scale: 0.95 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  style={{ '--bullet-color': active.theme.accent }}
                >
                  <div className="detail-sector" style={{ color: active.theme.accent }}>
                    {active.sector} • {active.badge}
                  </div>
                  <h3 className="detail-heading">{active.title}</h3>
                  <div className="detail-org">{active.organization}</div>

                  <div className="detail-meta-row">
                    <span className="meta-chip">
                      <Calendar size={12} />
                      {active.period}
                    </span>
                    <span className="meta-chip">
                      <MapPin size={12} />
                      {active.location}
                    </span>
                    {active.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="meta-chip"
                        style={{
                          color: active.theme.accent,
                          borderColor: `${active.theme.accent}45`,
                          background: `${active.theme.accent}12`,
                        }}
                      >
                        {metric}
                      </span>
                    ))}
                  </div>

                  <ul className="detail-highlights">
                    {active.highlights.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </motion.div>
              </AnimatePresence>

              <div className="orbital-controls">
                <span className="orbital-hint">
                  0{activeIndex + 1} / 0{TOTAL}
                </span>

                <div style={{ display: 'flex', gap: '0.45rem' }}>
                  <button
                    type="button"
                    className="orbital-arrow-btn"
                    onClick={() => selectMilestone(activeIndex - 1)}
                    aria-label="Previous milestone"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className="orbital-arrow-btn"
                    onClick={() => selectMilestone(activeIndex + 1)}
                    aria-label="Next milestone"
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="orbital-progress-bar" aria-hidden="true">
            <div ref={progressFillRef} className="orbital-progress-fill" />
          </div>
        </div>
      </div>
    </section>
  );
}
