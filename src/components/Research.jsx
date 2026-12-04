import { research } from '../data.js';
import { Icon, Reveal, SectionHeading } from './ui.jsx';

export default function Research() {
  return (
    <section id="research" className="section research-section" aria-labelledby="research-title">
      <div className="container">
        <SectionHeading {...research.heading} id="research-title" />

        <Reveal className="card research-main">
          <div className="research-copy">
            <div className="research-badges">
              <span className="status-badge">
                <span className="pulse-dot" aria-hidden="true" />
                {research.status}
              </span>
              <span className="category-tag">{research.tag}</span>
            </div>
            <h3>{research.title}</h3>
            <p className="body-text">{research.description}</p>
          </div>

          <div className="research-goals">
            {research.goals.map((goal, index) => (
              <div key={goal.label} className="goal-row">
                <span className="goal-index">0{index + 1}</span>
                <div className="goal-content">
                  <strong>{goal.value}</strong>
                  <span className="goal-label">{goal.label}</span>
                </div>
                <Icon name="arrowUpRight" size={17} className="goal-arrow" />
              </div>
            ))}
          </div>
        </Reveal>

        <div className="research-notes">
          {research.notes.map((note, index) => (
            <Reveal key={note.title} className="card note-card" delay={index * 90}>
              <span className="note-icon">
                <Icon name={note.icon} size={20} />
              </span>
              <div>
                <h4>{note.title}</h4>
                <p>{note.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
