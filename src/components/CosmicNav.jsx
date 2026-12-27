import { useEffect, useRef, useState } from 'react';
import { profile } from '../data/portfolioData';

const navItems = [
  { id: 'origin', label: 'Home' },
  { id: 'orbit', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'stats', label: 'Metrics' },
  { id: 'contact', label: 'Contact' },
];

export default function CosmicNav({ onNavigate }) {
  const [activeId, setActiveId] = useState('origin');
  const activeRef = useRef('origin');
  const gaugeTextRef = useRef(null);

  useEffect(() => {
    let ticking = false;

    const updateNav = () => {
      ticking = false;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const pct = Math.round(ratio * 100);

      if (gaugeTextRef.current) {
        gaugeTextRef.current.textContent = `${String(pct).padStart(2, '0')}%`;
      }

      const probe = window.scrollY + window.innerHeight * 0.35;
      let current = 'origin';
      if (ratio >= 0.96) {
        current = 'contact';
      } else {
        for (const item of navItems) {
          const el = document.getElementById(item.id);
          if (el && el.offsetTop <= probe) {
            current = item.id;
          }
        }
      }

      if (current !== activeRef.current) {
        activeRef.current = current;
        setActiveId(current);
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateNav);
      }
    };

    updateNav();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className="cosmic-nav" aria-label="Primary Navigation">
      <a href="#origin" className="nav-brand">
        <span className="nav-brand-orb">{profile.monogram}</span>
        <span>{profile.name}</span>
      </a>

      <ul className="nav-links">
        {navItems.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={`nav-link ${activeId === item.id ? 'active' : ''}`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
        {onNavigate && (
          <button
            type="button"
            className="j-switch-link"
            onClick={() => onNavigate('/jungle')}
            style={{ color: '#9cb09c', borderColor: 'rgba(255,255,255,0.08)' }}
            title="Switch to Jungle theme"
          >
            Jungle
          </button>
        )}
        <div className="nav-orbit-gauge" title="Scroll progress">
          <span className="nav-gauge-dot" />
          <span ref={gaugeTextRef}>00%</span>
        </div>
      </div>
    </nav>
  );
}
