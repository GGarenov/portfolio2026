import React, { useEffect, useId, useState } from 'react';
import './Navbar.css';
import { handleAnchorClick } from '../../utils/smoothScroll';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'automation', label: 'AI & Automation' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="navbar">
      <nav className="navbar-inner" aria-label="Primary">
        <button
          type="button"
          className="nav-toggle"
          aria-controls={menuId}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((v) => !v)}
        >
          <span className="nav-toggle-icon" aria-hidden="true" />
          <span className="sr-only">{isOpen ? 'Close menu' : 'Open menu'}</span>
        </button>

        <div
          id={menuId}
          className={`nav-links ${isOpen ? 'is-open' : ''}`}
          onClick={closeMenu}
        >
          {NAV_LINKS.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className="nav-link"
              onClick={handleAnchorClick}
            >
              {label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}