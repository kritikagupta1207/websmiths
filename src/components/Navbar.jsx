import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/studioData';
import { useActiveSection } from '../hooks/useMotion';
import MagneticButton from './MagneticButton';
import './Navbar.css';

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`nav-wrapper ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav-container">
        <nav className="nav-pill" aria-label="Primary navigation">
          <a href="#home" className="nav-logo" aria-label="WEBSMITHS. Home">
            <span className="nav-logo-mark" aria-hidden="true">
              W
            </span>
            <span className="nav-logo-text">
              WEBSMITHS<span className="nav-logo-dot">.</span>
            </span>
          </a>

          <ul className="nav-links" role="menubar">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id} role="none">
                  <a
                    href={link.href}
                    role="menuitem"
                    className={`nav-link ${isActive ? 'is-active' : ''}`}
                    aria-current={isActive ? 'location' : undefined}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="nav-active-dot" aria-hidden="true" />}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="nav-actions">
            <MagneticButton
              href="#contact"
              className="btn btn-primary nav-cta"
              strength={0.2}
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </MagneticButton>

            <button
              type="button"
              className="nav-mobile-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Fullscreen Drawer */}
      <div
        id="mobile-nav-drawer"
        className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-drawer-inner">
          <div className="mobile-drawer-header">
            <span className="eyebrow" style={{ color: 'var(--peach)' }}>
              <span className="eyebrow-dot" />
              DESIGN · DEVELOP · DELIVER
            </span>
          </div>

          <ul className="mobile-drawer-links">
            {NAV_LINKS.map((link, idx) => (
              <li
                key={link.id}
                style={{ '--item-delay': `${idx * 45}ms` }}
              >
                <a
                  href={link.href}
                  className={`mobile-drawer-link ${activeId === link.id ? 'is-active' : ''}`}
                  onClick={handleLinkClick}
                >
                  <span className="mobile-link-num font-mono">0{idx + 1}</span>
                  <span className="font-display">{link.label}</span>
                  <ArrowUpRight size={20} className="mobile-link-arrow" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>

          <div className="mobile-drawer-footer">
            <a
              href="#contact"
              className="btn btn-primary mobile-drawer-cta"
              onClick={handleLinkClick}
            >
              <span>Let&apos;s Talk About Your Website</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <p className="mobile-drawer-note">
              Good Businesses Deserve Great Websites.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
