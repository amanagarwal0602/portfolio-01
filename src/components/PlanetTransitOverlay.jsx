import { Volume2 } from 'lucide-react';
import { GiantPlanet } from './PlanetArt';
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

export default function PlanetTransitOverlay({
  transit,
  onSkip,
}) {
  if (!transit) return null;

  const { from, to, phase, direction } = transit;
  const announcement =
    phase === 'ignition'
      ? `IGNITION · DEPARTING ${from.title}`
      : phase === 'warp'
        ? `APPROACHING ${to.title}`
        : `TOUCHDOWN · LANDED ON ${to.title}`;

  return (
    <div
      className={`tm-overlay phase-${phase} ${direction < 0 ? 'rev' : 'fwd'}`}
      style={{ '--tm-accent': to.accent }}
      role="dialog"
      aria-label={`Traveling to ${to.title}`}
    >
      {/* Cinema background tinted to target planet */}
      <div className="tm-bg" style={{ background: to.bg }} />

      {/* Crisp letterbox cinema bars */}
      <div className="tm-bar top" />
      <div className="tm-bar bottom" />

      {/* Hyperspace warp streaks rushing past */}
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

      {/* Expanding target ringed planet approaching ahead */}
      <div className="tm-planet-approach" aria-hidden="true">
        <GiantPlanet id={`tm-${to.id}`} {...to.planet} />
      </div>

      {/* Touchdown shockwave ring */}
      <div className="tm-shockwave" aria-hidden="true" />

      {/* HUGE Space Rocket roaring across the full screen */}
      <div className="tm-big-rocket-wrap" aria-hidden="true">
        <SpaceShuttle accentColor={to.accent} detailed className="tm-big-rocket" />
      </div>

      {/* Movie Cabin Announcement */}
      <div className="tm-hud-top">
        <div className="cw-announcement tm-pill">
          <Volume2 size={14} className="cw-ann-icon" />
          <span className="cw-ann-text">{announcement}</span>
        </div>
      </div>

      {/* Destination welcome teaser inside the cinema cut */}
      <div className="tm-caption">
        <div className="tm-caption-kicker">
          {phase === 'landing' ? 'NOW ENTERING' : 'COURSE LOCKED'}
        </div>
        <div className="tm-caption-title">{to.title}</div>
        <p className="tm-caption-sub">{to.invite}</p>
      </div>

      {/* Optional subtle skip button */}
      <button type="button" className="tm-skip" onClick={onSkip}>
        SKIP
      </button>
    </div>
  );
}
