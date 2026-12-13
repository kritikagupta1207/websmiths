import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_PILLARS } from '../data/studioData';
import Reveal from './Reveal';
import './About.css';

export default function About() {
  const [activePillar, setActivePillar] = useState(0);

  return (
    <section id="about" className="about-section grain-surface">
      <div className="container">
        <div className="about-header-grid">
          <Reveal className="about-eyebrow-col">
            <span className="eyebrow about-eyebrow">
              <span className="eyebrow-dot" />
              ABOUT THE STUDIO
            </span>
            <div className="about-index-stamp font-mono">
              EST. CRAFT-FIRST
              <br />
              WEB STUDIO
            </div>
          </Reveal>

          <Reveal className="about-title-col" delay={80}>
            <h2 className="about-headline font-display">
              We Build Digital Experiences That{' '}
              <em className="font-serif-italic about-italic">Mean Business.</em>
            </h2>
            <p className="about-description">
              WEBSMITHS is a creative web design and development studio focused
              on helping businesses build a stronger online presence. From
              visually engaging websites to custom digital solutions, we combine
              thoughtful design with functional development to create
              experiences that work beautifully.
            </p>
          </Reveal>
        </div>

        {/* Interactive Sculptural Editorial Layout — NOT generic 3 equal cards */}
        <div className="about-editorial-stage">
          <div className="about-pillars-list">
            {ABOUT_PILLARS.map((pillar, idx) => {
              const isSelected = activePillar === idx;
              return (
                <Reveal key={pillar.index} delay={idx * 90}>
                  <button
                    type="button"
                    className={`about-pillar-row ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => setActivePillar(idx)}
                    onMouseEnter={() => setActivePillar(idx)}
                    aria-expanded={isSelected}
                  >
                    <div className="pillar-row-top">
                      <span className="pillar-num font-mono">{pillar.index}</span>
                      <div className="pillar-titles">
                        <h3 className="pillar-title font-display">
                          {pillar.title}
                        </h3>
                        <span className="pillar-sub">{pillar.headline}</span>
                      </div>
                      <span className="pillar-indicator" aria-hidden="true">
                        <ArrowUpRight size={18} />
                      </span>
                    </div>

                    <div className="pillar-body">
                      <p>{pillar.description}</p>
                      <span className="pillar-detail font-mono">
                        {pillar.detail}
                      </span>
                    </div>
                  </button>
                </Reveal>
              );
            })}
          </div>

          {/* Right Dynamic Editorial Canvas */}
          <Reveal className="about-visual-panel" variant="scale" delay={140}>
            <div
              className={`about-art-card accent-${ABOUT_PILLARS[activePillar].accent}`}
            >
              <div className="art-card-shapes" aria-hidden="true">
                <div className="art-ring" />
                <div className="art-blob" />
              </div>

              <div className="art-card-top">
                <span className="font-mono art-card-tag">
                  PILLAR {ABOUT_PILLARS[activePillar].index} / 03
                </span>
                <span className="art-pill-badge font-mono">
                  STUDIO PRINCIPLE
                </span>
              </div>

              <div className="art-card-center">
                <span className="art-big-num font-display">
                  {ABOUT_PILLARS[activePillar].index}
                </span>
                <h3 className="art-card-title font-display">
                  {ABOUT_PILLARS[activePillar].title}
                </h3>
                <p className="art-card-quote font-serif-italic">
                  &ldquo;{ABOUT_PILLARS[activePillar].headline}&rdquo;
                </p>
                <p className="art-card-desc">
                  {ABOUT_PILLARS[activePillar].description}
                </p>
              </div>

              <div className="art-card-footer">
                <span className="font-mono">
                  {ABOUT_PILLARS[activePillar].detail}
                </span>
                <a href="#services" className="art-card-link">
                  Explore Capabilities ↗
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
