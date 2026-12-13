import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Coffee,
  Compass,
  ExternalLink,
  Layers,
  Monitor,
  Smartphone,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import { WORK_PROJECTS } from '../data/studioData';
import Reveal from './Reveal';
import './Work.css';

export default function Work({ onSelectProjectConcept }) {
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalDevice, setModalDevice] = useState('desktop');
  const [asterCourse, setAsterCourse] = useState('evening');
  const [studioDiscipline, setStudioDiscipline] = useState('spaces');

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const handleOpenProject = (project) => {
    setModalDevice('desktop');
    setSelectedProject(project);
  };

  const handleBuildSimilar = (project) => {
    setSelectedProject(null);
    if (onSelectProjectConcept) {
      onSelectProjectConcept(project.name);
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="work" className="work-section grain-surface">
      <div className="container">
        <div className="work-header">
          <Reveal>
            <span className="eyebrow work-eyebrow">
              <span className="eyebrow-dot" />
              CONCEPT SHOWCASES
            </span>
            <h2 className="work-headline font-display">
              Selected{' '}
              <em className="font-serif-italic work-italic">Concept</em>{' '}
              Directions.
            </h2>
          </Reveal>

          <Reveal delay={100} className="work-header-note">
            <p>
              Every brand deserves its own visual universe. Explore three
              original concept websites created by WEBSMITHS to demonstrate
              range across hospitality, dining, and contemporary creative
              businesses.
            </p>
            <span className="work-disclosure font-mono">
              NOTE: ALL THREE SHOWCASES BELOW ARE FICTIONAL CONCEPT / DEMO PROJECTS
            </span>
          </Reveal>
        </div>

        {/* Immersive Distinct Showcases */}
        <div className="work-showcase-stack">
          {/* 01 — THE DAILY BREW (Cafe Website) */}
          <Reveal className="showcase-row showcase-cafe" variant="scale">
            <div className="showcase-mockup-col">
              <div className="cafe-mockup-stage">
                <div className="mockup-chrome font-mono">
                  <span className="chrome-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>thedailybrew.demo</span>
                  <span className="chrome-tag">CONCEPT PROJECT</span>
                </div>

                <div className="cafe-screen">
                  <div className="cafe-screen-top">
                    <span className="cafe-brand">
                      <Coffee size={15} /> THE DAILY BREW
                    </span>
                    <span className="font-mono cafe-menu-pill">ROASTERY &amp; BAKEHOUSE</span>
                  </div>

                  <div className="cafe-screen-grid">
                    <div className="cafe-copy-side">
                      <span className="font-mono cafe-mini-tag">SMALL BATCH · DAILY</span>
                      <h3 className="font-serif-italic cafe-screen-title">
                        Coffee, made memorable.
                      </h3>
                      <p>
                        Pour-overs, spiced cardamom buns, and sunlit tables
                        designed for unhurried mornings.
                      </p>
                      <span className="cafe-cta-pill font-mono">
                        Explore Brew Menu →
                      </span>
                    </div>

                    <div className="cafe-visual-side">
                      <div className="cafe-arch-card">
                        <span className="font-mono">SIGNATURE POUR</span>
                        <strong>Velvet Honey Cortado</strong>
                        <em>Double ristretto · Wildflower honey</em>
                      </div>
                      <div className="cafe-floating-badge font-mono">
                        OPEN DAILY · 07:30 – 22:00
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="showcase-info-col">
              <div className="showcase-meta-row">
                <span className="showcase-index font-mono">
                  {WORK_PROJECTS[0].index}
                </span>
                <span className="concept-pill font-mono">
                  {WORK_PROJECTS[0].label}
                </span>
                <span className="category-pill font-mono">
                  {WORK_PROJECTS[0].category}
                </span>
              </div>

              <h3 className="showcase-title font-display">
                {WORK_PROJECTS[0].name}
              </h3>
              <p className="showcase-desc">{WORK_PROJECTS[0].description}</p>

              <div className="tech-tags">
                {WORK_PROJECTS[0].technologies.map((tech) => (
                  <span key={tech} className="tech-tag font-mono">
                    {tech}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="btn btn-primary showcase-view-btn"
                onClick={() => handleOpenProject(WORK_PROJECTS[0])}
              >
                <span>View Project</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          {/* 02 — ASTER & OAK (Restaurant Website — Reversed Split & Botanical Gold Theme) */}
          <Reveal className="showcase-row showcase-restaurant is-reversed" variant="scale">
            <div className="showcase-mockup-col">
              <div className="restaurant-mockup-stage">
                <div className="mockup-chrome restaurant-chrome font-mono">
                  <span className="chrome-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>asterandoak.demo</span>
                  <span className="chrome-tag">DEMO WEBSITE</span>
                </div>

                <div className="restaurant-screen">
                  <div className="restaurant-nav-row">
                    <span className="restaurant-wordmark font-serif-italic">
                      Aster &amp; Oak
                    </span>
                    <div className="restaurant-course-tabs" role="tablist" aria-label="Aster and Oak menu preview">
                      {[
                        { id: 'evening', label: 'Evening' },
                        { id: 'tasting', label: 'Tasting' },
                        { id: 'cellar', label: 'Cellar' },
                      ].map((tab) => (
                        <button
                          key={tab.id}
                          type="button"
                          role="tab"
                          aria-selected={asterCourse === tab.id}
                          className={`course-tab font-mono ${asterCourse === tab.id ? 'is-active' : ''}`}
                          onClick={() => setAsterCourse(tab.id)}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="restaurant-split-body">
                    <div className="restaurant-arch-frame">
                      <UtensilsCrossed size={24} className="arch-icon" />
                      <span className="font-mono arch-caption">
                        WOOD-FIRED SEASONAL TABLE
                      </span>
                    </div>

                    <div className="restaurant-menu-preview">
                      <span className="font-mono restaurant-kicker">
                        SEASONAL HARVEST · DEMO MENU
                      </span>
                      <h3 className="font-serif-italic restaurant-title">
                        Fire, botanicals &amp; slow evening hospitality.
                      </h3>
                      <div className="restaurant-dish-line">
                        {asterCourse === 'evening' && (
                          <>
                            <strong>Charred Heirloom Leek &amp; Smoked Almond</strong>
                            <span>Brown butter emulsion · Crispy sage</span>
                          </>
                        )}
                        {asterCourse === 'tasting' && (
                          <>
                            <strong>Five-Course Hearth Progression</strong>
                            <span>Foraged greens · Wood-roasted roots · Fig tart</span>
                          </>
                        )}
                        {asterCourse === 'cellar' && (
                          <>
                            <strong>Botanical Infusions &amp; Zero-Proof Pairings</strong>
                            <span>Smoked rosemary tonic · Spiced orchard shrub</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="showcase-info-col">
              <div className="showcase-meta-row">
                <span className="showcase-index font-mono">
                  {WORK_PROJECTS[1].index}
                </span>
                <span className="concept-pill font-mono">
                  {WORK_PROJECTS[1].label}
                </span>
                <span className="category-pill font-mono">
                  {WORK_PROJECTS[1].category}
                </span>
              </div>

              <h3 className="showcase-title font-display">
                {WORK_PROJECTS[1].name}
              </h3>
              <p className="showcase-desc">{WORK_PROJECTS[1].description}</p>

              <div className="tech-tags">
                {WORK_PROJECTS[1].technologies.map((tech) => (
                  <span key={tech} className="tech-tag font-mono">
                    {tech}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="btn btn-primary showcase-view-btn"
                onClick={() => handleOpenProject(WORK_PROJECTS[1])}
              >
                <span>View Project</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          {/* 03 — STUDIO FORM (Creative Business Website — Swiss Brutalist Editorial Theme) */}
          <Reveal className="showcase-row showcase-studio" variant="scale">
            <div className="showcase-mockup-col">
              <div className="studio-mockup-stage">
                <div className="mockup-chrome studio-chrome font-mono">
                  <span className="chrome-dots" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>studioform.concept</span>
                  <span className="chrome-tag studio-tag">CONCEPT PROJECT</span>
                </div>

                <div className="studio-screen">
                  <div className="studio-top-strip">
                    <span className="studio-logo font-display">
                      STUDIO FORM<sup>®</sup>
                    </span>
                    <span className="font-mono studio-coords">
                      SPACES · OBJECTS · IDENTITY
                    </span>
                  </div>

                  <div className="studio-bento-preview">
                    <div className="studio-headline-block">
                      <h3 className="font-display studio-screen-h3">
                        Form follows <span>clarity.</span>
                      </h3>
                      <div className="studio-discipline-tabs">
                        {['spaces', 'objects', 'exhibitions'].map((item) => (
                          <button
                            key={item}
                            type="button"
                            className={`discipline-pill font-mono ${studioDiscipline === item ? 'is-active' : ''}`}
                            onClick={() => setStudioDiscipline(item)}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="studio-spec-block">
                      <div className="spec-block-head font-mono">
                        <Compass size={14} />
                        <span>ACTIVE ARCHIVE: {studioDiscipline.toUpperCase()}</span>
                      </div>
                      <p className="spec-block-copy">
                        {studioDiscipline === 'spaces' &&
                          'Minimalist flagship retail interiors crafted in raw limestone, brushed aluminium, and diffused daylight.'}
                        {studioDiscipline === 'objects' &&
                          'Limited-edition tactile furniture and sculptural lighting pieces engineered for enduring calm.'}
                        {studioDiscipline === 'exhibitions' &&
                          'Spatial storytelling and modular pavilion systems built for contemporary design galleries.'}
                      </p>
                      <div className="spec-block-foot font-mono">
                        <span>INDEX 2026</span>
                        <span className="spec-vermilion">CONCEPT SHOWCASE ↗</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="showcase-info-col">
              <div className="showcase-meta-row">
                <span className="showcase-index font-mono">
                  {WORK_PROJECTS[2].index}
                </span>
                <span className="concept-pill font-mono">
                  {WORK_PROJECTS[2].label}
                </span>
                <span className="category-pill font-mono">
                  {WORK_PROJECTS[2].category}
                </span>
              </div>

              <h3 className="showcase-title font-display">
                {WORK_PROJECTS[2].name}
              </h3>
              <p className="showcase-desc">{WORK_PROJECTS[2].description}</p>

              <div className="tech-tags">
                {WORK_PROJECTS[2].technologies.map((tech) => (
                  <span key={tech} className="tech-tag font-mono">
                    {tech}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="btn btn-primary showcase-view-btn"
                onClick={() => handleOpenProject(WORK_PROJECTS[2])}
              >
                <span>View Project</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Interactive Concept Inspection Modal */}
      {selectedProject && (
        <div
          className="project-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="project-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <div className="modal-badges">
                  <span className="concept-pill font-mono">
                    {selectedProject.label}
                  </span>
                  <span className="category-pill font-mono">
                    {selectedProject.category}
                  </span>
                </div>
                <h3 id="modal-project-title" className="modal-title font-display">
                  {selectedProject.name}
                </h3>
              </div>

              <button
                type="button"
                className="modal-close-btn"
                aria-label="Close project preview"
                onClick={() => setSelectedProject(null)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="modal-controls-bar">
              <span className="font-mono modal-note">
                INTERACTIVE CONCEPT PREVIEW · FICTIONAL BRAND DEMO
              </span>
              <div className="modal-viewport-switch">
                <button
                  type="button"
                  className={`viewport-btn font-mono ${modalDevice === 'desktop' ? 'is-active' : ''}`}
                  onClick={() => setModalDevice('desktop')}
                >
                  <Monitor size={14} /> Desktop
                </button>
                <button
                  type="button"
                  className={`viewport-btn font-mono ${modalDevice === 'mobile' ? 'is-active' : ''}`}
                  onClick={() => setModalDevice('mobile')}
                >
                  <Smartphone size={14} /> Mobile
                </button>
              </div>
            </div>

            <div className={`modal-preview-frame viewport-${modalDevice}`}>
              <div
                className={`modal-simulated-site theme-${selectedProject.themeKey}`}
              >
                <div className="sim-top font-mono">
                  <span>{selectedProject.name.toUpperCase()}</span>
                  <span>{selectedProject.label.toUpperCase()}</span>
                </div>
                <h4 className="sim-headline font-serif-italic">
                  {selectedProject.tagline}
                </h4>
                <p className="sim-body">{selectedProject.description}</p>
                <div className="sim-highlights">
                  {selectedProject.highlights.map((h) => (
                    <div key={h} className="sim-highlight-item">
                      <Layers size={14} />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="modal-footer-meta">
              <div className="modal-palette">
                <span className="font-mono palette-label">CONCEPT PALETTE</span>
                <div className="palette-dots">
                  {selectedProject.palette.map((color) => (
                    <span
                      key={color}
                      className="palette-dot"
                      style={{ background: color }}
                      title={color}
                    />
                  ))}
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                onClick={() => handleBuildSimilar(selectedProject)}
              >
                <span>Build Something Like This</span>
                <ExternalLink size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
