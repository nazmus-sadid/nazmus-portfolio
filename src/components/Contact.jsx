import { useEffect, useRef, useState } from 'react';
import { contact, profile } from '../data.js';
import { Icon, Reveal, SectionHeading, SocialLinks } from './ui.jsx';

const emptyForm = { name: '', email: '', message: '' };

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const copyTimer = useRef(null);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      clearTimeout(copyTimer.current);
      copyTimer.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const submitForm = (event) => {
    event.preventDefault();
    const subject = `${contact.form.subjectPrefix} ${form.name.trim()}`;
    const body = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading {...contact.heading} id="contact-title" />

        <div className="contact-layout">
          <Reveal className="contact-info" delay={40}>
            <span className="status-badge">
              <span className="pulse-dot" aria-hidden="true" />
              {contact.availabilityNote}
            </span>
            <p className="lead-text">{contact.intro}</p>

            <div className="card contact-email-card">
              <div>
                <span className="card-label">{contact.emailLabel}</span>
                <a href={`mailto:${profile.email}`} className="contact-email">
                  {profile.email}
                </a>
              </div>
              <button
                type="button"
                className="copy-button"
                onClick={copyEmail}
                aria-label={copied ? contact.copiedLabel : contact.copyLabel}
              >
                <Icon name={copied ? 'check' : 'copy'} size={18} />
              </button>
              <span className="sr-only" role="status">
                {copied ? contact.copiedLabel : ''}
              </span>
            </div>

            <div className="card location-card">
              <span className="location-icon">
                <Icon name="mapPin" size={19} />
              </span>
              <div>
                <span className="card-label">{contact.locationLabel}</span>
                <strong>{profile.location}</strong>
              </div>
            </div>

            <div className="contact-socials">
              <span className="card-label">{contact.socialsTitle}</span>
              <SocialLinks />
            </div>
          </Reveal>

          <Reveal className="card contact-form-card" delay={120}>
            <h3>{contact.form.title}</h3>
            <form onSubmit={submitForm}>
              <div className="form-field">
                <label htmlFor="contact-name">{contact.form.nameLabel}</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder={contact.form.namePlaceholder}
                  value={form.name}
                  onChange={updateField}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-email">{contact.form.emailLabel}</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder={contact.form.emailPlaceholder}
                  value={form.email}
                  onChange={updateField}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="contact-message">{contact.form.messageLabel}</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows="5"
                  placeholder={contact.form.messagePlaceholder}
                  value={form.message}
                  onChange={updateField}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary">
                <Icon name="send" size={17} />
                {contact.form.submit}
              </button>
              <p className="form-note">{contact.form.note}</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
