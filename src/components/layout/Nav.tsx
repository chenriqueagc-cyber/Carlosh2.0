import { useEffect, useState } from 'react';
import { nav } from '../../data/site';
import { SkipLink } from './SkipLink';

export function Nav() {
  const [activeId, setActiveId] = useState('hero');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sections = nav
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveId(visible.target.id);
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className={`nav${open ? ' nav--open' : ''}`}>
      <SkipLink />
      <div className="wrap nav__bar">
        <a className="nav__logo" href="#hero" aria-label="Carlos Henrique Aguiar Caldas, início">
          <span className="mark" aria-hidden="true">
            &gt;_
          </span>
          <span className="nav__logo-text">
            <span className="nav__logo-name">Carlos Henrique</span>
            <span className="nav__logo-sub">AI &amp; Tech</span>
          </span>
        </a>

        <nav className="nav__links" id="menu-principal" aria-label="Principal">
          {nav.map(({ id, label }) => (
            <div className="nav__item" key={id}>
              <a
                className="nav__link"
                href={`#${id}`}
                aria-current={activeId === id ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </a>
            </div>
          ))}
        </nav>

        <div className="nav__actions">
          <a className="btn btn--primary btn--sm" href="#contato">
            Fale Comigo
          </a>
        </div>

        <button
          className="nav__toggle"
          type="button"
          aria-expanded={open}
          aria-controls="menu-principal"
          aria-label="Menu"
          onClick={() => setOpen((value) => !value)}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path
              d="M2 5h14M2 13h14"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>
    </header>
  );
}
