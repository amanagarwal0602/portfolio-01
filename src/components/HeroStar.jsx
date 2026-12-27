import { motion } from 'framer-motion';
import { MapPin, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { heroStats, profile } from '../data/portfolioData';
import StarPortrait from './StarPortrait';

export default function HeroStar() {
  return (
    <section id="origin" className="hero-section">
      <div className="container recede-layer" data-recede>
        <div className="hero-inner">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="hero-status">
              <Sparkles size={13} />
              <span>Open to QA, Testing &amp; Software Engineering Roles</span>
            </div>

            <h1 className="hero-name">{profile.name}</h1>

            <p className="hero-tagline">{profile.tagline}</p>

            <p className="hero-summary">{profile.objective}</p>

            <div className="hero-actions">
              <a href="#contact" className="btn-cosmic btn-primary">
                Get in Touch
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hero-text-link"
              >
                <LinkedinIcon size={15} />
                LinkedIn
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="hero-text-link"
              >
                <GithubIcon size={15} />
                GitHub
              </a>
              <span className="hero-location-pill">
                <MapPin size={13} />
                {profile.location}
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            <div className="hero-orrery">
              <div className="orrery-ring orrery-ring-3">
                <div className="orbit-satellite" style={{ '--sat-color': '#818cf8' }}>
                  <span className="satellite-dot" />
                </div>
              </div>
              <div className="orrery-ring orrery-ring-2">
                <div className="orbit-satellite" style={{ '--sat-color': '#38bdf8' }}>
                  <span className="satellite-dot" />
                </div>
              </div>
              <div className="orrery-ring orrery-ring-1">
                <div className="orbit-satellite" style={{ '--sat-color': '#d4af7f' }}>
                  <span className="satellite-dot" />
                </div>
              </div>

              <div className="hero-portrait-wrap">
                <StarPortrait size={380} />
              </div>
            </div>
          </motion.div>
        </div>

        <div className="hero-stat-strip">
          {heroStats.map((stat) => (
            <div key={stat.label} className="hero-stat-card">
              <div className="hero-stat-value">{stat.value}</div>
              <div className="hero-stat-label">{stat.label}</div>
              <div className="hero-stat-sub">{stat.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
