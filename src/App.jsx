import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import GalaxyVoyage from './components/GalaxyVoyage';
import JunglePortfolio from './jungle/JunglePortfolio';
import './voyage.css';

function normalizePath(p) {
  return p.replace(/\/+$/, '') || '/';
}

export default function App() {
  const [route, setRoute] = useState(() => normalizePath(window.location.pathname));
  const isJungle = route === '/jungle';

  useEffect(() => {
    document.title = isJungle ? 'Amit Agarwal • Jungle Portfolio' : 'Amit Agarwal • Galactic Odyssey';
  }, [isJungle]);

  useEffect(() => {
    const onPopState = () => setRoute(normalizePath(window.location.pathname));
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (to) => {
    const next = normalizePath(to);
    if (next !== route) {
      window.history.pushState({}, '', next);
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  if (isJungle) {
    return (
      <MotionConfig reducedMotion="user">
        <JunglePortfolio onNavigate={navigate} />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <GalaxyVoyage onNavigate={navigate} />
    </MotionConfig>
  );
}
