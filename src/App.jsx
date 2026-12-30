import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import GalaxyVoyage from './components/GalaxyVoyage';
import './voyage.css';

export default function App() {
  useEffect(() => {
    document.title = 'Amit Agarwal — Portfolio';
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <GalaxyVoyage />
    </MotionConfig>
  );
}
