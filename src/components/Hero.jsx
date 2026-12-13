import { useState } from 'react';
import { ArrowDown, ArrowUpRight, Coffee, MapPin, Sparkles } from 'lucide-react';
import { useMotionPreferences } from '../hooks/useMotion';
import MagneticButton from './MagneticButton';
import './Hero.css';

const BREW_TABS = {
  espresso: {
    label: 'Single Origin',
    item: 'Coorg Estate Pour-Over',
    price: '₹240',
    notes: 'Roasted hazelnut · Dark cacao · Wildflower honey',
  },
  cold: {
    label: 'Cold Brew',
    item: 'Velvet Orange Cold Steep',
    price: '₹270',
    notes: '18-hour slow steep · Candied orange peel · Smooth finish',
  },
  bakery: {
    label: 'Bakery',
    item: 'Brown-Butter Cardamom Bun',
    price: '₹190',
    notes: 'Baked hourly · Stone-milled flour · Caramelised crust',
  },
};

export default function Hero() {
  const [activeBrew, setActiveBrew] = useState('espresso');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const { prefersReduced, isTouchOrSmall } = useMotionPreferences();

  const handleStageMove = (e) => {
    if (prefersReduced || isTouchOrSmall) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: py * -6, y: px * 7 });
  };

  const handleStageLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const activeData = BREW_TABS[activeBrew];

  return (
    <section id="home" className="hero grain-surface">
      {/* Ambient abstract morphing shapes */}
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
        <div className="hero-grid-lines" />
        <div className="hero-watermark font-display">WEBSMITHS.</div>
      </div>

      <div className="container hero-container">
        <div className="hero-layout">
          {/* Left Column: Kinetic Typography & Narrative */}
          <div className="hero-copy">
            <div className="hero-eyebrow-row">
              <span className="eyebrow hero-service-label">
                <span className="eyebrow-dot hero-live-dot" />
                DESIGN · DEVELOP · DELIVER
              </span>
              <span className="hero-category-pill font-mono">
                Website Design · Web Dev · Digital Presence
              </span>
            </div>

            <h1 className="hero-headline font-display">
              <span className="hero-line-mask">
                <span className="hero-line" style={{ '--line-delay': '60ms' }}>
                  Good Businesses
                </span>
              </span>
              <span className="hero-line-mask">
                <span className="hero-line" style={{ '--line-delay': '180ms' }}>
                  Deserve{' '}
                  <em className="font-serif-italic hero-italic-accent">Great</em>
                </span>
              </span>
              <span className="hero-line-mask">
                <span className="hero-line" style={{ '--line-delay': '300ms' }}>
                  Websites<span className="hero-period">.</span>
                </span>
              </span>
            </h1>

            <p className="hero-subcopy">
              We turn ambitious ideas into beautiful digital experiences that
              help businesses stand out, connect with customers and grow.
            </p>

            <div className="hero-cta-group">
              <MagneticButton href="#contact" className="btn btn-primary hero-btn-primary">
                <span>Let&apos;s Build Yours</span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </MagneticButton>

              <MagneticButton
                href="#work"
                className="btn btn-secondary-dark hero-btn-secondary"
                strength={0.18}
              >
                <span>Explore Our Work</span>
                <ArrowDown size={17} aria-hidden="true" />
              </MagneticButton>
            </div>

            <div className="hero-studio-metrics">
              <div className="hero-metric">
                <span className="hero-metric-tag font-mono">BUILT FOR</span>
                <span className="hero-metric-val">
                  Cafes, Restaurants, Startups &amp; Growing Brands
                </span>
              </div>
              <div className="hero-metric-divider" aria-hidden="true" />
              <div className="hero-metric">
                <span className="hero-metric-tag font-mono">APPROACH</span>
                <span className="hero-metric-val">
                  Editorial Craft · Responsive Code · Real Outcomes
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Typography-led Motion Graphic & Layered Mockup Preview */}
          <div
            className="hero-stage"
            onMouseMove={handleStageMove}
            onMouseLeave={handleStageLeave}
          >
            {/* Floating UI Chip Top-Left */}
            <div className="hero-float-chip hero-chip-tokens" aria-hidden="true">
              <Sparkles size={14} className="chip-icon" />
              <span className="font-mono">ART DIRECTION</span>
              <div className="swatch-dots">
                <span style={{ background: '#24151E' }} />
                <span style={{ background: '#D77D70' }} />
                <span style={{ background: '#F0C9B5' }} />
                <span style={{ background: '#F7EDE3' }} />
              </div>
            </div>

            {/* Layered Tilting Mockup Wrapper */}
            <div
              className="hero-mockup-wrap"
              style={{
                transform: `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
              }}
            >
              {/* Back Offset Editorial Card */}
              <div className="hero-mockup-backplate" aria-hidden="true">
                <span className="font-mono">RESPONSIVE BREAKPOINTS · 60FPS MOTION</span>
              </div>

              {/* Main Preview Window: The Daily Brew (Concept / Demo Project) */}
              <div className="daily-brew-window">
                <div className="mockup-browser-bar">
                  <div className="browser-dots" aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </div>
                  <div className="browser-url font-mono">
                    thedailybrew.concept-demo
                  </div>
                  <span className="concept-badge font-mono">
                    Concept / Demo Project
                  </span>
                </div>

                <div className="daily-brew-canvas">
                  <div className="brew-top-nav">
                    <span className="brew-brand">
                      <Coffee size={15} aria-hidden="true" />
                      THE DAILY BREW
                    </span>
                    <span className="brew-hours font-mono">OPEN 07:30 – 22:00</span>
                  </div>

                  <div className="brew-hero-content">
                    <span className="brew-kicker font-mono">
                      SMALL-BATCH ROASTERY · NEIGHBOURHOOD CAFE
                    </span>
                    <h2 className="brew-headline font-serif-italic">
                      Coffee, made memorable.
                    </h2>
                    <p className="brew-copy">
                      Slow-roasted single origins, warm sourdough bakes, and
                      unhurried mornings designed for your neighbourhood ritual.
                    </p>
                  </div>

                  {/* Interactive Demo Menu Switcher */}
                  <div className="brew-interactive-box">
                    <div className="brew-tabs" role="tablist" aria-label="Daily Brew sample menu">
                      {Object.entries(BREW_TABS).map(([key, item]) => (
                        <button
                          key={key}
                          type="button"
                          role="tab"
                          aria-selected={activeBrew === key}
                          className={`brew-tab font-mono ${activeBrew === key ? 'is-active' : ''}`}
                          onClick={() => setActiveBrew(key)}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>

                    <div className="brew-menu-card" role="tabpanel">
                      <div className="brew-menu-top">
                        <strong>{activeData.item}</strong>
                        <span className="brew-price font-mono">{activeData.price}</span>
                      </div>
                      <p className="brew-notes">{activeData.notes}</p>
                    </div>
                  </div>

                  <div className="brew-footer-bar">
                    <span className="brew-loc">
                      <MapPin size={13} aria-hidden="true" />
                      Concept Preview · Interactive Cafe Layout
                    </span>
                    <a href="#work" className="brew-inspect-link font-mono">
                      Inspect Concept ↗
                    </a>
                  </div>
                </div>
              </div>

              {/* Floating Mobile Accent Card */}
              <div className="hero-mobile-peek">
                <div className="mobile-peek-notch" aria-hidden="true" />
                <span className="font-mono mobile-peek-tag">MOBILE VIEW</span>
                <p className="mobile-peek-title font-serif-italic">
                  Coffee, made memorable.
                </p>
                <div className="mobile-peek-bars" aria-hidden="true">
                  <span />
                  <span />
                </div>
                <span className="mobile-peek-cta font-mono">Order Ahead →</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Ticker Strip */}
      <div className="hero-marquee" aria-hidden="true">
        <div className="hero-marquee-track font-display">
          <span>WEBSITE DESIGN</span>
          <span className="marquee-sep">✦</span>
          <span>FRONTEND DEVELOPMENT</span>
          <span className="marquee-sep">✦</span>
          <span>FULL-STACK SOLUTIONS</span>
          <span className="marquee-sep">✦</span>
          <span>CAFES &amp; RESTAURANTS</span>
          <span className="marquee-sep">✦</span>
          <span>GROWING BRANDS</span>
          <span className="marquee-sep">✦</span>
          <span>WEBSITE DESIGN</span>
          <span className="marquee-sep">✦</span>
          <span>FRONTEND DEVELOPMENT</span>
          <span className="marquee-sep">✦</span>
          <span>FULL-STACK SOLUTIONS</span>
          <span className="marquee-sep">✦</span>
          <span>CAFES &amp; RESTAURANTS</span>
          <span className="marquee-sep">✦</span>
          <span>GROWING BRANDS</span>
          <span className="marquee-sep">✦</span>
        </div>
      </div>
    </section>
  );
}
