import { motion } from 'framer-motion';
import { Globe, Users } from 'lucide-react';
import { skillConstellations, softSkills, spokenLanguages } from '../data/portfolioData';

export default function SkillsGalaxy() {
  return (
    <section id="skills" className="skills-section">
      <div className="container recede-layer" data-recede>
        <div className="section-header">
          <div className="section-kicker">
            <span className="section-kicker-dot" />
            Core Capabilities
          </div>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">Languages, core CS, tools &amp; quality validation.</p>
        </div>

        <div className="constellation-grid">
          {skillConstellations.map((cluster, idx) => (
            <motion.div
              key={cluster.id}
              className="glass-panel constellation-card"
              style={{
                '--node-accent': cluster.accent,
                '--node-color': `${cluster.accent}24`,
              }}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
            >
              <div className="constellation-head">
                <h3>{cluster.title}</h3>
                <span className="constellation-code">GROUP {cluster.code}</span>
              </div>
              <div className="satellite-chip-wrap">
                {cluster.items.map((item) => (
                  <span key={item} className="satellite-chip">
                    <span className="satellite-chip-star" />
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="sub-rings-grid">
          <motion.div
            className="glass-panel constellation-card"
            style={{
              '--node-accent': '#D4AF7F',
              '--node-color': 'rgba(212, 175, 127, 0.16)',
            }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
          >
            <div className="constellation-head">
              <h3>Soft Skills</h3>
              <span className="constellation-code">
                <Users size={12} style={{ marginRight: 5, verticalAlign: '-2px' }} />
                INTERPERSONAL
              </span>
            </div>
            <div className="satellite-chip-wrap">
              {softSkills.map((skill) => (
                <span key={skill} className="satellite-chip">
                  <span className="satellite-chip-star" />
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="glass-panel constellation-card"
            style={{
              '--node-accent': '#38BDF8',
              '--node-color': 'rgba(56, 189, 248, 0.16)',
            }}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06 }}
          >
            <div className="constellation-head">
              <h3>Languages</h3>
              <span className="constellation-code">
                <Globe size={12} style={{ marginRight: 5, verticalAlign: '-2px' }} />
                PROFICIENCY
              </span>
            </div>
            <div className="lang-row">
              {spokenLanguages.map((lang) => (
                <div key={lang.name} className="lang-orb-card">
                  <div className="lang-orb-name">{lang.name}</div>
                  <div className="lang-orb-level">{lang.level}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
