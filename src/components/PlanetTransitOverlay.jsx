import { Volume2 } from 'lucide-react';
import { GiantPlanet } from './PlanetArt';
import SpaceEncounter from './SpaceEncounters';
import SpaceShuttle from './SpaceShuttle';

const STREAKS = [
  { top: '12%', w: '240px', d: '0.0s' },
  { top: '20%', w: '180px', d: '0.12s' },
  { top: '31%', w: '320px', d: '0.06s' },
  { top: '42%', w: '210px', d: '0.2s' },
  { top: '54%', w: '290px', d: '0.03s' },
  { top: '63%', w: '170px', d: '0.16s' },
  { top: '74%', w: '260px', d: '0.08s' },
  { top: '83%', w: '220px', d: '0.22s' },
  { top: '26%', w: '140px', d: '0.26s' },
  { top: '68%', w: '340px', d: '0.11s' },
];

export default function PlanetTransitOverlay({ transit, onSkip }) {
  if (!transit) return null;

  const { from, to, phase, direction, encounter, passBy = [], activePassIdx = -1 } = transit;
  const isReverse = direction < 0;
  const currentPassPlanet = activePassIdx >= 0 ? passBy[activePassIdx] : null;
  const isMultiJump = passBy.length > 0;

  const announcement = isReverse
    ? phase === 'ignition'
      ? `REVERSING · LAUNCHING FROM ${from.title}`
      : phase === 'warp'
        ? `RETURNING TO ${to.title}`
        : `TOUCHDOWN · BACK ON ${to.title}`
    : phase === 'ignition'
      ? `IGNITION · LAUNCHING FROM ${from.title}`
      : phase === 'warp'
        ? `APPROACHING ${to.title}`
        : `TOUCHDOWN · LANDED ON ${to.title}`;

  return (
    <div
      className={`tm-overlay phase-${phase} ${isReverse ? 'rev' : 'fwd'}`}
      style={{ '--tm-accent': to.accent }}
      role="dialog"
      aria-label={`${isReverse ? 'Returning' : 'Launching'} from ${from.title} to ${to.title}`}
    >
      {/* Pure dark space void shifting gradually to destination planet hue */}
      <div className="tm-bg" />
      <div className="tm-bg-tint" style={{ background: to.bg }} />

      {/* Cinema letterbox bars */}
      <div className="tm-bar top" />
      <div className="tm-bar bottom" />

      {/* Hyperspace streaks rushing past */}
      <div className="tm-streaks" aria-hidden="true">
        {STREAKS.map((s, idx) => (
          <span
            key={idx}
            className="tm-streak"
            style={{
              top: s.top,
              width: s.w,
              animationDelay: s.d,
            }}
          />
        ))}
      </div>

      {/* Departing ORIGIN planet receding behind the rocket! */}
      <div className="tm-origin-planet" aria-hidden="true">
        <GiantPlanet id={`tm-orig-${from.id}`} {...from.planet} flip={isReverse} />
      </div>

      {/* Unique mid-flight encounter for single hops, OR live passing intermediate planets for multi-planet jumps! */}
      {isMultiJump && phase === 'warp' && currentPassPlanet && (
        <div
          key={currentPassPlanet.id}
          className={`tm-passby-slot ${isReverse ? 'rev' : 'fwd'}`}
          aria-hidden="true"
        >
          <GiantPlanet
            id={`tm-pass-${currentPassPlanet.id}`}
            {...currentPassPlanet.planet}
            flip={isReverse}
          />
          <span
            className="tm-passby-label"
            style={{ color: currentPassPlanet.accent, borderColor: currentPassPlanet.accent }}
          >
            {currentPassPlanet.title}
          </span>
        </div>
      )}

      {!isMultiJump && encounter && (
        <div className={`tm-encounter-slot ${phase === 'warp' ? 'visible' : ''}`}>
          <SpaceEncounter type={encounter.id} accent={to.accent} />
        </div>
      )}

      {/* Tiny distant star seed -> grows continuously into destination ringed planet */}
      <div className="tm-star-seed" aria-hidden="true" />
      <div className="tm-planet-approach" aria-hidden="true">
        <GiantPlanet id={`tm-${to.id}`} {...to.planet} />
      </div>

      {/* Touchdown shockwave ring */}
      <div className="tm-shockwave" aria-hidden="true" />

      {/* HUGE roaring space rocket flying from origin planet to destination */}
      <div className="tm-big-rocket-wrap" aria-hidden="true">
        <SpaceShuttle accentColor={to.accent} detailed className="tm-big-rocket" />
      </div>

      {/* Movie cabin announcement + live encounter radar readout */}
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
            ? isReverse
              ? 'BACK IN ORBIT'
              : 'NOW ENTERING'
            : `${from.short.toUpperCase()} → ${to.short.toUpperCase()}`}
        </div>
        <div className="tm-caption-title">{to.title}</div>
        <p className="tm-caption-sub">{to.invite}</p>
      </div>

      {/* Skip button (click or press Spacebar / Esc) */}
      <button type="button" className="tm-skip" onClick={onSkip}>
        SKIP · SPACE
      </button>
    </div>
  );
}
