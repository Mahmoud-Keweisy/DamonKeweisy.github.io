'use client';

import { useEffect, useRef, useState } from 'react';

const navigation = [
  { href: '#profile', label: 'Profile' },
  { href: '#experience', label: 'Experience' },
  { href: '#approach', label: 'Approach' },
  { href: '#certificates', label: 'Certificates' },
  { href: '#introduction', label: 'Introduction' },
] as const;

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenuAndRestoreFocus = () => {
    setIsOpen(false);
    window.setTimeout(() => menuButtonRef.current?.focus(), 0);
  };

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        event.preventDefault();
        closeMenuAndRestoreFocus();
      }
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [isOpen]);

  return (
    <header className="site-header">
      <div className="site-shell site-header__inner">
        <a className="monogram" href="#top" aria-label="Damon Keweisy, back to top">
          DK
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <a className="nav-link" href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
          <a className="nav-link" href="#contact">
            Contact
          </a>
        </nav>

        <button
          ref={menuButtonRef}
          className="menu-button"
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? 'Close' : 'Menu'}
        </button>
      </div>

      <nav
        className="mobile-nav site-shell"
        id="mobile-navigation"
        aria-label="Mobile navigation"
        data-open={isOpen}
        aria-hidden={!isOpen}
      >
        {navigation.map((item) => (
          <a
            href={item.href}
            key={item.href}
            onClick={closeMenuAndRestoreFocus}
            tabIndex={isOpen ? 0 : -1}
          >
            {item.label}
          </a>
        ))}
        <a href="#contact" onClick={closeMenuAndRestoreFocus} tabIndex={isOpen ? 0 : -1}>
          Contact
        </a>
      </nav>
    </header>
  );
}
