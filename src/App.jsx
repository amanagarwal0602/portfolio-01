import { useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import StarfieldCanvas from './components/StarfieldCanvas';
import CosmicNav from './components/CosmicNav';
import HeroStar from './components/HeroStar';
import OrbitalShowcase from './components/OrbitalShowcase';
import ProjectsOrbit from './components/ProjectsOrbit';
import SkillsGalaxy from './components/SkillsGalaxy';
import StatsBinaryStars from './components/StatsBinaryStars';
import ContactNebula from './components/ContactNebula';

function useSectionRecede() {
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll('[data-recede]'));
    if (!sections.length) return;

    let ticking = false;

    const updateDepth = () => {
      ticking = false;
      const vh = document.documentElement.clientHeight || window.innerHeight;

      for (let i = 0; i < sections.length; i++) {
        const el = sections[i];
        const rect = el.getBoundingClientRect();

        // Only dim and recede a section once its bottom starts leaving the top half
        // or while it is fully below the fold (smooth cinematic reveal & exit).
        let fade = 1;
        let shiftY = 0;
        let scale = 1;

        if (rect.bottom < vh * 0.92 && rect.top < 0) {
          // Exiting upward (previous section dims and recedes)
          const exited = Math.min(1, Math.max(0, 1 - rect.bottom / (vh * 0.92)));
          fade = 1 - exited * 0.72;
          scale = 1 - exited * 0.035;
          shiftY = -exited * 18;
        } else if (rect.top > vh * 0.72) {
          // Upcoming below viewport
          const ahead = Math.min(1, Math.max(0, (rect.top - vh * 0.72) / (vh * 0.45)));
          fade = 1 - ahead * 0.48;
          scale = 1 - ahead * 0.025;
          shiftY = ahead * 18;
        }

        el.style.opacity = fade.toFixed(3);
        el.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateDepth);
      }
    };

    updateDepth();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
}

export default function App() {
  useSectionRecede();

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <StarfieldCanvas />
        <CosmicNav />
        <main>
          <HeroStar />
          <OrbitalShowcase />
          <ProjectsOrbit />
          <SkillsGalaxy />
          <StatsBinaryStars />
        </main>
        <ContactNebula />
      </div>
    </MotionConfig>
  );
}
