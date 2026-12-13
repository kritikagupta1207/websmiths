import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { SERVICE_FORM_OPTIONS } from '../data/studioData';
import MagneticButton from './MagneticButton';
import Reveal from './Reveal';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  businessName: '',
  email: '',
  phone: '',
  businessType: '',
  serviceRequired: '',
  projectDetails: '',
};

function validateFields(values) {
  const errors = {};

  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!values.businessName.trim()) {
    errors.businessName = 'Please enter your business or brand name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailRegex.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address (e.g., name@domain.com).';
  }

  const digits = values.phone.replace(/\D/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter a phone or WhatsApp number.';
  } else if (digits.length < 7 || digits.length > 15) {
    errors.phone = 'Please enter a valid phone/WhatsApp number (7–15 digits).';
  }

  if (!values.businessType.trim()) {
    errors.businessType = 'Please specify your type of business (e.g., Cafe, Startup).';
  }

  if (!values.serviceRequired) {
    errors.serviceRequired = 'Please select the service you are looking for.';
  }

  if (!values.projectDetails.trim() || values.projectDetails.trim().length < 15) {
    errors.projectDetails =
      'Please share a brief overview of your project (at least 15 characters).';
  }

  return errors;
}

export default function Contact({ prefillContext, onClearPrefill }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submissionState, setSubmissionState] = useState('idle'); // idle | submitting | preview_ready | submitted | error
  const [submitErrorMsg, setSubmitErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!prefillContext) return;
    setForm((prev) => ({
      ...prev,
      serviceRequired: prefillContext.service || prev.serviceRequired,
      projectDetails: prefillContext.note
        ? prev.projectDetails
          ? prev.projectDetails
          : prefillContext.note
        : prev.projectDetails,
    }));
  }, [prefillContext]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const next = { ...form, [name]: value };
    setForm(next);
    if (touched[name]) {
      const nextErrors = validateFields(next);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
    }
    if (submissionState !== 'idle') {
      setSubmissionState('idle');
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateFields(form);
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
  };

  const buildSummaryText = () => {
    return [
      `WEBSMITHS. Project Enquiry`,
      `----------------------------`,
      `Name: ${form.name.trim()}`,
      `Business Name: ${form.businessName.trim()}`,
      `Email: ${form.email.trim()}`,
      `Phone / WhatsApp: ${form.phone.trim()}`,
      `Type of Business: ${form.businessType.trim()}`,
      `Service Required: ${form.serviceRequired}`,
      prefillContext?.label ? `Reference Context: ${prefillContext.label}` : null,
      `Project Details:\n${form.projectDetails.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const allTouched = Object.keys(INITIAL_FORM).reduce(
      (acc, k) => ({ ...acc, [k]: true }),
      {}
    );
    setTouched(allTouched);

    const validationErrors = validateFields(form);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Check whether a real form backend endpoint is configured
    if (!STUDIO_CONFIG.formEndpoint) {
      // Honest state: never fake a submission when no endpoint is connected
      setSubmissionState('preview_ready');
      return;
    }

    try {
      setSubmissionState('submitting');
      setSubmitErrorMsg('');
      const response = await fetch(STUDIO_CONFIG.formEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          ...form,
          context: prefillContext?.label || '',
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      setSubmissionState('submitted');
      setForm(INITIAL_FORM);
      setTouched({});
    } catch (err) {
      setSubmissionState('error');
      setSubmitErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to reach the configured form endpoint.'
      );
    }
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const whatsappDirectUrl = `https://wa.me/${STUDIO_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    form.name.trim()
      ? buildSummaryText()
      : 'Hi WEBSMITHS., I would like to discuss a website project for my business.'
  )}`;

  const mailtoDraftUrl = `mailto:${STUDIO_CONFIG.contact.emailPlaceholder}?subject=${encodeURIComponent(
    `Website Enquiry — ${form.businessName.trim() || 'New Project'}`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  return (
    <section id="contact" className="contact-section grain-surface">
      <div className="container">
        <div className="contact-grid">
          {/* Left Narrative & Direct Contact Placeholders */}
          <div className="contact-info-col">
            <Reveal>
              <span className="eyebrow contact-eyebrow">
                <span className="eyebrow-dot" />
                START A PROJECT
              </span>
              <h2 className="contact-headline font-display">
                Have a Business?{' '}
                <em className="font-serif-italic contact-italic">
                  Let&apos;s Build
                </em>{' '}
                Something Great.
              </h2>
              <p className="contact-supporting">
                Tell us what you&apos;re building, and let&apos;s explore how
                the right digital experience can help your business grow.
              </p>
            </Reveal>

            <Reveal delay={100}>
              <div className="contact-whatsapp-card">
                <div className="wa-card-top">
                  <span className="font-mono wa-tag">
                    DIRECT CONVERSATION · CONFIGURABLE PLACEHOLDER
                  </span>
                  <h3>Prefer WhatsApp?</h3>
                  <p>
                    Start a quick conversation directly using the configurable
                    studio WhatsApp placeholder below.
                  </p>
                </div>

                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary wa-cta-btn"
                >
                  <MessageCircle size={18} aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>

                <span className="font-mono wa-placeholder-num">
                  Configured Number: {STUDIO_CONFIG.contact.whatsappDisplay}
                </span>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="contact-placeholders-list">
                <div className="placeholder-row">
                  <Mail size={16} className="placeholder-icon" aria-hidden="true" />
                  <div>
                    <span className="font-mono placeholder-label">
                      STUDIO EMAIL (PLACEHOLDER)
                    </span>
                    <span className="placeholder-value">
                      {STUDIO_CONFIG.contact.emailPlaceholder}
                    </span>
                  </div>
                </div>

                <div className="placeholder-row">
                  <Phone size={16} className="placeholder-icon" aria-hidden="true" />
                  <div>
                    <span className="font-mono placeholder-label">
                      PHONE / WHATSAPP (PLACEHOLDER)
                    </span>
                    <span className="placeholder-value">
                      {STUDIO_CONFIG.contact.phonePlaceholder}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Form Canvas */}
          <Reveal delay={120} variant="scale">
            <div className="contact-form-card">
              <div className="form-card-header">
                <span className="font-mono form-kicker">PROJECT ENQUIRY BRIEF</span>
                {prefillContext?.label && (
                  <div className="prefill-chip font-mono">
                    <span>Selected: {prefillContext.label}</span>
                    <button
                      type="button"
                      onClick={onClearPrefill}
                      aria-label="Clear selected context"
                    >
                      <X size={13} />
                    </button>
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmit} noValidate className="enquiry-form">
                <div className="form-row-two">
                  <div className="field-group">
                    <label htmlFor="field-name">
                      Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="field-name"
                      name="name"
                      type="text"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'err-name' : undefined}
                    />
                    {errors.name && (
                      <span id="err-name" className="field-error" role="alert">
                        {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="field-group">
                    <label htmlFor="field-businessName">
                      Business name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="field-businessName"
                      name="businessName"
                      type="text"
                      placeholder="e.g., The Daily Brew"
                      value={form.businessName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.businessName)}
                      aria-describedby={
                        errors.businessName ? 'err-businessName' : undefined
                      }
                    />
                    {errors.businessName && (
                      <span
                        id="err-businessName"
                        className="field-error"
                        role="alert"
                      >
                        {errors.businessName}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-row-two">
                  <div className="field-group">
                    <label htmlFor="field-email">
                      Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="field-email"
                      name="email"
                      type="email"
                      placeholder="you@yourbusiness.com"
                      value={form.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'err-email' : undefined}
                    />
                    {errors.email && (
                      <span id="err-email" className="field-error" role="alert">
                        {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="field-group">
                    <label htmlFor="field-phone">
                      Phone / WhatsApp <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="field-phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 98XXX XXXXX"
                      value={form.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'err-phone' : undefined}
                    />
                    {errors.phone && (
                      <span id="err-phone" className="field-error" role="alert">
                        {errors.phone}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-row-two">
                  <div className="field-group">
                    <label htmlFor="field-businessType">
                      Type of business <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="field-businessType"
                      name="businessType"
                      type="text"
                      placeholder="Cafe, Restaurant, Startup, Studio..."
                      value={form.businessType}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.businessType)}
                      aria-describedby={
                        errors.businessType ? 'err-businessType' : undefined
                      }
                    />
                    {errors.businessType && (
                      <span
                        id="err-businessType"
                        className="field-error"
                        role="alert"
                      >
                        {errors.businessType}
                      </span>
                    )}
                  </div>

                  <div className="field-group">
                    <label htmlFor="field-serviceRequired">
                      Service required <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="field-serviceRequired"
                      name="serviceRequired"
                      value={form.serviceRequired}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      aria-invalid={Boolean(errors.serviceRequired)}
                      aria-describedby={
                        errors.serviceRequired ? 'err-serviceRequired' : undefined
                      }
                    >
                      <option value="">Select a service...</option>
                      {SERVICE_FORM_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.serviceRequired && (
                      <span
                        id="err-serviceRequired"
                        className="field-error"
                        role="alert"
                      >
                        {errors.serviceRequired}
                      </span>
                    )}
                  </div>
                </div>

                <div className="field-group">
                  <label htmlFor="field-projectDetails">
                    Project details <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="field-projectDetails"
                    name="projectDetails"
                    rows={4}
                    placeholder="Share your goals, pages or features needed, timeline, or any reference websites you like..."
                    value={form.projectDetails}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.projectDetails)}
                    aria-describedby={
                      errors.projectDetails ? 'err-projectDetails' : undefined
                    }
                  />
                  {errors.projectDetails && (
                    <span
                      id="err-projectDetails"
                      className="field-error"
                      role="alert"
                    >
                      {errors.projectDetails}
                    </span>
                  )}
                </div>

                {/* Honest Form Feedback States */}
                {submissionState === 'preview_ready' && (
                  <div className="form-notice is-preview" role="status">
                    <div className="notice-title-row">
                      <AlertCircle size={18} aria-hidden="true" />
                      <strong>
                        Validation Passed — No Form Backend Connected Yet
                      </strong>
                    </div>
                    <p>
                      This site does not have an active form endpoint configured
                      in <code>STUDIO_CONFIG.formEndpoint</code>, so your
                      enquiry has <strong>not</strong> been transmitted to a
                      server. Connect a form handler (such as Formspree or a
                      custom API) before launch, or use one of the actions
                      below with your validated brief:
                    </p>
                    <div className="notice-actions">
                      <button
                        type="button"
                        className="btn-notice"
                        onClick={handleCopySummary}
                      >
                        {copied ? <Check size={14} /> : <Copy size={14} />}
                        <span>
                          {copied ? 'Copied Brief!' : 'Copy Enquiry Brief'}
                        </span>
                      </button>
                      <a
                        href={whatsappDirectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-notice"
                      >
                        <MessageCircle size={14} />
                        <span>Open WhatsApp Draft</span>
                      </a>
                      <a href={mailtoDraftUrl} className="btn-notice">
                        <Mail size={14} />
                        <span>Open Email Draft</span>
                      </a>
                    </div>
                  </div>
                )}

                {submissionState === 'submitted' && (
                  <div className="form-notice is-success" role="status">
                    <div className="notice-title-row">
                      <Check size={18} aria-hidden="true" />
                      <strong>Enquiry Sent</strong>
                    </div>
                    <p>
                      Your project brief was delivered to the configured
                      endpoint.
                    </p>
                  </div>
                )}

                {submissionState === 'error' && (
                  <div className="form-notice is-error" role="alert">
                    <div className="notice-title-row">
                      <AlertCircle size={18} aria-hidden="true" />
                      <strong>Submission Error</strong>
                    </div>
                    <p>{submitErrorMsg}</p>
                  </div>
                )}

                <div className="form-submit-row">
                  <MagneticButton
                    type="submit"
                    className="btn btn-dark form-submit-btn"
                    disabled={submissionState === 'submitting'}
                    strength={0.16}
                  >
                    <span>
                      {submissionState === 'submitting'
                        ? 'Sending...'
                        : "Let's Talk"}
                    </span>
                    <ArrowUpRight size={18} aria-hidden="true" />
                  </MagneticButton>
                  <span className="form-footnote font-mono">
                    ALL FIELDS VALIDATED · READY FOR FORM ENDPOINT HOOKUP
                  </span>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
