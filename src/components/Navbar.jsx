import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, FileText, Mail, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'research', label: 'Research' },
  { id: 'projects', label: 'Projects' },
  { id: 'models', label: 'HF Models' },
  { id: 'experience', label: 'Experience' },
  { id: 'stack', label: 'Stack' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ onOpenContact, onOpenCommand }) {
  const [activeId, setActiveId] = useState('research');
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
      const scrollPos = y + 140;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveId(NAV_ITEMS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpTo = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className={`site-nav ${scrolled ? 'site-nav-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a
          href="#top"
          className="brand-mark"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <span className="brand-badge">{PROFILE.monogram}</span>
          <span className="brand-text">
            <strong>Subhan Shahid</strong>
            <small>TinyML · NAS · LLMs</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className={`nav-link-btn ${isActive ? 'is-active' : ''}`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    className="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="nav-link-label">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="cmd-trigger-btn"
            onClick={onOpenCommand}
            title="Quick Jump (Ctrl+K)"
            aria-label="Open Command Palette"
          >
            <Command size={14} />
            <span>Jump</span>
            <kbd>⌘K</kbd>
          </button>

          <a
            href={PROFILE.links.cv}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost-sm"
          >
            <FileText size={14} />
            <span>CV</span>
          </a>

          <button
            type="button"
            className="btn-primary-sm"
            onClick={() => onOpenContact()}
          >
            <Mail size={14} />
            <span>Get in Touch</span>
          </button>

          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-fill" style={{ width: `${scrollProgress}%` }} />
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="mobile-drawer"
          >
            <div className="mobile-drawer-links">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => jumpTo(item.id)}
                  className={`mobile-nav-item ${activeId === item.id ? 'is-active' : ''}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <div className="mobile-drawer-actions">
              <a
                href={PROFILE.links.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary full-width"
              >
                <FileText size={15} />
                Download CV (PDF)
              </a>
              <button
                type="button"
                className="btn-primary full-width"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenContact();
                }}
              >
                <Mail size={15} />
                Contact Subhan
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
