import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Boxes,
  Briefcase,
  Check,
  Code,
  Copy,
  Database,
  Download,
  ExternalLink,
  Facebook,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  PhoneOff,
  Pill,
  Send,
  Shield,
  Sparkles,
  Sun,
  Terminal,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import { socials } from '../data.js';

const iconMap = {
  github: Github,
  linkedin: Linkedin,
  facebook: Facebook,
  mail: Mail,
  mapPin: MapPin,
  'phone-free': PhoneOff,
  arrowUpRight: ArrowUpRight,
  arrowRight: ArrowRight,
  check: Check,
  copy: Copy,
  send: Send,
  menu: Menu,
  x: X,
  sun: Sun,
  download: Download,
  moon: Moon,
  code: Code,
  layers: Layers,
  database: Database,
  terminal: Terminal,
  stack: Boxes,
  sparkles: Sparkles,
  users: Users,
  book: BookOpen,
  graduation: GraduationCap,
  trophy: Trophy,
  pill: Pill,
  shield: Shield,
  briefcase: Briefcase,
  externalLink: ExternalLink,
};

export function Icon({ name, size = 18, className = '', ...props }) {
  const Component = iconMap[name] ?? Sparkles;
  return (
    <Component
      size={size}
      strokeWidth={1.9}
      className={className}
      aria-hidden="true"
      focusable="false"
      {...props}
    />
  );
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...props }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal${visible ? ' is-visible' : ''}${className ? ` ${className}` : ''}`}
      style={{ '--reveal-delay': `${delay}ms` }}
      {...props}
    >
      {children}
    </Tag>
  );
}

export function SectionHeading({ eyebrow, title, subtitle, align = 'left', id }) {
  return (
    <Reveal className={`section-heading section-heading--${align}`}>
      {eyebrow && (
        <p className="eyebrow">
          <span className="eyebrow-line" aria-hidden="true" />
          {eyebrow}
        </p>
      )}
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </Reveal>
  );
}

export function Typewriter({
  words,
  typingSpeed = 68,
  deletingSpeed = 34,
  pauseTime = 1500,
  className = '',
}) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [reduced, setReduced] = useState(prefersReducedMotion);
  const list = words?.length ? words : [];
  const word = list[index] ?? '';

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    if (query.addEventListener) {
      query.addEventListener('change', update);
      return () => query.removeEventListener('change', update);
    }
    query.addListener(update);
    return () => query.removeListener(update);
  }, []);

  useEffect(() => {
    if (reduced || !word) return undefined;

    if (!deleting && text === word) {
      const timer = setTimeout(() => setDeleting(true), pauseTime);
      return () => clearTimeout(timer);
    }

    if (deleting && text === '') {
      const timer = setTimeout(() => {
        setDeleting(false);
        setIndex((current) => (current + 1) % list.length);
      }, 280);
      return () => clearTimeout(timer);
    }

    const timer = setTimeout(
      () => {
        setText(deleting ? text.slice(0, -1) : word.slice(0, text.length + 1));
      },
      deleting ? deletingSpeed : typingSpeed,
    );
    return () => clearTimeout(timer);
  }, [text, deleting, index, word, list.length, reduced, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <span className={`typewriter${className ? ` ${className}` : ''}`}>
      <span className="typewriter-text">{reduced ? list[0] ?? '' : text}</span>
      <span className="typewriter-caret" aria-hidden="true" />
    </span>
  );
}

export function SocialLinks({ className = '', label = 'Social links' }) {
  return (
    <div className={`social-links${className ? ` ${className}` : ''}`} role="group" aria-label={label}>
      {socials.map((social) => (
        <a
          key={social.name}
          className="social-link"
          href={social.href}
          aria-label={social.label}
          {...(social.href.startsWith('mailto:')
            ? {}
            : { target: '_blank', rel: 'noopener noreferrer' })}
        >
          <Icon name={social.name} size={18} />
        </a>
      ))}
    </div>
  );
}