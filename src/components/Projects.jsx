import { useState } from 'react';
import { projects } from '../data.js';
import { Icon, Reveal, SectionHeading } from './ui.jsx';

export default function Projects() {
  const [filter, setFilter] = useState(projects.filters[0]);
  const visibleProjects =
    filter === projects.filters[0]
      ? projects.items
      : projects.items.filter((project) => project.categories.includes(filter));

  return (
    <section id="projects" className="section projects-section" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading {...projects.heading} id="projects-title" />

        <div className="filter-row" role="group" aria-label="Filter projects">
          {projects.filters.map((item) => (
            <button
              key={item}
              type="button"
              className={`filter-pill${filter === item ? ' is-active' : ''}`}
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => {
            return (
              <Reveal key={project.repo} className="card project-card" delay={60}>
                <div className="project-banner" aria-hidden="true">
                  <img src={project.image} alt={project.name} />
                  <span className="project-icon-badge">
                    <Icon name={project.icon} size={25} />
                  </span>
                </div>
                <div className="project-body">
                  <div className="category-tags">
                    {project.categories.map((category) => (
                      <span key={category} className="category-tag">
                        {category}
                      </span>
                    ))}
                  </div>
                  <h3>{project.name}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-description">{project.description}</p>

                  {project.impact && (
                    <p className="impact-strip">
                      <Icon name="sparkles" size={15} />
                      {project.impact}
                    </p>
                  )}

                  <div className="chip-list tech-chips">
                    {project.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="project-links">
                  <a href={project.url} target="_blank" rel="noopener noreferrer">
                    <Icon name="github" size={16} />
                    {projects.sourceLabel}
                    <Icon name="arrowUpRight" size={15} />
                  </a>
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noopener noreferrer">
                      <Icon name="externalLink" size={16} />
                      {projects.demoLabel}
                    </a>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="projects-footer">
          <span>{projects.footer.text}</span>
          <a
            className="btn btn-ghost"
            href={projects.footer.cta.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name={projects.footer.cta.icon} size={17} />
            {projects.footer.cta.label}
            <Icon name="arrowUpRight" size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
