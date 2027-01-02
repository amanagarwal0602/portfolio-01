import { useEffect, useRef } from 'react';
import '../controller.css';

const GAUGE_TICKS = [-120, -90, -60, -30, 0, 30, 60, 90, 120];

function CornerScrews({ sizeClass = '' }) {
  const cls = sizeClass ? `sc-screw ${sizeClass}` : 'sc-screw';
  return (
    <>
      <span className={`${cls} tl`} aria-hidden="true" />
      <span className={`${cls} tr`} aria-hidden="true" />
      <span className={`${cls} bl`} aria-hidden="true" />
      <span className={`${cls} br`} aria-hidden="true" />
    </>
  );
}

function getShortCode(short) {
  if (short === 'Experience') return 'Exp';
  if (short === 'Achievements') return 'Achieve';
  return short;
}

export default function SpaceshipController({
  worlds,
  activeIdx,
  flightMeta,
  flightRef,
  onNavigate,
}) {
  const gaugeNeedleRefs = useRef([]);
  const metaSnapRef = useRef({ activeIdx, flightMeta });

  useEffect(() => {
    metaSnapRef.current = { activeIdx, flightMeta };
  }, [activeIdx, flightMeta]);

  const isFlying = Boolean(flightMeta);
  const displayedIdx = flightMeta ? flightMeta.fromIdx : activeIdx;
  const fromIdx = flightMeta ? flightMeta.fromIdx : activeIdx;
  const toIdx = flightMeta ? flightMeta.toIdx : activeIdx;
  const passingIdx = flightMeta?.passingIdx ?? null;
  const crossedSet = new Set(flightMeta?.crossedIndices || []);
  const passSet = new Set(flightMeta?.passIndices || []);

  // Direct rAF DOM updates for buttery 60fps needle sweeps (0 React re-renders per frame)
  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;

    const updateNeedles = () => {
      const fs = flightRef?.current;
      const { activeIdx: currActive, flightMeta: fm } = metaSnapRef.current;
      const flying = Boolean(fs?.active && fm);
      const progressVal = flying ? fs.progress || 0 : 0;
      const crossed = fm?.crossedIndices || [];

      for (let i = 0; i < worlds.length; i++) {
        const el = gaugeNeedleRefs.current[i];
        if (!el) continue;

        let deg = -54;
        if (!flying) {
          deg = i === currActive ? 48 : -54;
        } else if (i === fm.toIdx) {
          deg = -48 + progressVal * 102;
        } else if (i === fm.passingIdx) {
          deg = 78;
        } else if (crossed.includes(i)) {
          deg = 26;
        } else if (i === fm.fromIdx) {
          deg = 48 - progressVal * 102;
        } else {
          deg = -58;
        }

        el.style.transform = `rotate(${deg.toFixed(1)}deg)`;
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(updateNeedles);
      }
    };

    updateNeedles();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [flightRef, worlds, activeIdx, flightMeta]);

  const getPlanetState = (idx) => {
    if (!isFlying) {
      return idx === activeIdx ? 'active' : 'idle';
    }
    if (idx === toIdx) return 'target';
    if (idx === passingIdx) return 'passing';
    if (crossedSet.has(idx)) return 'crossed';
    if (idx === fromIdx) return 'active';
    if (passSet.has(idx)) return 'route';
    return 'idle';
  };

  return (
    <nav className="sc-plate" aria-label="Spaceship planet navigation">
      <CornerScrews />
      <div className="sc-grid">
        {worlds.map((w, idx) => {
          const state = getPlanetState(idx);
          return (
            <div key={w.id} className="sc-module" style={{ '--g-c': w.accent }}>
              <div className={`sc-gauge ${state}`} aria-hidden="true">
                <svg viewBox="0 0 36 36" className="sc-gauge-svg">
                  <path
                    d="M7 24.5 A13 13 0 1 1 29 24.5"
                    stroke="rgba(15,23,42,0.7)"
                    strokeWidth="1.3"
                    fill="none"
                  />
                  {GAUGE_TICKS.map((deg) => {
                    const rad = ((deg - 90) * Math.PI) / 180;
                    const x1 = 18 + Math.cos(rad) * 10;
                    const y1 = 18 + Math.sin(rad) * 10;
                    const x2 = 18 + Math.cos(rad) * 13.5;
                    const y2 = 18 + Math.sin(rad) * 13.5;
                    return (
                      <line
                        key={deg}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y2}
                        stroke="#0f172a"
                        strokeWidth={deg === 0 ? 1.2 : 0.8}
                      />
                    );
                  })}
                </svg>
                <span
                  ref={(el) => {
                    gaugeNeedleRefs.current[idx] = el;
                  }}
                  className="sc-gauge-needle"
                />
                <span className="sc-gauge-bulb" />
              </div>

              <span className="sc-trace-v" aria-hidden="true" />

              <div className="sc-btn-bezel">
                <CornerScrews sizeClass="mini" />
                <button
                  type="button"
                  className={`sc-dome-btn ${state}`}
                  title={`${w.title} (Planet ${idx + 1})`}
                  aria-label={`Fly to Planet ${idx + 1}: ${w.title}`}
                  aria-current={idx === displayedIdx && !isFlying ? 'page' : undefined}
                  disabled={isFlying}
                  onClick={() => {
                    if (!isFlying && idx !== activeIdx) {
                      onNavigate(idx);
                    }
                  }}
                >
                  {idx + 1}
                </button>
              </div>

              <span className={`sc-mod-name ${state}`}>{getShortCode(w.short)}</span>
            </div>
          );
        })}
      </div>
    </nav>
  );
}
