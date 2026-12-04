import { Fragment } from 'react';
import { skillGroups, skills } from '../data.js';
import { Icon, Reveal, SectionHeading } from './ui.jsx';

const allSkills = skillGroups.flatMap((group) => group.skills);

export default function Skills() {
  return (
    <section id="skills" className="section skills-section" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading {...skills.heading} id="skills-title" />

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} className="card skill-card" delay={index * 70}>
              <span className="skill-card-icon">
                <Icon name={group.icon} size={22} />
              </span>
              <h3>{group.title}</h3>
              <div className="chip-list">
                {group.skills.map((skill) => (
                  <span key={skill} className="chip">
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      <div className="marquee" aria-label={skills.marqueeLabel}>
        <span className="sr-only">
          {skills.marqueeLabel}: {allSkills.join(', ')}
        </span>
        <div className="marquee-track" aria-hidden="true">
          {[0, 1].map((copy) => (
            <div className="marquee-group" key={copy}>
              {allSkills.map((skill, index) => (
                <Fragment key={`${copy}-${index}`}>
                  <span>{skill}</span>
                  <span className="marquee-star">✦</span>
                </Fragment>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
