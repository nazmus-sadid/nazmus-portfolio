import { educationSection } from '../data.js';
import { Icon, Reveal, SectionHeading } from './ui.jsx';

export default function Education() {
  return (
    <section id="education" className="section education-section" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading {...educationSection.heading} id="education-title" />

        <ol className="timeline">
          {educationSection.items.map((item, index) => (
            <Reveal as="li" key={item.level} className="timeline-item" delay={index * 70}>
              <span className="timeline-marker">
                <Icon name={item.icon} size={19} />
              </span>
              <div className="card timeline-card">
                <span className="timeline-period">{item.period}</span>
                <h3>{item.title}</h3>
                <p className="timeline-org">{item.institution}</p>
                {item.description ? <p className="body-text">{item.description}</p> : null}

                {item.details && item.details.length > 0 ? (
                  <ul className="school-list">
                    {item.details.map((detail) => (
                      <li key={detail.label}>
                        <span className="school-label">{detail.label}</span>
                        <span>{detail.value}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}