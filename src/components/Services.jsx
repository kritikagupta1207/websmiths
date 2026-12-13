import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Code2,
  Database,
  Layers,
  Monitor,
  Palette,
  Smartphone,
  Sparkles,
  Tablet,
} from 'lucide-react';
import { SERVICES_DATA } from '../data/studioData';
import Reveal from './Reveal';
import './Services.css';

export default function Services({ onSelectService }) {
  const [activeId, setActiveId] = useState(SERVICES_DATA[0].id);
  const [scopeTab, setScopeTab] = useState('standard');
  const [devicePreview, setDevicePreview] = useState('desktop');

  const activeService =
    SERVICES_DATA.find((s) => s.id === activeId) || SERVICES_DATA[0];

  const handleEnquireService = (serviceTitle) => {
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="services-section grain-surface">
      <div className="container">
        <div className="services-header">
          <Reveal>
            <span className="eyebrow services-eyebrow">
              <span className="eyebrow-dot" />
              WHAT WE CRAFT
            </span>
            <h2 className="services-headline font-display">
              Design Depth Meets{' '}
              <em className="font-serif-italic services-italic">
                Functional Engineering.
              </em>
            </h2>
          </Reveal>

          <Reveal delay={100} className="services-scope-switch-wrap">
            <p className="services-intro">
              Whether you need a fast, unforgettable static presence or a custom
              web application with databases and admin workflows, we scope each
              project honestly.
            </p>
            <div
              className="scope-comparison-pill"
              role="tablist"
              aria-label="Project scope comparison"
            >
              <button
                type="button"
                role="tab"
                aria-selected={scopeTab === 'standard'}
                className={`scope-pill-btn font-mono ${scopeTab === 'standard' ? 'is-active' : ''}`}
                onClick={() => setScopeTab('standard')}
              >
                Standard Website Projects
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={scopeTab === 'custom'}
                className={`scope-pill-btn font-mono ${scopeTab === 'custom' ? 'is-active' : ''}`}
                onClick={() => setScopeTab('custom')}
              >
                Custom Backend / Full-Stack
              </button>
            </div>
          </Reveal>
        </div>

        {/* Clear Distinction Banner between Standard Websites & Custom Full-Stack */}
        <Reveal delay={120}>
          <div className="scope-distinction-banner" role="tabpanel">
            {scopeTab === 'standard' ? (
              <div className="scope-banner-inner">
                <div className="scope-badge font-mono">
                  STATIC &amp; SHOWCASE PACKAGES (₹5,000+ – ₹15,000+)
                </div>
                <p>
                  <strong>Standard Website Projects</strong> include custom
                  visual design, responsive frontend pages, interactive menus,
                  galleries, maps, WhatsApp links, and on-page SEO. Ideal for
                  cafes, restaurants, portfolios, and growing local or online
                  businesses.
                </p>
              </div>
            ) : (
              <div className="scope-banner-inner is-custom">
                <div className="scope-badge font-mono">
                  CUSTOM QUOTED ARCHITECTURE
                </div>
                <p>
                  <strong>Custom Backend &amp; Full-Stack Projects</strong>{' '}
                  cover databases, user accounts, admin dashboards, booking
                  engines, payment gateways, and bespoke operational tools.
                  Scoped and quoted separately based on technical requirements.
                </p>
              </div>
            )}
          </div>
        </Reveal>

        {/* Interactive Service Showcase Stage */}
        <div className="services-stage">
          <div className="services-selector-list" role="tablist" aria-label="Studio services">
            {SERVICES_DATA.map((service) => {
              const isActive = service.id === activeId;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`service-selector-item ${isActive ? 'is-active' : ''}`}
                  onClick={() => setActiveId(service.id)}
                >
                  <div className="service-item-top">
                    <span className="service-num font-mono">{service.index}</span>
                    <span
                      className={`service-scope-tag font-mono tag-${service.tierType}`}
                    >
                      {service.tier}
                    </span>
                  </div>
                  <h3 className="service-item-title font-display">
                    {service.title}
                  </h3>
                  <p className="service-item-summary">{service.summary}</p>
                </button>
              );
            })}
          </div>

          {/* Right Live Interactive Showcase Panel */}
          <Reveal className="services-detail-panel" variant="scale" delay={140}>
            <div className="detail-panel-header">
              <div>
                <span className="font-mono detail-panel-kicker">
                  {activeService.index} · {activeService.shortTag}
                </span>
                <h3 className="detail-panel-title font-display">
                  {activeService.title}
                </h3>
              </div>
              <span
                className={`service-scope-tag font-mono tag-${activeService.tierType}`}
              >
                {activeService.tier}
              </span>
            </div>

            <p className="detail-panel-copy">{activeService.details}</p>

            {/* Interactive Visual Sandbox per Service */}
            <div className="service-interactive-sandbox">
              {activeService.id === 'website-design' && (
                <div className="sandbox-design">
                  <div className="sandbox-label font-mono">
                    <Palette size={14} /> LIVE ART DIRECTION TOKENS
                  </div>
                  <div className="sandbox-palette-row">
                    {[
                      { hex: '#24151E', name: 'Deep Wine' },
                      { hex: '#542A39', name: 'Burgundy' },
                      { hex: '#D77D70', name: 'Coral' },
                      { hex: '#F0C9B5', name: 'Peach' },
                      { hex: '#F7EDE3', name: 'Cream' },
                    ].map((swatch) => (
                      <div key={swatch.hex} className="sandbox-swatch">
                        <span
                          className="swatch-chip"
                          style={{ background: swatch.hex }}
                        />
                        <span className="font-mono swatch-hex">{swatch.hex}</span>
                      </div>
                    ))}
                  </div>
                  <div className="sandbox-type-specimen">
                    <span className="font-display specimen-bold">Aa</span>
                    <span className="font-serif-italic specimen-italic">
                      Expressive Editorial Hierarchy
                    </span>
                  </div>
                </div>
              )}

              {activeService.id === 'frontend-development' && (
                <div className="sandbox-frontend">
                  <div className="sandbox-top-bar">
                    <span className="sandbox-label font-mono">
                      <Code2 size={14} /> RESPONSIVE BREAKPOINT PREVIEW
                    </span>
                    <div className="device-toggles">
                      {[
                        { id: 'desktop', icon: Monitor, label: 'Desktop' },
                        { id: 'tablet', icon: Tablet, label: 'Tablet' },
                        { id: 'mobile', icon: Smartphone, label: 'Mobile' },
                      ].map((dev) => {
                        const Icon = dev.icon;
                        return (
                          <button
                            key={dev.id}
                            type="button"
                            className={`device-btn ${devicePreview === dev.id ? 'is-active' : ''}`}
                            onClick={() => setDevicePreview(dev.id)}
                            aria-label={`Preview ${dev.label} layout`}
                          >
                            <Icon size={14} />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className={`device-frame frame-${devicePreview}`}>
                    <div className="device-wire-hero" />
                    <div className="device-wire-cols">
                      <span />
                      <span />
                      <span />
                    </div>
                  </div>
                </div>
              )}

              {activeService.id === 'full-stack-development' && (
                <div className="sandbox-fullstack">
                  <div className="sandbox-label font-mono">
                    <Database size={14} /> CUSTOM ARCHITECTURE FLOW (QUOTED SEPARATELY)
                  </div>
                  <div className="arch-nodes">
                    <div className="arch-node">
                      <Layers size={15} />
                      <span>Client App</span>
                    </div>
                    <span className="arch-arrow font-mono">⇄ API</span>
                    <div className="arch-node is-accent">
                      <Database size={15} />
                      <span>Database</span>
                    </div>
                    <span className="arch-arrow font-mono">→</span>
                    <div className="arch-node">
                      <Sparkles size={15} />
                      <span>Admin Panel</span>
                    </div>
                  </div>
                </div>
              )}

              {activeService.id === 'digital-solutions' && (
                <div className="sandbox-solutions">
                  <div className="sandbox-label font-mono">
                    <Sparkles size={14} /> PRACTICAL BUSINESS TOUCHPOINTS
                  </div>
                  <div className="solutions-pills-grid">
                    <span>Interactive Menus</span>
                    <span>WhatsApp Enquiry Flow</span>
                    <span>Google Maps Embed</span>
                    <span>Lead Capture Validation</span>
                    <span>Fast Mobile Navigation</span>
                    <span>On-Page SEO Basics</span>
                  </div>
                </div>
              )}
            </div>

            <div className="detail-deliverables">
              <h4 className="deliverables-heading font-mono">KEY DELIVERABLES</h4>
              <ul className="deliverables-list">
                {activeService.deliverables.map((item) => (
                  <li key={item}>
                    <Check size={15} className="deliverable-check" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="detail-panel-footer">
              <p className="detail-ideal-for">
                <strong>Best suited for:</strong> {activeService.idealFor}
              </p>
              <button
                type="button"
                className="btn btn-primary detail-cta"
                onClick={() => handleEnquireService(activeService.title)}
              >
                <span>Enquire About {activeService.title}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
