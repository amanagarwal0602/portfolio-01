import { ExternalLink } from 'lucide-react';
import { GithubIcon } from './BrandIcons';
import { projects } from '../data/portfolioData';

const STATUS_CLASS = {
  Completed: 'completed',
  'In Progress': 'in-progress',
  Prototype: 'prototype',
};

export default function ProjectsOrbit() {
  return (
    <section id="projects" className="projects-section">
      <div className="container recede-layer" data-recede>
        <div className="section-header">
          <div className="section-kicker">
            <span className="section-kicker-dot" />
            Selected Work
          </div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            Engineering builds &amp; open-source repositories. Click the GitHub icon to view code.
          </p>
        </div>

        <div className="projects-cards-grid">
          {projects.map((project) => (
            <article
              key={project.id}
              className="project-grid-card"
              style={{
                '--card-accent': project.theme.accent,
              }}
            >
              <div className="project-card-top">
                <div className="project-mini-planet">
                  <div className="project-planet-ring" />
                  <div
                    className="project-planet-orb"
                    style={{
                      background: project.theme.core,
                    }}
                  >
                    <div className="planet-shadow" />
                  </div>
                </div>

                <div className="project-card-meta">
                  <div className="project-code-row">
                    <div className="project-code">
                      PROJECT {project.code} • {project.year} • {project.category}
                    </div>
                    {project.status && (
                      <span
                        className={`project-status-badge ${STATUS_CLASS[project.status] || ''}`}
                      >
                        {project.status}
                      </span>
                    )}
                  </div>
                  <h3 className="project-title">{project.title}</h3>
                  <div className="project-context">{project.context}</div>
                </div>
              </div>

              <div className="project-tags">
                {project.stack.map((tech) => (
                  <span key={tech} className="project-tag">
                    {tech}
                  </span>
                ))}
              </div>

              <ul
                className="detail-highlights project-highlights"
                style={{ '--bullet-color': project.theme.accent }}
              >
                {project.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>

              {(project.githubUrl || project.liveUrl) && (
                <div className="project-card-actions">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-icon-link"
                      aria-label={`View ${project.title} source code on GitHub`}
                      title="View source code on GitHub"
                    >
                      <GithubIcon size={16} />
                      <span>Code</span>
                    </a>
                  )}

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="project-icon-link secondary"
                      aria-label={`Open ${project.title} live demo`}
                      title="Open live demo"
                    >
                      <ExternalLink size={15} />
                      <span>Live</span>
                    </a>
                  )}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
