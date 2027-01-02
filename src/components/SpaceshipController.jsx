import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Home, X } from 'lucide-react';
import '../controller.css';

const GAUGE_TICKS = [-120, -90, -60, -30, 0, 30, 60, 90, 120];
const TRIM_TICKS = [-3, -2, -1, 0, 1, 2, 3];
const RADAR_DOTS = [0, 45, 90, 135, 180, 225, 270, 315];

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
  onSkip,
}) {
  const [open, setOpen] = useState(false);

  const rootRef = useRef(null);
  const closeTimerRef = useRef(0);
  const wasFlyingRef = useRef(false);
  const dockNeedleRef = useRef(null);
  const thrustNeedleRef = useRef(null);
  const courseNeedleRef = useRef(null);
  const ledProgressRef = useRef(null);
  const gaugeNeedleRefs = useRef([]);

  const isFlying = Boolean(flightMeta);
  const displayedIdx = flightMeta ? flightMeta.fromIdx : activeIdx;
  const fromIdx = flightMeta ? flightMeta.fromIdx : activeIdx;
  const toIdx = flightMeta ? flightMeta.toIdx : activeIdx;
  const passingIdx = flightMeta?.passingIdx ?? null;
  const crossedSet = new Set(flightMeta?.crossedIndices || []);
  const passSet = new Set(flightMeta?.passIndices || []);
  const direction = flightMeta?.direction ?? 1;

  // Keep latest flight/display state readable inside rAF loop & key handler without restarting them
  const metaSnapRef = useRef({ activeIdx, flightMeta });
  useEffect(() => {
    metaSnapRef.current = { activeIdx, flightMeta };
  }, [activeIdx, flightMeta]);

  // Close expanded deck on outside click or Escape when idle
  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape' && !metaSnapRef.current.flightMeta) {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  // Clean up delayed close timer on unmount
  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  // Live 60fps analog needle & telemetry progress loop (direct DOM writes — 0 React re-renders!)
  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;

    const updateNeedles = () => {
      const fs = flightRef?.current;
      const { activeIdx: currActive, flightMeta: fm } = metaSnapRef.current;
      const flying = Boolean(fs?.active && fm);

      const speedVal = flying ? fs.speed || 0.2 : 0.08;
      const yawVal = flying ? fs.yaw || 0 : 0;
      const progressVal = flying ? fs.progress || 0 : 0;

      // Dock mini-meter & Deck top-left THRUST meter
      const thrustDeg = flying
        ? Math.max(-44, Math.min(48, -40 + speedVal * 62))
        : -34;
      if (dockNeedleRef.current) {
        dockNeedleRef.current.style.transform = `rotate(${thrustDeg.toFixed(1)}deg)`;
      }
      if (thrustNeedleRef.current) {
        thrustNeedleRef.current.style.transform = `rotate(${thrustDeg.toFixed(1)}deg)`;
      }

      // Deck top-right COURSE / YAW meter
      const courseDeg = flying
        ? Math.max(-48, Math.min(48, yawVal * 82))
        : 0;
      if (courseNeedleRef.current) {
        courseNeedleRef.current.style.transform = `rotate(${courseDeg.toFixed(1)}deg)`;
      }

      // LED progress readout inside deck
      if (ledProgressRef.current) {
        if (flying) {
          ledProgressRef.current.textContent = `WARP ${Math.round(progressVal * 100)}%`;
        } else {
          ledProgressRef.current.textContent = worlds[currActive]?.short.toUpperCase() || 'DOCKED';
        }
      }

      // Individual planet circular gauge needles (-68deg low .. +84deg peak)
      const crossed = fm?.crossedIndices || [];
      for (let i = 0; i < worlds.length; i++) {
        const el = gaugeNeedleRefs.current[i];
        if (!el) continue;

        let deg = -56;
        if (!flying) {
          deg = i === currActive ? 54 : -58;
        } else if (i === fm.toIdx) {
          deg = -50 + progressVal * 116;
        } else if (i === fm.passingIdx) {
          deg = 82;
        } else if (crossed.includes(i)) {
          deg = 34;
        } else if (i === fm.fromIdx) {
          deg = 54 - progressVal * 110;
        } else {
          deg = -62;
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
  }, [flightRef, worlds, open, activeIdx, flightMeta]);

  const handleLaunch = (idx, autoCloseDeck = false) => {
    if (isFlying || idx === activeIdx) return;
    onNavigate(idx);
    if (autoCloseDeck) {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
      // Let user feel the button depress + gauge spike, then uncover space canvas for unobstructed planet crossings
      closeTimerRef.current = window.setTimeout(() => {
        setOpen(false);
      }, 220);
    }
  };

  // Auto-close deck only when a new flight STARTS (so users can still manually re-open it mid-flight!)
  useEffect(() => {
    const nowFlying = Boolean(flightMeta);
    if (nowFlying && !wasFlyingRef.current && open) {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = window.setTimeout(() => {
        setOpen(false);
        closeTimerRef.current = 0;
      }, 240);
    }
    if (!nowFlying && closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = 0;
    }
    wasFlyingRef.current = nowFlying;
  }, [flightMeta, open]);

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

  const dockLedText = isFlying
    ? `P${fromIdx + 1}${direction > 0 ? '→' : '←'}P${toIdx + 1}`
    : `P0${activeIdx + 1}`;

  const deckLedMain = isFlying
    ? `${String(fromIdx + 1).padStart(2, '0')}${direction > 0 ? '→' : '←'}${String(toIdx + 1).padStart(2, '0')}`
    : `P0${activeIdx + 1}`;

  const renderStatusLine = () => {
    if (!isFlying) {
      return (
        <>
          DOCKED AT <strong>{worlds[activeIdx].title}</strong>
        </>
      );
    }
    if (passingIdx !== null) {
      return (
        <>
          CROSSING <strong>P{passingIdx + 1} · {worlds[passingIdx].short.toUpperCase()}</strong>
        </>
      );
    }
    if (flightMeta.isMulti) {
      const remaining = flightMeta.passIndices.filter((i) => !crossedSet.has(i));
      const list = remaining.map((i) => `P${i + 1}`).join(', ');
      return remaining.length > 0 ? (
        <>
          ROUTE {direction > 0 ? 'FWD' : 'RET'} · VIA <strong>{list}</strong> TO P{toIdx + 1}
        </>
      ) : (
        <>
          APPROACHING <strong>{worlds[toIdx].title}</strong>
        </>
      );
    }
    return (
      <>
        {direction > 0 ? 'FLYING' : 'RETURNING'} TO <strong>{worlds[toIdx].title}</strong>
      </>
    );
  };

  const isRouteLinkLit = (linkAfterIdx) => {
    if (!isFlying) return false;
    const min = Math.min(fromIdx, toIdx);
    const max = Math.max(fromIdx, toIdx);
    return linkAfterIdx >= min && linkAfterIdx < max;
  };

  return (
    <div ref={rootRef} className="sc-root">
      {/* Always-visible compact bolted Spaceship Controller Bar */}
      <div className={`sc-dock ${isFlying ? 'in-flight' : ''}`} role="region" aria-label="Spaceship navigation controller">
        <CornerScrews sizeClass="mini" />

        {/* Live miniature analog thrust dial */}
        <div className="sc-dock-meter" aria-hidden="true" title="Warp thrust meter">
          <svg viewBox="0 0 28 18" className="sc-dock-meter-ticks">
            <path d="M4 14 A11 11 0 0 1 24 14" stroke="#334155" strokeWidth="1" fill="none" />
            <line x1="7" y1="9" x2="8.5" y2="10.5" stroke="#0f172a" strokeWidth="1" />
            <line x1="14" y1="5" x2="14" y2="7.5" stroke="#dc2626" strokeWidth="1.2" />
            <line x1="21" y1="9" x2="19.5" y2="10.5" stroke="#0f172a" strokeWidth="1" />
          </svg>
          <span ref={dockNeedleRef} className="sc-dock-meter-needle" />
          <span className="sc-dock-meter-cap" />
        </div>

        {/* Mini red LED sector readout */}
        <div className="sc-dock-led" aria-live="polite">
          {dockLedText}
        </div>

        {/* Direct 1-click domed planet buttons on desktop */}
        <div className="sc-dock-buttons" role="group" aria-label="Select destination planet">
          {worlds.map((w, idx) => {
            const state = getPlanetState(idx);
            return (
              <button
                key={w.id}
                type="button"
                className={`sc-mini-btn ${state}`}
                style={{ '--btn-c': w.accent }}
                title={`P${idx + 1} · ${w.title}`}
                aria-label={`Fly to Planet ${idx + 1}: ${w.title}`}
                aria-current={idx === displayedIdx && !isFlying ? 'page' : undefined}
                disabled={isFlying}
                onClick={() => handleLaunch(idx, false)}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Expand full retro spaceship Flight Deck toggle */}
        <button
          type="button"
          className={`sc-deck-toggle ${open ? 'open' : ''}`}
          aria-expanded={open}
          aria-controls="spaceship-flight-deck"
          aria-label={open ? 'Close spaceship controller deck' : 'Open spaceship controller deck'}
          onClick={() => {
            if (closeTimerRef.current) {
              window.clearTimeout(closeTimerRef.current);
              closeTimerRef.current = 0;
            }
            setOpen((prev) => !prev);
          }}
        >
          <span className="sc-deck-toggle-dot" aria-hidden="true" />
          <span>Deck</span>
          <ChevronDown size={11} className="sc-deck-chevron" />
        </button>
      </div>

      {/* Expandable Full Retro Spaceship Controller Panel */}
      {open && (
        <div
          id="spaceship-flight-deck"
          className={`sc-deck ${isFlying ? 'in-flight' : ''}`}
          role="dialog"
          aria-label="Spaceship Navigation Deck"
        >
          <CornerScrews sizeClass="lg" />

          {/* Top Bar: White-backed analog trim meters flanking central red target dial */}
          <div className="sc-deck-top">
            <div className="sc-trim-meter">
              <div className="sc-trim-face">
                <svg viewBox="0 0 110 28" className="sc-trim-svg" aria-hidden="true">
                  <path d="M12 24 Q55 -4 98 24" stroke="#475569" strokeWidth="1" fill="none" />
                  {TRIM_TICKS.map((tk) => {
                    const x = 55 + tk * 11;
                    const h = tk === 0 ? 10 : Math.abs(tk) === 3 ? 8 : 5;
                    return (
                      <line
                        key={tk}
                        x1={x}
                        y1={24}
                        x2={x}
                        y2={24 - h}
                        stroke={tk === 0 ? '#dc2626' : '#0f172a'}
                        strokeWidth={tk === 0 ? 1.5 : 1}
                      />
                    );
                  })}
                </svg>
                <span ref={thrustNeedleRef} className="sc-trim-needle" />
                <span className="sc-trim-pivot" />
              </div>
              <span className="sc-trim-label">Thrust</span>
            </div>

            <div className="sc-hazard-dial" aria-hidden="true" title={isFlying ? 'Warp engaged' : 'Systems nominal'}>
              <div className="sc-hazard-ring" />
            </div>

            <div className="sc-trim-meter">
              <div className="sc-trim-face">
                <svg viewBox="0 0 110 28" className="sc-trim-svg" aria-hidden="true">
                  <path d="M12 24 Q55 -4 98 24" stroke="#475569" strokeWidth="1" fill="none" />
                  {TRIM_TICKS.map((tk) => {
                    const x = 55 + tk * 11;
                    const h = tk === 0 ? 10 : Math.abs(tk) === 3 ? 8 : 5;
                    return (
                      <line
                        key={tk}
                        x1={x}
                        y1={24}
                        x2={x}
                        y2={24 - h}
                        stroke={tk === 0 ? '#dc2626' : '#0f172a'}
                        strokeWidth={tk === 0 ? 1.5 : 1}
                      />
                    );
                  })}
                </svg>
                <span ref={courseNeedleRef} className="sc-trim-needle" />
                <span className="sc-trim-pivot" />
              </div>
              <span className="sc-trim-label">Course</span>
            </div>

            <button
              type="button"
              className="sc-deck-close"
              aria-label="Close flight deck"
              onClick={() => setOpen(false)}
            >
              <X size={13} />
            </button>
          </div>

          {/* Main Body: Left Telemetry Column + Right 3×2 Illuminated Gauge & Push-Button Deck */}
          <div className="sc-deck-body">
            <div className="sc-left-col">
              <div className="sc-led-box">
                <div className="sc-led-kicker">Sector</div>
                <div className="sc-led-main">{deckLedMain}</div>
                <div ref={ledProgressRef} className="sc-led-sub">
                  {worlds[activeIdx].short.toUpperCase()}
                </div>
              </div>

              <div className="sc-vent" aria-hidden="true">
                <span />
                <span />
                <span />
                <span />
              </div>

              <div className="sc-core-radar" aria-hidden="true">
                <svg viewBox="0 0 80 80" className="sc-radar-svg">
                  <circle cx="40" cy="40" r="24" stroke="rgba(255,228,230,0.45)" strokeWidth="1" fill="none" />
                  <circle cx="40" cy="40" r="12" stroke="rgba(255,247,237,0.85)" strokeWidth="1.8" fill="rgba(255,237,213,0.18)" />
                  <circle cx="40" cy="40" r="4" fill="#fff7ed" />
                  {RADAR_DOTS.map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    return (
                      <circle
                        key={deg}
                        cx={40 + Math.cos(rad) * 31}
                        cy={40 + Math.sin(rad) * 31}
                        r="2.1"
                        fill="#fef2f2"
                        opacity="0.88"
                      />
                    );
                  })}
                  <g className="sc-radar-sweep">
                    <line x1="40" y1="40" x2="40" y2="12" stroke="#fef08a" strokeWidth="1.8" strokeLinecap="round" opacity="0.85" />
                  </g>
                </svg>
                <span className="sc-radar-label">{isFlying ? 'Transit' : 'Locked'}</span>
              </div>
            </div>

            {/* Bolted Recessed Navigation Sub-Panel */}
            <div className="sc-bank">
              <CornerScrews />

              <div className="sc-bank-grid">
                {worlds.map((w, idx) => {
                  const state = getPlanetState(idx);
                  return (
                    <div key={w.id} className="sc-module" style={{ '--g-c': w.accent }}>
                      {/* Illuminated Circular Analog Dial Gauge */}
                      <div className={`sc-gauge ${state}`} aria-hidden="true">
                        <svg viewBox="0 0 56 56" className="sc-gauge-svg">
                          <path
                            d="M11 38 A20 20 0 1 1 45 38"
                            stroke="rgba(15,23,42,0.7)"
                            strokeWidth="2"
                            fill="none"
                          />
                          {GAUGE_TICKS.map((deg) => {
                            const rad = ((deg - 90) * Math.PI) / 180;
                            const x1 = 28 + Math.cos(rad) * 16;
                            const y1 = 28 + Math.sin(rad) * 16;
                            const x2 = 28 + Math.cos(rad) * 21;
                            const y2 = 28 + Math.sin(rad) * 21;
                            return (
                              <line
                                key={deg}
                                x1={x1}
                                y1={y1}
                                x2={x2}
                                y2={y2}
                                stroke="#0f172a"
                                strokeWidth={deg === 0 ? 1.8 : 1.1}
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

                      {/* Vertical etched circuit trace */}
                      <span className="sc-trace-v" aria-hidden="true" />

                      {/* 4-Screw bolted square bezel + glossy domed push-button */}
                      <div className="sc-btn-bezel">
                        <CornerScrews sizeClass="mini" />
                        <button
                          type="button"
                          className={`sc-dome-btn ${state}`}
                          title={`${w.title} (Planet ${idx + 1})`}
                          aria-label={`Navigate to Planet ${idx + 1}: ${w.title}`}
                          aria-current={idx === displayedIdx && !isFlying ? 'page' : undefined}
                          disabled={isFlying}
                          onClick={() => handleLaunch(idx, true)}
                        >
                          {idx + 1}
                        </button>
                      </div>

                      <span className={`sc-mod-name ${state}`}>
                        {getShortCode(w.short)}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Route Ribbon + Prev / Home / Next */}
          <div className="sc-footer">
            <div className="sc-route-strip" aria-hidden="true">
              {worlds.map((w, idx) => {
                const state = getPlanetState(idx);
                return (
                  <div key={w.id} style={{ display: 'contents' }}>
                    <span className={`sc-route-node ${state}`} style={{ '--n-c': w.accent }}>
                      P{idx + 1}
                    </span>
                    {idx < worlds.length - 1 && (
                      <span className={`sc-route-link ${isRouteLinkLit(idx) ? 'lit' : ''}`} />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="sc-status-line" aria-live="polite">
              {renderStatusLine()}
            </div>

            <div className="sc-controls-row">
              {isFlying ? (
                <button type="button" className="sc-nav-btn land" onClick={onSkip}>
                  Land Now (Space)
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="sc-nav-btn"
                    disabled={activeIdx === 0}
                    onClick={() => handleLaunch(Math.max(0, activeIdx - 1), true)}
                  >
                    <ChevronLeft size={12} />
                    <span>Prev</span>
                  </button>
                  <button
                    type="button"
                    className="sc-nav-btn"
                    disabled={activeIdx === 0}
                    onClick={() => handleLaunch(0, true)}
                  >
                    <Home size={11} />
                    <span>Home</span>
                  </button>
                  <button
                    type="button"
                    className="sc-nav-btn"
                    disabled={activeIdx === worlds.length - 1}
                    onClick={() => handleLaunch(Math.min(worlds.length - 1, activeIdx + 1), true)}
                  >
                    <span>Next</span>
                    <ChevronRight size={12} />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
