export const NAV_LINKS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'packages', label: 'Packages', href: '#packages' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const ABOUT_PILLARS = [
  {
    index: '01',
    title: 'Our Approach',
    headline: 'Every business carries its own rhythm.',
    description:
      'Every business has a different story. We create websites that reflect its identity and connect with its audience.',
    accent: 'coral',
    detail: 'Brand-first visual direction · Zero cookie-cutter templates',
  },
  {
    index: '02',
    title: 'Our Focus',
    headline: 'Craft meets dependable engineering.',
    description:
      'Thoughtful design, responsive development, smooth user experiences and reliable functionality.',
    accent: 'burgundy',
    detail: 'Fluid breakpoints · Intentional motion · Clean semantic code',
  },
  {
    index: '03',
    title: 'Our Goal',
    headline: 'Studio-grade digital craft, made accessible.',
    description:
      'Making professional digital experiences accessible to growing businesses.',
    accent: 'peach',
    detail: 'Transparent pricing · Scalable foundations for future growth',
  },
];

export const SERVICES_DATA = [
  {
    id: 'website-design',
    index: '01',
    tier: 'Standard & Custom',
    tierType: 'design',
    title: 'Website Design',
    shortTag: 'Visual Direction & UI',
    summary:
      'Custom visual direction and layouts that reflect a business’s identity.',
    details:
      'We shape colour systems, expressive typography pairings, editorial layouts, and high-converting user journeys tailored specifically for cafes, restaurants, studios, and ambitious growing brands.',
    deliverables: [
      'Bespoke art direction & palette systems',
      'Typography-led layout architecture',
      'Mobile-first interface prototyping',
      'Interactive states & micro-motion specs',
    ],
    idealFor: 'Businesses needing a distinctive identity online instead of a generic template.',
  },
  {
    id: 'frontend-development',
    index: '02',
    tier: 'Standard Website Scope',
    tierType: 'standard',
    title: 'Frontend Development',
    shortTag: 'Responsive & Interactive',
    summary:
      'Responsive, interactive and user-friendly websites built for different devices and screen sizes.',
    details:
      'Pixel-faithful frontend engineering using modern web standards, fluid responsive grids, accessible navigation, fast loading performance, and smooth scroll-triggered interactions.',
    deliverables: [
      'Responsive desktop, tablet & mobile layouts',
      'Smooth transitions & reduced-motion support',
      'Semantic HTML & on-page SEO foundations',
      'Cross-browser & device verification',
    ],
    idealFor: 'Static showcase sites, Launch, Elevate, and Signature website packages.',
  },
  {
    id: 'full-stack-development',
    index: '03',
    tier: 'Custom Full-Stack Scope',
    tierType: 'custom',
    title: 'Full-Stack Development',
    shortTag: 'Backend, Databases & Systems',
    summary:
      'Custom web applications with backend functionality, databases and management systems.',
    details:
      'When your business outgrows static pages, we architect custom server logic, structured databases, authentication, admin dashboards, and tailored operational workflows.',
    deliverables: [
      'Custom REST/API backend architecture',
      'Database design & secure data persistence',
      'Admin dashboards & content management',
      'Booking, order & workflow integrations',
    ],
    idealFor: 'Quoted separately from static packages — tailored to bespoke operational requirements.',
  },
  {
    id: 'digital-solutions',
    index: '04',
    tier: 'Business Enablement',
    tierType: 'custom',
    title: 'Digital Solutions',
    shortTag: 'Practical Customer & Ops Tools',
    summary:
      'Business-focused features and tools designed to simplify online operations and customer interactions.',
    details:
      'From interactive digital menus and WhatsApp enquiry routing to lightweight calculators, reservation flows, and custom customer touchpoints that turn website visitors into real conversations.',
    deliverables: [
      'Interactive menus & service configurators',
      'WhatsApp & enquiry routing workflows',
      'Google Maps & local discovery setup',
      'Custom integrations as your business scales',
    ],
    idealFor: 'Cafes, restaurants, and service brands streamlining how customers reach and book them.',
  },
];

export const PACKAGES_DATA = [
  {
    id: 'launch',
    name: 'LAUNCH',
    price: '₹5,000+',
    pricePrefix: 'Starting at',
    subtitle: 'For businesses looking to establish their online presence.',
    featured: false,
    badge: 'Essential Presence',
    suggestedService: 'Frontend Development',
    features: [
      'Single-page website',
      'Custom visual design',
      'Business introduction',
      'Menu/services section',
      'Contact and location information',
      'WhatsApp and social media links',
      'Google Maps integration',
      'Image gallery',
      'Responsive layout',
      'Basic on-page SEO setup',
    ],
  },
  {
    id: 'elevate',
    name: 'ELEVATE',
    price: '₹10,000+',
    pricePrefix: 'Starting at',
    subtitle: 'For businesses looking for a more detailed digital presence.',
    featured: true,
    badge: 'Most Popular',
    suggestedService: 'Website Design',
    features: [
      'Up to 4 pages',
      'Custom website design',
      'Enhanced navigation',
      'Interactive menu/service display',
      'Premium image gallery',
      'Animations and micro-interactions',
      'Responsive design',
      'Basic on-page SEO setup',
      'Testimonials section (client-provided content)',
    ],
  },
  {
    id: 'signature',
    name: 'SIGNATURE',
    price: '₹15,000+',
    pricePrefix: 'Starting at',
    subtitle: 'For businesses looking for a more premium and distinctive website.',
    featured: false,
    badge: 'Flagship Craft',
    suggestedService: 'Website Design',
    features: [
      'Up to 5 pages',
      'Bespoke visual direction',
      'Premium hero experience',
      'Advanced gallery layouts',
      'Custom interactions',
      'Enhanced responsive refinement',
      'Custom content sections',
      'Basic on-page SEO setup',
      'Performance and cross-device testing',
    ],
  },
];

