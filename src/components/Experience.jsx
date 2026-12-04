import { experience } from '../data.js';
import { Icon, Reveal, SectionHeading } from './ui.jsx';

export default function Experience() {
  return (
    <section id="experience" className="section experience-section" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading {...experience.heading} id="experience-title" />

        <ol className="timeline">
          {experience.items.map((item, index) => (
            <Reveal as="li" key={item.title} className="timeline-item" delay={index * 70}>
              <span className="timeline-marker">
                <Icon name={item.icon} size={19} />
              </span>
              <div className="card timeline-card">
                <span className="timeline-period">{item.period}</span>
                <h3>{item.title}</h3>
                <p className="timeline-org">{item.org}</p>
                <p className="body-text">{item.description}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
