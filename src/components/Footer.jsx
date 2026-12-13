import { ArrowUpRight } from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { NAV_LINKS, SERVICES_DATA } from '../data/studioData';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer grain-surface">
      <div className="container">
        <div className="footer-top-grid">
          {/* Brand Column */}
          <div className="footer-brand-col">
            <a href="#home" className="footer-logo font-display">
              WEBSMITHS<span className="footer-logo-dot">.</span>
            </a>
            <p className="footer-brand-desc">
              A creative web design and development studio helping cafes,
              restaurants, startups, and growing businesses build bold,
              responsive digital experiences.
            </p>
            <p className="footer-tagline font-serif-italic">
              {STUDIO_CONFIG.tagline}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="footer-col">
            <h3 className="footer-col-heading font-mono">NAVIGATION</h3>
            <ul className="footer-list">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
              <li>
                <a href="#process">Our Process</a>
              </li>
            </ul>
          </div>

          {/* Services Links */}
          <div className="footer-col">
            <h3 className="footer-col-heading font-mono">SERVICES</h3>
            <ul className="footer-list">
              {SERVICES_DATA.map((service) => (
                <li key={service.id}>
                  <a href="#services">{service.title}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Placeholders */}
          <div className="footer-col">
            <h3 className="footer-col-heading font-mono">
              CONTACT &amp; SOCIALS (PLACEHOLDERS)
            </h3>
            <ul className="footer-placeholders">
              <li>
                <span className="font-mono ph-key">Email:</span>{' '}
                <span>{STUDIO_CONFIG.contact.emailPlaceholder}</span>
              </li>
              <li>
                <span className="font-mono ph-key">Phone / WA:</span>{' '}
                <span>{STUDIO_CONFIG.contact.phonePlaceholder}</span>
              </li>
            </ul>

            <div className="footer-socials">
              {STUDIO_CONFIG.socials.map((soc) => (
                <a
                  key={soc.label}
                  href={soc.href}
                  className="footer-social-pill font-mono"
                  title={`${soc.label} placeholder (${soc.handle})`}
                >
                  <span>{soc.label}</span>
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <p className="footer-copy">
            &copy; {STUDIO_CONFIG.copyrightYear} {STUDIO_CONFIG.brandName} All
            rights reserved.
          </p>
          <p className="footer-signature font-serif-italic">
            {STUDIO_CONFIG.footerLine}
          </p>
        </div>
      </div>
    </footer>
  );
}
