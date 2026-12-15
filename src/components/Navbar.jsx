import React, { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import './Navbar.css';

function Navbar({ mode, onToggleMode, activeSection, onDownloadResume }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className={`navigation-bar ${scrolled ? 'scrolled' : ''}`}>
        <div className="nav-inner">
          <div className="nav-left-group">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={onToggleMode}
              aria-label={
                mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
              }
              title={
                mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
              }
            >
              {mode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a
              href="#hero"
              className="nav-brand"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span className="nav-brand-badge">{PROFILE.initials}</span>
              <span className="nav-brand-name">{PROFILE.name}</span>
            </a>
          </div>

          <nav className="nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`nav-link-btn ${
                  activeSection === item.id ? 'active' : ''
                }`}
                onClick={() => scrollToSection(item.id)}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              className="nav-resume-btn"
              onClick={onDownloadResume}
            >
              <Download size={15} />
              <span>Resume</span>
            </button>
          </nav>

          <button
            type="button"
            className="mobile-menu-trigger"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="navigation-bar-responsive"
            onClick={(e) => e.stopPropagation()}
            aria-label="Mobile navigation"
          >
            <div className="mobile-drawer-header">
              <div className="mobile-menu-top">
                <span className="nav-brand-badge">{PROFILE.initials}</span>
                <span>{PROFILE.name}</span>
              </div>
              <button
                type="button"
                className="mobile-close-btn"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
              >
                <X size={22} />
              </button>
            </div>

            <div className="mobile-drawer-links">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`mobile-link-item ${
                    activeSection === item.id ? 'active' : ''
                  }`}
                  onClick={() => scrollToSection(item.id)}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                className="btn-primary mobile-resume-cta"
                onClick={() => {
                  setMobileOpen(false);
                  onDownloadResume();
                }}
              >
                <Download size={16} />
                <span>Download Resume</span>
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}

export default Navbar;
