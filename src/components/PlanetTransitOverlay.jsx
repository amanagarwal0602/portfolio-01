import { Volume2 } from 'lucide-react';
import { GiantPlanet } from './PlanetArt';
import RearRocket from './RearRocket';
import SpaceEncounter from './SpaceEncounters';

// 24 radial angles shooting straight out from the center vanishing point (true 3D hyperspace tunnel!)
const RADIAL_RAYS = Array.from({ length: 24 }, (_, i) => ({
  angle: i * 15,
  delay: ((i * 0.07) % 0.65).toFixed(2),
  len: i % 3 === 0 ? '26vw' : i % 2 === 0 ? '18vw' : '12vw',
}));

export default function PlanetTransitOverlay({ transit, onSkip }) {
  if (!transit) return null;

  const { from, to, phase, direction, encounter, passBy = [], activePassIdx = -1 } = transit;
  const isReverse = direction < 0;
  const currentPassPlanet = activePassIdx >= 0 ? passBy[activePassIdx] : null;
  const isMultiJump = passBy.length > 0;

  const announcement = isReverse
    ? phase === 'ignition'
      ? `IGNITION · RETURNING FROM ${from.title}`
      : phase === 'warp'
        ? `DIVING BACK TO ${to.title}`
        : `ATMOSPHERE ENTRY · ${to.title}`
    : phase === 'ignition'
      ? `IGNITION · DEPARTING ${from.title}`
      : phase === 'warp'
        ? `FLYING INTO ${to.title}`
        : `ATMOSPHERE ENTRY · ${to.title}`;

  return (
    <div
      className={`tm-overlay phase-${phase} ${isReverse ? 'rev' : 'fwd'}`}
      style={{ '--tm-accent': to.accent }}
      role="dialog"
      aria-label={`${isReverse ? 'Returning' : 'Flying'} into ${to.title}`}
    >
      {/* Pure dark space void shifting into the planet's sky as you enter atmosphere */}
      <div className="tm-bg" />
      <div className="tm-bg-tint" style={{ background: to.bg }} />

      {/* Cinema letterbox bars */}
      <div className="tm-bar top" />
      <div className="tm-bar bottom" />

      {/* True 3D RADIAL hyperspace tunnel shooting outward from dead center! */}
      <div className="tm-radial-tunnel" aria-hidden="true">
        {RADIAL_RAYS.map((ray, idx) => (
          <div
            key={idx}
            className="tm-ray-spoke"
            style={{ transform: `rotate(${ray.angle}deg)` }}
          >
            <span
              className="tm-ray-streak"
              style={{ width: ray.len, animationDelay: `${ray.delay}s` }}
            />
          </div>
        ))}
      </div>

      {/* Passing intermediate planets zooming straight past camera from the center vanishing point! */}
      {isMultiJump && phase === 'warp' && currentPassPlanet && (
        <div
          key={currentPassPlanet.id}
          className={`tm-pass3d ${activePassIdx % 2 === 0 ? 'side-l' : 'side-r'}`}
          aria-hidden="true"
        >
          <GiantPlanet
            id={`tm-pass-${currentPassPlanet.id}`}
            {...currentPassPlanet.planet}
            flip={activePassIdx % 2 === 1}
          />
          <span
            className="tm-passby-label"
            style={{ color: currentPassPlanet.accent, borderColor: currentPassPlanet.accent }}
          >
            {currentPassPlanet.title}
          </span>
        </div>
      )}

      {/* Unique mid-flight 3D encounter zooming past the side of your spacecraft */}
      {!isMultiJump && encounter && (
        <div className={`tm-encounter-3d ${phase === 'warp' ? 'visible' : ''}`}>
          <SpaceEncounter type={encounter.id} accent={to.accent} />
        </div>
      )}

      {/* Tiny distant star dead-center ahead -> GROWS MASSIVELY until it engulfs the entire screen! */}
      <div className="tm-star-seed" aria-hidden="true" />
      <div className="tm-planet-dive" aria-hidden="true">
        <GiantPlanet id={`tm-${to.id}`} {...to.planet} />
      </div>

      {/* Touchdown shockwave ring */}
      <div className="tm-shockwave" aria-hidden="true" />

      {/* CHASE-CAM REAR ROCKET: starts BIG near camera, SHRINKS straight INTO the planet ahead! */}
      <div className="tm-chase-rocket-wrap" aria-hidden="true">
        <RearRocket accentColor={to.accent} />
      </div>

      {/* Cloud / atmosphere piercing entry flash right before revealing the planet! */}
      <div className="tm-atmo-flash" aria-hidden="true" />

      {/* Movie cabin announcement + live encounter/pass-by radar tag */}
      <div className="tm-hud-top">
        <div className="cw-announcement tm-pill">
          <Volume2 size={14} className="cw-ann-icon" />
          <span className="cw-ann-text">{announcement}</span>
        </div>
        {phase === 'warp' && (currentPassPlanet || encounter) && (
          <div className="tm-radar-tag">
            <span className="tm-radar-dot" />
            <span>
              {currentPassPlanet
                ? `PASSING ${currentPassPlanet.title}`
                : encounter.tag}
            </span>
          </div>
        )}
      </div>

      {/* Destination caption */}
      <div className="tm-caption">
        <div className="tm-caption-kicker">
          {phase === 'landing'
            ? 'ENTERING ATMOSPHERE'
            : `${from.short.toUpperCase()} → ${to.short.toUpperCase()}`}
        </div>
        <div className="tm-caption-title">{to.title}</div>
        <p className="tm-caption-sub">{to.invite}</p>
      </div>

      <button type="button" className="tm-skip" onClick={onSkip}>
        SKIP · SPACE
      </button>
    </div>
  );
}
