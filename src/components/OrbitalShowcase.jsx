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
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const rafRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const applyPositions = (progress, isCompact) => {
      const continuousIndex = progress * (TOTAL - 1);
      const radiusX = isCompact ? Math.min(134, window.innerWidth * 0.35) : 210;
      const radiusY = isCompact ? 56 : 118;
      const stepAngle = (Math.PI * 2) / TOTAL;

      for (let idx = 0; idx < TOTAL; idx++) {
        const el = planetRefs.current[idx];
        if (!el) continue;
        const theta = Math.PI / 2 + (idx - continuousIndex) * stepAngle;
        const x = Math.cos(theta) * radiusX;
        const y = Math.sin(theta) * radiusY - Math.cos(theta) * (isCompact ? 6 : 12);
        const depth = (Math.sin(theta) + 1) / 2;
        const isActive = idx === activeIdxRef.current;
        const baseScale = isCompact ? 0.5 + depth * 0.44 : 0.52 + depth * 0.56;
        const scale = baseScale + (isActive ? 0.08 : 0);
        const opacity = isActive ? 1 : 0.16 + depth * 0.4;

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

    const tick = () => {
      const isCompact = window.innerWidth <= 980;
      const diff = targetProgressRef.current - currentProgressRef.current;
      // Smooth exponential damping for silky mobile & desktop flick scrolling
      if (Math.abs(diff) > 0.0005) {
        currentProgressRef.current += diff * (isCompact ? 0.16 : 0.22);
        applyPositions(currentProgressRef.current, isCompact);
        rafRef.current = requestAnimationFrame(tick);
      } else {
        currentProgressRef.current = targetProgressRef.current;
        applyPositions(currentProgressRef.current, isCompact);
        rafRef.current = null;
      }
    };

    const startLoop = () => {
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      const track = trackRef.current;
      if (!track) return;
      const vh = document.documentElement.clientHeight || window.innerHeight;
      const trackTop = track.offsetTop;
      const scrollable = Math.max(1, track.offsetHeight - vh);
      const progress = Math.min(1, Math.max(0, (window.scrollY - trackTop) / scrollable));

      targetProgressRef.current = progress;
      const nextIdx = Math.min(TOTAL - 1, Math.max(0, Math.round(progress * (TOTAL - 1))));
      if (nextIdx !== activeIdxRef.current) {
        activeIdxRef.current = nextIdx;
        setActiveIndex(nextIdx);
      }

      startLoop();
    };

    // Initial snap without lag
    const track = trackRef.current;
    if (track) {
      const vh = document.documentElement.clientHeight || window.innerHeight;
      const scrollable = Math.max(1, track.offsetHeight - vh);
      const initial = Math.min(1, Math.max(0, (window.scrollY - track.offsetTop) / scrollable));
      targetProgressRef.current = initial;
      currentProgressRef.current = initial;
      applyPositions(initial, window.innerWidth <= 980);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const selectMilestone = (idx) => {
    const wrapped = ((idx % TOTAL) + TOTAL) % TOTAL;
    activeIdxRef.current = wrapped;
    setActiveIndex(wrapped);

    const track = trackRef.current;
    if (!track) return;
    const vh = document.documentElement.clientHeight || window.innerHeight;
    const scrollable = Math.max(1, track.offsetHeight - vh);
    const targetY = track.offsetTop + (wrapped / Math.max(1, TOTAL - 1)) * scrollable;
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
                    className={`planet-node ${isActive ? 'active' : ''}`}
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
                        <div className="planet-shadow" />
                      </div>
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
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.97 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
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
                      <span key={metric} className="meta-chip">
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
