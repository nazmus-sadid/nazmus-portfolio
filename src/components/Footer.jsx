import { footer, nav, profile } from '../data.js';
import { Icon, Reveal, SocialLinks } from './ui.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <Reveal className="footer-brand">
          <a className="brand" href="#home">
            <span className="brand-mark">{profile.initials}</span>
            <span className="brand-name">{nav.brand}</span>
          </a>
          <p>{footer.bio}</p>
        </Reveal>

        <div className="footer-column">
          <h3>{footer.exploreTitle}</h3>
          <ul>
            {footer.explore.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-column">
          <h3>{footer.connectTitle}</h3>
          <SocialLinks label={footer.connectTitle} />
          <a className="footer-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </span>
        <a href="#home" className="back-to-top">
          {footer.backToTop}
          <Icon name="arrowUpRight" size={15} />
        </a>
      </div>
    </footer>
  );
}
