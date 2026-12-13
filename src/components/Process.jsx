import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROCESS_STAGES } from '../data/studioData';
import Reveal from './Reveal';
import './Process.css';

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);
  const current = PROCESS_STAGES[activeStep];

  return (
    <section id="process" className="process-section grain-surface">
      <div className="container">
        <div className="process-header">
          <Reveal>
            <span className="eyebrow process-eyebrow">
              <span className="eyebrow-dot" />
              OUR PROCESS
            </span>
            <h2 className="process-headline font-display">
              From First Conversation to{' '}
              <em className="font-serif-italic process-italic">
                Live Website.
              </em>
            </h2>
          </Reveal>

          <Reveal delay={90} className="process-counter-wrap">
            <span className="font-mono process-progress-text">
              STAGE {current.step} OF 05
            </span>
            <div className="process-rail" aria-hidden="true">
              <div
                className="process-rail-fill"
                style={{ width: `${((activeStep + 1) / PROCESS_STAGES.length) * 100}%` }}
              />
            </div>
          </Reveal>
        </div>

        {/* Horizontal Interactive 5-Stage Steps */}
        <div className="process-horizontal-track" role="tablist" aria-label="Studio process stages">
          {PROCESS_STAGES.map((stage, idx) => {
            const isActive = idx === activeStep;
            const isCompleted = idx < activeStep;
            return (
              <Reveal key={stage.step} delay={idx * 70}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`process-step-card ${isActive ? 'is-active' : ''} ${isCompleted ? 'is-completed' : ''}`}
                  onClick={() => setActiveStep(idx)}
                >
                  <div className="step-card-top">
                    <span className="step-num font-mono">{stage.step}</span>
                    <span className="step-dot" aria-hidden="true" />
                  </div>
                  <h3 className="step-title font-display">{stage.title}</h3>
                  <span className="step-short font-mono">{stage.shortLine}</span>
                  <p className="step-desc">{stage.description}</p>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Active Stage Outcome Readout */}
        <Reveal delay={120}>
          <div className="process-spotlight-bar" role="tabpanel">
            <div className="spotlight-left">
              <span className="font-mono spotlight-label">
                STAGE {current.step} OUTCOME — {current.title.toUpperCase()}
              </span>
              <p className="spotlight-outcome">{current.outcome}</p>
            </div>

            <div className="spotlight-actions">
              <button
                type="button"
                className="spotlight-next-btn font-mono"
                onClick={() =>
                  setActiveStep((prev) => (prev + 1) % PROCESS_STAGES.length)
                }
              >
                <span>
                  Next: {PROCESS_STAGES[(activeStep + 1) % PROCESS_STAGES.length].title}
                </span>
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
