import { ArrowUpRight, Check, Info } from 'lucide-react';
import { PACKAGES_DATA, PRICING_NOTES } from '../data/studioData';
import MagneticButton from './MagneticButton';
import Reveal from './Reveal';
import './Packages.css';

export default function Packages({ onSelectPackage }) {
  const handleDiscuss = (pkg) => {
    if (onSelectPackage) {
      onSelectPackage(pkg);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="packages" className="packages-section grain-surface">
      <div className="container">
        <div className="packages-header">
          <Reveal>
            <span className="eyebrow packages-eyebrow">
              <span className="eyebrow-dot" />
              PACKAGES &amp; PRICING
            </span>
            <h2 className="packages-headline font-display">
              Transparent Starting{' '}
              <em className="font-serif-italic packages-italic">Packages.</em>
            </h2>
          </Reveal>

          <Reveal delay={90} className="packages-sub-col">
            <p>
              Thoughtfully structured website packages for businesses ready to
              launch or upgrade their online presence. All prices are starting
              prices and final quotations depend on project requirements.
            </p>
          </Reveal>
        </div>

        <div className="packages-grid">
          {PACKAGES_DATA.map((pkg, idx) => (
            <Reveal
              key={pkg.id}
              delay={idx * 100}
              variant="scale"
              className="package-reveal-wrap"
            >
              <article
                className={`package-card ${pkg.featured ? 'is-featured' : ''}`}
              >
                <div className="package-top">
                  <div className="package-badge-row">
                    <span className="package-name font-display">
                      {pkg.name}
                    </span>
                    <span
                      className={`package-tag font-mono ${pkg.featured ? 'is-featured-tag' : ''}`}
                    >
                      {pkg.badge}
                    </span>
                  </div>

                  <div className="package-price-block">
                    <span className="package-prefix font-mono">
                      {pkg.pricePrefix}
                    </span>
                    <strong className="package-price font-display">
                      {pkg.price}
                    </strong>
                  </div>

                  <p className="package-subtitle">{pkg.subtitle}</p>
                </div>

                <div className="package-divider" aria-hidden="true" />

                <div className="package-features-wrap">
                  <span className="package-includes-label font-mono">
                    INCLUDES
                  </span>
                  <ul className="package-features">
                    {pkg.features.map((feature) => (
                      <li key={feature}>
                        <Check
                          size={15}
                          className="package-check"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="package-footer">
                  <MagneticButton
                    type="button"
                    className={`btn package-cta ${
                      pkg.featured ? 'btn-primary' : 'btn-dark'
                    }`}
                    onClick={() => handleDiscuss(pkg)}
                    strength={0.18}
                  >
                    <span>Discuss This Package</span>
                    <ArrowUpRight size={17} aria-hidden="true" />
                  </MagneticButton>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        {/* Important Pricing Notes */}
        <Reveal delay={140}>
          <div className="pricing-notes-box">
            <div className="pricing-notes-head">
              <Info size={18} className="notes-icon" aria-hidden="true" />
              <h3 className="font-display">Important Pricing Notes</h3>
            </div>
            <ul className="pricing-notes-grid">
              {PRICING_NOTES.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
