/**
 * WEBSMITHS. Studio Configuration
 * Update contact placeholders, WhatsApp number, and form submission endpoint here.
 */

export const STUDIO_CONFIG = {
  brandName: 'WEBSMITHS.',
  tagline: 'Good Businesses Deserve Great Websites.',
  category: 'Website Design · Web Development · Digital Presence',
  footerLine: 'Designed with intention. Built with purpose.',
  copyrightYear: 2026,

  /**
   * Form submission endpoint (e.g., Formspree, Web3Forms, or custom API route).
   * Leave empty ('') when no backend service is connected; the UI will validate
   * inputs honestly and provide copy/draft actions without faking submission.
   */
  formEndpoint: '',

  /**
   * Configurable placeholders — replace with real studio contact details before launch.
   */
  contact: {
    emailPlaceholder: 'hello@your-studio-email.example',
    phonePlaceholder: '+91 00000 00000 (Placeholder)',
    whatsappNumber: '910000000000', // Digits only with country code, placeholder
    whatsappDisplay: '+91 00000 00000 (Placeholder)',
    locationLabel: 'Remote Studio · Serving Businesses Worldwide',
  },

  socials: [
    { label: 'Instagram', handle: '@websmiths.placeholder', href: '#contact', isPlaceholder: true },
    { label: 'Behance', handle: 'behance.net/websmiths-placeholder', href: '#contact', isPlaceholder: true },
    { label: 'LinkedIn', handle: 'linkedin.com/company/websmiths-placeholder', href: '#contact', isPlaceholder: true },
    { label: 'GitHub', handle: 'github.com/websmiths-placeholder', href: '#contact', isPlaceholder: true },
  ],
};
