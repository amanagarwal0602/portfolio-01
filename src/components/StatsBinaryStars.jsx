import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { competitiveStats, impactMetrics } from '../data/portfolioData';

function AnimatedCounter({ value, decimals = 0, prefix = '', suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!inView) return;
    const duration = 850;
    const start = performance.now();

    let raf;
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(value * eased);
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function StatsBinaryStars() {
  return (
    <section id="stats" className="stats-section">
      <div className="container recede-layer" data-recede>
        <div className="section-header">
          <div className="section-kicker">
            <span className="section-kicker-dot" />
            Performance Highlights
          </div>
          <h2 className="section-title">Competitive Programming &amp; Impact</h2>
          <p className="section-subtitle">Problem solving &amp; verified project outcomes.</p>
        </div>

        <div className="binary-stars-grid">
          {competitiveStats.map((star, idx) => (
            <motion.div
              key={star.id}
              className="glass-panel binary-star-card"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
            >
              <div
                className="pulsing-star-orb"
                style={{
                  background: `radial-gradient(circle at 32% 28%, #ffffff 0%, ${star.color} 48%, #0a1430 110%)`,
                  boxShadow: `0 0 28px ${star.glow}`,
                }}
              >
                {star.headline}
              </div>

              <div className="binary-star-info">
                <h3>{star.platform}</h3>
                <div className="binary-star-sub" style={{ color: star.color }}>
                  {star.headline} • {star.subtitle}
                </div>
                <p>{star.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="metrics-ribbon">
          {impactMetrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              className="glass-panel metric-tile"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <div className="metric-value">
                <AnimatedCounter
                  value={metric.value}
                  decimals={metric.decimals}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </div>
              <div className="metric-label">{metric.label}</div>
              <div className="metric-note">{metric.note}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