export const PRICING_NOTES = [
  'All prices are starting prices and final quotations depend on project requirements.',
  'Two revision rounds are included.',
  'Domain and hosting charges are separate.',
  'Deployment and domain connection assistance starts at ₹999.',
  'Additional pages and major features are quoted separately.',
  'Backend systems, payment gateways, booking engines and admin dashboards are not included in these static website packages.',
  'Custom full-stack requirements are quoted separately.',
];

export const WORK_PROJECTS = [
  {
    id: 'the-daily-brew',
    index: '01',
    name: 'The Daily Brew',
    category: 'Cafe Website',
    label: 'Concept Project',
    tagline: 'Coffee, made memorable.',
    description:
      'A warm, editorial cafe experience designed to capture the aroma of morning espresso, highlight single-origin seasonal pours, and showcase an interactive menu with neighbourhood store discovery.',
    technologies: ['React', 'CSS Motion', 'Interactive Menu UI', 'Responsive Grid'],
    palette: ['#2B1810', '#C96E4B', '#F4E8D8', '#E2A86B'],
    highlights: [
      'Interactive brew & pastry filter tabs inside the hero showcase',
      'Editorial typography pairing with warm roasted espresso & terracotta palette',
      'Instant WhatsApp pre-order & neighbourhood map concept flow',
    ],
    themeKey: 'cafe',
  },
  {
    id: 'aster-and-oak',
    index: '02',
    name: 'Aster & Oak',
    category: 'Restaurant Website',
    label: 'Demo Website',
    tagline: 'Wood-fired dining, seasonal craft.',
    description:
      'An atmospheric fine-casual dining concept pairing deep botanical olive tones, champagne-gold accents, and an interactive tasting menu with an illustrated table ambiance preview.',
    technologies: ['Editorial Layout', 'Micro-Interactions', 'Seasonal Menu Switcher', 'SEO Structure'],
    palette: ['#131C16', '#C8A96E', '#F1ECE1', '#3B4D3E'],
    highlights: [
      'Split-screen dining room story & arched visual framing',
      'Course-by-course tasting menu toggle (Evening · Cellar · Tasting)',
      'Private dining & table enquiry preview module',
    ],
    themeKey: 'restaurant',
  },
  {
    id: 'studio-form',
    index: '03',
    name: 'Studio Form',
    category: 'Creative Business Website',
    label: 'Concept Project',
    tagline: 'Architecture of modern objects & spaces.',
    description:
      'A crisp Swiss-editorial showcase for a contemporary design and interior object practice—built around modular grid tension, bold cobalt-vermilion accents, and tactile hover states.',
    technologies: ['Modular CSS Grid', 'Kinetic Typography', 'Case Study Drawer', 'Performance First'],
    palette: ['#F4F2ED', '#171923', '#E04F33', '#2B4C7E'],
    highlights: [
      'Asymmetric Swiss-inspired gallery and specification matrix',
      'Interactive discipline switcher (Spaces · Objects · Exhibitions)',
      'Clean architectural index layout with zero visual clutter',
    ],
    themeKey: 'studio',
  },
];

export const PROCESS_STAGES = [
  {
    step: '01',
    title: 'Discover',
    shortLine: 'Business · Audience · Goals',
    description: 'Understand the business, audience, goals and requirements.',
    outcome: 'Clear project brief, target customer map & scope alignment.',
  },
  {
    step: '02',
    title: 'Plan',
    shortLine: 'Structure · Features · Direction',
    description: 'Define the website structure, features and visual direction.',
    outcome: 'Page architecture, content hierarchy & tailored mood direction.',
  },
  {
    step: '03',
    title: 'Design',
    shortLine: 'Visual Craft · Layouts · Motion',
    description: "Create the website's visual experience and layouts.",
    outcome: 'Custom typography, palette harmony & interactive layout polish.',
  },
  {
    step: '04',
    title: 'Develop',
    shortLine: 'Responsive Code · Functionality',
    description: 'Build responsive pages and implement the required functionality.',
    outcome: 'Clean semantic frontend, fluid breakpoints & refined interactions.',
  },
  {
    step: '05',
    title: 'Launch',
    shortLine: 'QA · Refinement · Go-Live',
    description: 'Test across devices, refine and help take the website live.',
    outcome: 'Cross-device verification, SEO basics & smooth deployment handoff.',
  },
];

export const SERVICE_FORM_OPTIONS = [
  'Website Design',
  'Frontend Development',
  'Full-Stack Development',
  'Not Sure Yet',
];
