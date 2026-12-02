import { useEffect, useState } from 'react';
import { cafe, imageUrl } from '../data/site.js';

const links = [
  { href: '#about', label: 'About' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#menu', label: 'Menu' },
  { href: '#visit', label: 'Visit Us' },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 24);

      let current = '';
      links.forEach(({ href }) => {
        const section = document.querySelector(href);
        if (section && section.getBoundingClientRect().top <= 140) {
          current = href.slice(1);
        }
      });

      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      setActive(atEnd ? 'visit' : current);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape' && open) setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="site-header__inner container">
        <a className="brand" href="#home" aria-label="Vera Cafe home" onClick={() => setOpen(false)}>
          <img src={imageUrl('logo.png')} alt="Vera Cafe monogram" />
          <span>{cafe.name}</span>
        </a>

        <button
          className="mobile-toggle"
          type="button"
          aria-controls="site-nav"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span>{open ? 'Close' : 'Menu'}</span>
          <span className={`mobile-toggle__bars${open ? ' is-open' : ''}`} aria-hidden="true">
            <i />
            <i />
          </span>
        </button>

        <nav
          id="site-nav"
          className={`site-nav${open ? ' is-open' : ''}`}
          aria-label="Main navigation"
        >
          {links.map(({ href, label }) => (
            <a
              key={href}
              className={`site-nav__link${active === href.slice(1) ? ' is-active' : ''}`}
              href={href}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            className="btn btn--gold site-nav__cta"
            href={cafe.phoneHref}
            aria-label="Reserve a table by phone"
            onClick={() => setOpen(false)}
          >
            Reserve a table
          </a>
        </nav>
      </div>
    </header>
  );
}
