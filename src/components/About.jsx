import { about } from '../data.js';
import { Icon, Reveal, SectionHeading } from './ui.jsx';

export default function About() {
  const { education } = about;

  return (
    <section id="about" className="section about-section" aria-labelledby="about-title">
      <div className="container">
        <SectionHeading {...about.heading} id="about-title" />

        <div className="about-layout">
          <Reveal className="about-copy" delay={60}>
            <p className="lead-text">{about.lead}</p>
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph} className="body-text">
                {paragraph}
              </p>
            ))}
 
            <a className={`btn btn-ghost`} href={about.cta.href}>
              {about.cta.label}
              <Icon name={about.cta.icon} size={17} />
            </a>
          </Reveal>

          <div className="about-side">
            <Reveal className="card education-card" delay={120}>
              <div className="card-topline">
                <span className="card-label">
                  <Icon name="graduation" size={16} />
                  {education.eyebrow}
                </span>
                <span className="card-badge">{education.status}</span>
              </div>
              <h3>{education.degree}</h3>
              <p className="education-school">{education.school}</p>
              <p className="body-text">{education.note}</p>

              <ul className="school-list">
                {education.schools.map((school) => (
                  <li key={school.label}>
                    <span className="school-label">{school.label}</span>
                    <span>{school.name}</span>
                  </li>
                ))}
              </ul>

              <a
                className="text-link"
                href={education.link.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {education.link.label}
                <Icon name="arrowUpRight" size={16} />
              </a>
            </Reveal>

            <div className="highlights-wrap">
              <h3 className="mini-heading">{about.highlightsTitle}</h3>
              <div className="highlights-grid">
                {about.highlights.map((highlight, index) => (
                  <Reveal key={highlight.title} className="card highlight-card" delay={80 * index}>
                    <span className="highlight-icon">
                      <Icon name={highlight.icon} size={19} />
                    </span>
                    <h4>{highlight.title}</h4>
                    <p>{highlight.description}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
