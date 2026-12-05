import { useEffect, useState } from 'react';
import { nav, profile } from '../data.js';
import { Icon } from './ui.jsx';

export default function Navbar() {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(
    () => document.documentElement.getAttribute('data-theme') || 'light',
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a0a0a' : '#f6efdb');
  }, [theme]);

  const isDark = theme === 'dark';
  const toggleTheme = () => setTheme((value) => (value === 'dark' ? 'light' : 'dark'));

  useEffect(() => {
    const sections = nav.links
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter(Boolean);

    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (current) setActive(current.target.id);
      },
      { rootMargin: '-42% 0px -46% 0px', threshold: [0, 0.1, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 760) setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    document.body.classList.add('menu-open');
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      document.body.classList.remove('menu-open');
    };
  }, [open]);

  return (
    <>
      <header className="site-header">
        <nav className="navbar container" aria-label="Main navigation">
          <a className="brand" href="#home" onClick={() => setOpen(false)}>
            <span className="brand-mark">{profile.initials}</span>
            <span className="brand-name">{profile.name.split(' ').slice(1).join(' ')}</span>
          </a>

          <ul id="primary-navigation" className={`nav-links${open ? ' is-open' : ''}`}>
            {nav.links.map((link) => {
              const id = link.href.slice(1);
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`nav-link${active === id ? ' is-active' : ''}`}
                    aria-current={active === id ? 'page' : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
            <li className="nav-mobile-cta">
              <a
                className="btn btn-primary btn-small"
                href={nav.cta.href}
                onClick={() => setOpen(false)}
              >
                {nav.cta.label}
                <Icon name="arrowUpRight" size={15} />
              </a>
            </li>
            <li className="nav-mobile-cta">
              <a
                className="btn btn-ghost btn-small"
                href={profile.resume.href}
                download={profile.resume.filename}
                onClick={() => setOpen(false)}
              >
                {profile.resume.label}
                <Icon name="download" size={15} />
              </a>
            </li>
          </ul>

          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={toggleTheme}
            >
              <Icon key={theme} name={isDark ? 'sun' : 'moon'} size={20} />
            </button>
            <a
              className="btn btn-ghost btn-small nav-resume"
              href={profile.resume.href}
              download={profile.resume.filename}
            >
              {profile.resume.label}
              <Icon name="download" size={15} />
            </a>
            <a className="btn btn-primary btn-small nav-cta" href={nav.cta.href}>
              {nav.cta.label}
              <Icon name="arrowUpRight" size={15} />
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-controls="primary-navigation"
              aria-expanded={open}
              aria-label={open ? nav.menuCloseLabel : nav.menuOpenLabel}
              onClick={() => setOpen((value) => !value)}
            >
              <Icon name={open ? 'x' : 'menu'} size={22} />
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <button
          type="button"
          className="nav-backdrop"
          aria-label={nav.menuCloseLabel}
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}