import { useState } from 'react';
import { hero, profile } from '../data.js';
import { Icon, Reveal, SocialLinks, Typewriter } from './ui.jsx';

export default function Hero() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="home" className="hero section" aria-labelledby="hero-title">
      <div className="hero-auroras" aria-hidden="true">
        <span className="aurora aurora-one" />
        <span className="aurora aurora-two" />
        <span className="aurora aurora-three" />
      </div>
      <div className="hero-grid-lines" aria-hidden="true" />

      <div className="container hero-layout">
        <Reveal className="hero-copy" delay={40}>
          <div className="hero-pills">
            {hero.pills.map((pill) => (
              <span key={pill.text} className="hero-pill">
                {pill.dot && <span className="pulse-dot" aria-hidden="true" />}
                {pill.text}
              </span>
            ))}
          </div>

          <p className="hero-kicker">{hero.kicker}</p>
          <h1 id="hero-title" className="hero-title">
            <span>{hero.nameLines[0]}</span>
            <span className="accent-word">{hero.nameLines[1]}</span>
          </h1>

          <p className="hero-role">
            {hero.introPrefix}
            <span className="sr-only">{hero.words.join(', ')}</span>
            <span aria-hidden="true">
              <Typewriter words={hero.words} />
            </span>
          </p>

          <p className="hero-summary">{profile.summary}</p>

          <div className="hero-actions">
            {hero.actions.map((action) => (
              <a key={action.href} className={`btn btn-${action.variant}`} href={action.href}>
                {action.label}
                <Icon name="arrowRight" size={17} />
              </a>
            ))}
            <a
              className="btn btn-ghost"
              href={profile.resume.href}
              download={profile.resume.filename}
            >
              Download CV
              <Icon name="download" size={17} />
            </a>
          </div>

          <div className="hero-socials">
            <SocialLinks />
            <span className="hero-handle">{hero.handle}</span>
          </div>
        </Reveal>

        <Reveal className="hero-visual" delay={180}>
          <div className="portrait-stage">
            <div className="orbit orbit-outer" aria-hidden="true" />
            <div className="orbit orbit-middle" aria-hidden="true" />
            <div className="orbit orbit-inner" aria-hidden="true" />

            <div className="portrait-card">
              {imageFailed ? (
                <div className="portrait-fallback">
                  <span>{profile.initials}</span>
                </div>
              ) : (
                <img
                  src={profile.photo}
                  alt={`${profile.name} portrait`}
                  onError={() => setImageFailed(true)}
                />
              )}
            </div>

            {hero.floatingChips.map((chip, index) => (
              <span key={chip} className={`floating-chip floating-chip-${index + 1}`}>
                <Icon name={index === 0 ? 'code' : index === 1 ? 'stack' : 'sparkles'} size={15} />
                {chip}
              </span>
            ))}
            <span className="location-pill">
              <Icon name="mapPin" size={15} />
              {profile.location}
            </span>
          </div>
        </Reveal>
      </div>

      <Reveal className="container" delay={120}>
        <div className="stats-grid">
          {hero.stats.map((stat) => (
            <div key={stat.label} className="stat-block">
              <span className="stat-icon">
                <Icon name={stat.icon} size={17} />
              </span>
              <strong>{stat.value}</strong>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </Reveal>

      <a className="scroll-cue" href="#about">
        <span className="scroll-line" aria-hidden="true" />
        {hero.scrollCue}
      </a>
    </section>
  );
}