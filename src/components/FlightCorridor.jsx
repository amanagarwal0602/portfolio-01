import { useEffect, useRef } from 'react';
import SpaceShuttle from './SpaceShuttle';

const VB_W = 1000;
const VB_H = 380;

function cubicPoint(t, p0, p1, p2, p3) {
  const mt = 1 - t;
  const mt2 = mt * mt;
  const t2 = t * t;
  return {
    x: mt2 * mt * p0.x + 3 * mt2 * t * p1.x + 3 * mt * t2 * p2.x + t2 * t * p3.x,
    y: mt2 * mt * p0.y + 3 * mt2 * t * p1.y + 3 * mt * t2 * p2.y + t2 * t * p3.y,
  };
}

function cubicDeriv(t, p0, p1, p2, p3) {
  const mt = 1 - t;
  return {
    x: 3 * mt * mt * (p1.x - p0.x) + 6 * mt * t * (p2.x - p1.x) + 3 * t * t * (p3.x - p2.x),
    y: 3 * mt * mt * (p1.y - p0.y) + 6 * mt * t * (p2.y - p1.y) + 3 * t * t * (p3.y - p2.y),
  };
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function easeInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function easeOutBack(t) {
  const c1 = 1.5;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
}

const CURVE_FWD = {
  p0: { x: 135, y: 270 },
  p1: { x: 300, y: 40 },
  p2: { x: 640, y: 50 },
  p3: { x: 815, y: 190 },
};

const CURVE_REV = {
  p0: { x: 865, y: 270 },
  p1: { x: 700, y: 40 },
  p2: { x: 360, y: 50 },
  p3: { x: 185, y: 190 },
};

export default function FlightCorridor({
  id,
  fromPlanet,
  toPlanet,
  reverse = false,
  welcomeTitle,
  welcomeText,
  launchLabel,
}) {
  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const pathRef = useRef(null);
  const rocketRef = useRef(null);
  const originRef = useRef(null);
  const destRef = useRef(null);
  const ringRef = useRef(null);
  const cardRef = useRef(null);
  const statusRef = useRef(null);

  const { p0, p1, p2, p3 } = reverse ? CURVE_REV : CURVE_FWD;

  const dAttr = `M ${p0.x} ${p0.y} C ${p1.x} ${p1.y}, ${p2.x} ${p2.y}, ${p3.x} ${p3.y}`;

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const pathEl = pathRef.current;
    const rocketEl = rocketRef.current;
    const originEl = originRef.current;
    const destEl = destRef.current;
    const ringEl = ringRef.current;
    const cardEl = cardRef.current;
    const statusEl = statusRef.current;
    if (!section || !stage || !pathEl || !rocketEl || !destEl || !cardEl) return;

    const totalLen = pathEl.getTotalLength();
    pathEl.style.strokeDasharray = `${totalLen}`;

    let ticking = false;

    const update = () => {
      ticking = false;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // Progress 0 -> 1 as corridor scrolls nicely through viewport
      const start = vh * 0.92;
      const end = vh * 0.22;
      const raw = (start - rect.top) / (start - end + rect.height * 0.16);
      const progress = clamp01(raw);

      // Flight curve progress (0 -> 0.86 maps to full trajectory)
      const flightRaw = clamp01(progress / 0.82);
      const t = easeInOut(flightRaw);

      const pos = cubicPoint(t, p0, p1, p2, p3);
      const deriv = cubicDeriv(t, p0, p1, p2, p3);

      // Adjust angle by actual rendered box aspect ratio
      const sRect = stage.getBoundingClientRect();
      const sx = sRect.width / VB_W;
      const sy = sRect.height / VB_H;
      const angle = Math.atan2(deriv.y * sy, deriv.x * sx) * (180 / Math.PI);

      // Rocket slightly larger mid-flight, settles on arrival
      const rScale = 0.78 + Math.sin(flightRaw * Math.PI) * 0.34;
      const rOpacity = progress < 0.02 ? 0.35 : progress > 0.96 ? 0.92 : 1;

      rocketEl.style.left = `${(pos.x / VB_W) * 100}%`;
      rocketEl.style.top = `${(pos.y / VB_H) * 100}%`;
      rocketEl.style.opacity = rOpacity.toFixed(3);
      rocketEl.style.transform = `translate3d(-50%, -50%, 0) rotate(${angle.toFixed(1)}deg) scale(${rScale.toFixed(3)})`;

      // Glowing trajectory trail draws behind rocket
      pathEl.style.strokeDashoffset = (totalLen * (1 - t)).toFixed(1);

      // Origin planet gently recedes as rocket departs
      if (originEl) {
        const oScale = 1 - flightRaw * 0.22;
        const oOpacity = 1 - flightRaw * 0.48;
        originEl.style.transform = `translate3d(-50%, -50%, 0) scale(${oScale.toFixed(3)})`;
        originEl.style.opacity = oOpacity.toFixed(3);
      }

      // Destination planet EXPANDS dramatically as rocket approaches & lands
      const expandRaw = clamp01((progress - 0.34) / 0.54);
      const destScale = 0.34 + easeOutBack(expandRaw) * 0.68;
      destEl.style.transform = `translate3d(-50%, -50%, 0) scale(${destScale.toFixed(3)})`;
      destEl.style.opacity = (0.38 + expandRaw * 0.62).toFixed(3);

      // Atmosphere pulse ring radiates upon landing
      if (ringEl) {
        const ringRaw = clamp01((progress - 0.56) / 0.38);
        const ringScale = 0.8 + ringRaw * 0.65;
        const ringOpacity = Math.sin(ringRaw * Math.PI) * 0.72;
        ringEl.style.transform = `translate3d(-50%, -50%, 0) scale(${ringScale.toFixed(3)})`;
        ringEl.style.opacity = ringOpacity.toFixed(3);
      }

      // Welcome Invitation card fades & slides smoothly in on landing
      const cardRaw = clamp01((progress - 0.58) / 0.32);
      const cardEase = easeInOut(cardRaw);
      cardEl.style.opacity = cardEase.toFixed(3);
      cardEl.style.transform = `translate3d(0, ${((1 - cardEase) * 26).toFixed(1)}px, 0) scale(${(0.95 + cardEase * 0.05).toFixed(3)})`;

      // Live flight status text
      if (statusEl) {
        if (progress < 0.2) {
          statusEl.textContent = `LAUNCHING FROM ${launchLabel || fromPlanet.label.toUpperCase()}`;
        } else if (progress < 0.76) {
          statusEl.textContent = `IN TRANSIT → ${toPlanet.label.toUpperCase()} PLANET`;
        } else {
          statusEl.textContent = `LANDED ON ${toPlanet.label.toUpperCase()} PLANET`;
        }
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
  }, [p0, p1, p2, p3, fromPlanet.label, toPlanet.label, launchLabel]);

  return (
    <div
      id={id}
      ref={sectionRef}
      className={`vg-corridor ${reverse ? 'reverse' : ''}`}
      style={{
        '--from-accent': fromPlanet.accent,
        '--to-accent': toPlanet.accent,
      }}
    >
      <div className="vg-corridor-inner">
        <div className="vg-flight-badge">
          <span className="vg-flight-dot" />
          <span ref={statusRef}>LAUNCHING FROM {launchLabel || fromPlanet.label.toUpperCase()}</span>
        </div>

        <div className="vg-flight-stage" ref={stageRef}>
          {/* Curved trajectory SVG */}
          <svg
            viewBox={`0 0 ${VB_W} ${VB_H}`}
            preserveAspectRatio="none"
            className="vg-flight-svg"
            aria-hidden="true"
          >
            {/* Subtle dashed guide arc */}
            <path
              d={dAttr}
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="2"
              strokeDasharray="6 10"
            />
            {/* Glowing animated active trail */}
            <path
              ref={pathRef}
              d={dAttr}
              fill="none"
              stroke={toPlanet.accent}
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.88"
            />
          </svg>

          {/* Origin launch planet */}
          <div
            ref={originRef}
            className="vg-origin-planet"
            style={{
              left: `${(p0.x / VB_W) * 100}%`,
              top: `${(p0.y / VB_H) * 100}%`,
            }}
            aria-hidden="true"
          >
            <div className="vg-mini-orb" style={{ background: fromPlanet.orb }} />
            <span className="vg-planet-caption">{launchLabel || fromPlanet.label}</span>
          </div>

          {/* Landing pulse ring */}
          <div
            ref={ringRef}
            className="vg-landing-pulse"
            style={{
              left: `${(p3.x / VB_W) * 100}%`,
              top: `${(p3.y / VB_H) * 100}%`,
            }}
            aria-hidden="true"
          />

          {/* Destination expanding planet */}
          <div
            ref={destRef}
            className="vg-dest-planet"
            style={{
              left: `${(p3.x / VB_W) * 100}%`,
              top: `${(p3.y / VB_H) * 100}%`,
            }}
            aria-hidden="true"
          >
            {toPlanet.hasRing && <div className="vg-dest-ring" />}
            <div className="vg-dest-orb" style={{ background: toPlanet.orb }}>
              <div className="vg-orb-shade" />
            </div>
            <span className="vg-planet-caption dest">{toPlanet.label}</span>
          </div>

          {/* Moving Space Rocket locked to exact curve & tangent angle */}
          <div ref={rocketRef} className="vg-rocket-mover" aria-hidden="true">
            <SpaceShuttle accentColor={toPlanet.accent} />
          </div>
        </div>

        {/* Expanding Welcome Invitation Card */}
        <div ref={cardRef} className="vg-welcome-card">
          <div className="vg-welcome-kicker">
            {toPlanet.number} · {toPlanet.label} Planet
          </div>
          <h2 className="vg-welcome-title">{welcomeTitle}</h2>
          <p className="vg-welcome-text">{welcomeText}</p>
        </div>
      </div>
    </div>
  );
}
