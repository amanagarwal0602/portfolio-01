import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { profile } from '../data/portfolioData';

export default function ContactNebula() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <footer id="contact" className="contact-section">
      <div className="planet-horizon" aria-hidden="true" />

      <div className="container recede-layer" data-recede>
        <motion.div
          className="glass-panel contact-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <div className="section-kicker" style={{ marginBottom: '1rem' }}>
            <span className="section-kicker-dot" />
            Contact
          </div>
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-subtitle" style={{ margin: '0 auto', maxWidth: 460 }}>
            Open to QA, testing &amp; software engineering roles.
          </p>

          <div className="contact-grid">
            <button type="button" className="contact-tile" onClick={handleCopyEmail}>
              {copied ? <Check size={18} color="#d4af7f" /> : <Mail size={18} color="#d4af7f" />}
              <span className="contact-tile-label">
                {copied ? 'Copied' : 'Email'} <Copy size={11} style={{ marginLeft: 3 }} />
              </span>
              <span className="contact-tile-value">{profile.email}</span>
            </button>

            <a href={profile.phoneHref} className="contact-tile">
              <Phone size={18} color="#d4af7f" />
              <span className="contact-tile-label">Phone</span>
              <span className="contact-tile-value">{profile.phone}</span>
            </a>

            <div className="contact-tile" style={{ cursor: 'default' }}>
              <MapPin size={18} color="#d4af7f" />
              <span className="contact-tile-label">Location</span>
              <span className="contact-tile-value">{profile.location}</span>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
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
          </div>
        </motion.div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} {profile.name} • All rights reserved
        </div>
      </div>

      <AnimatePresence>
        {copied && (
          <motion.div
            className="copy-toast"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
          >
            Email copied: {profile.email}
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
