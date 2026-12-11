export type PortfolioCategory =
  | 'All Works'
  | 'Logo & Branding'
  | 'Event & Festival Posters'
  | 'Social Media Designs'
  | 'Awareness Campaigns'
  | 'Typography & Creative Experiments';

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, 'All Works'>;
  formatTag: string;
  description: string;
  tools: string[];
  imageSrc: string;
  imageAlt: string;
  featured?: boolean;
  dimensionsLabel: string;
}

export interface SocialLinkItem {
  id: 'github' | 'linkedin';
  name: string;
  url: string;
  ariaLabel: string;
}

export const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  {
    id: 'github',
    name: 'GitHub',
    url: 'https://github.com/Harshani-k',
    ariaLabel: 'Visit GitHub Profile',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/harshani-kannan',
    ariaLabel: 'Visit LinkedIn Profile',
  },
] as const;

export const PROFILE = {
  name: 'Harshani K',
  roles: ['Graphic Designer', 'Creative Designer'],
  location: 'Coimbatore, Tamil Nadu, India',
  shortLocation: 'Coimbatore, Tamil Nadu',
  email: 'harshuvibin@gmail.com',
  heroIntro: 'Turning creative ideas into meaningful visual experiences.',
  professionalIntro:
    'Creative-minded individual passionate about graphic design, visual communication, digital tools and technology. Interested in transforming ideas into engaging visual experiences through creativity and design.',
  aboutParagraphs: [
    "I'm Harshani K, a BCA student at PSGR Krishnammal College for Women with an interest in graphic design, creative thinking, digital tools and technology.",
    'I enjoy exploring visual communication through Canva and Figma, developing creative ideas and creating meaningful digital experiences.',
    'I believe good design is about communicating ideas clearly while making them visually engaging.',
  ],
  aboutHighlights: [
    'Creativity',
    'Visual Communication',
    'Digital Design',
    'Problem-Solving',
    'Collaboration',
    'Learning Mindset',
  ],
  education: {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'PSGR Krishnammal College for Women',
    status: 'Currently pursuing',
  },
} as const;

export const NAV_ITEMS = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'work', label: 'WORK' },
  { id: 'experience', label: 'EXPERIENCE' },
  { id: 'contact', label: 'CONTACT' },
] as const;

export const DESIGN_TOOLS = [
  {
    name: 'Canva',
    focus: 'Visual Communication & Social Creatives',
    description:
      'Exploring poster compositions, social media layouts, banners, and cohesive visual storytelling.',
    accent: '#C5B0F0',
  },
  {
    name: 'Figma',
    focus: 'UI/UX Layouts & Digital Systems',
    description:
      'Designing structured interfaces, interactive layout explorations, and clean component hierarchies.',
    accent: '#E89BAE',
  },
] as const;

export const PROFESSIONAL_SKILLS = [
  {
    name: 'Communication',
    detail: 'Conveying ideas clearly across visual layouts and collaborative discussions.',
  },
  {
    name: 'Teamwork',
    detail: 'Partnering smoothly with peers and cross-functional teammates.',
  },
  {
    name: 'Problem-Solving',
    detail: 'Breaking down creative and practical challenges into clear visual solutions.',
  },
  {
    name: 'Adaptability',
    detail: 'Adjusting quickly to new design directions, tools, and project needs.',
  },
  {
    name: 'Time Management',
    detail: 'Organizing academic, internship, and creative deliverables reliably.',
  },
  {
    name: 'Quick Processing',
    detail: 'Absorbing briefs and feedback swiftly to iterate with clarity.',
  },
] as const;

export const GALLERY_CATEGORIES: PortfolioCategory[] = [
  'All Works',
  'Logo & Branding',
  'Event & Festival Posters',
  'Social Media Designs',
  'Awareness Campaigns',
  'Typography & Creative Experiments',
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'think-before-you-share',
    title: 'Think Before You Share',
    category: 'Awareness Campaigns',
    formatTag: 'Informational Poster',
    description:
      'Digital privacy awareness poster pairing bold editorial headlines, illustrated storytelling, and clear safety reminders.',
    tools: ['Canva'],
    imageSrc: '/projects/WhatsApp Image 2026-12-11 at 12.48.34 PM (1).jpeg',
    imageAlt:
      'Think Before You Share informational awareness poster highlighting digital privacy and safe social sharing practices',
    featured: true,
    dimensionsLabel: 'Portrait Poster',
  },
  {
    id: 'printee-brand-logo',
    title: 'Printee Brand Logo',
    category: 'Logo & Branding',
    formatTag: 'Brand Identity & Wordmark',
    description:
      'Monochrome apparel brand identity featuring a custom P-and-shirt negative-space icon paired with the Printee wordmark and tagline.',
    tools: ['Canva'],
    imageSrc: '/projects/WhatsApp Image 2026-12-11 at 12.48.31 PM.jpeg',
    imageAlt: 'Printee monochrome brand logo and wordmark with Print It Wear It tagline',
    featured: true,
    dimensionsLabel: '1:1 Brand Mark',
  },
  {
    id: 'tree-plantation-ceremony',
    title: 'Tree Plantation Ceremony',
    category: 'Event & Festival Posters',
    formatTag: 'Campus Event Poster',
    description:
      'Event poster created for PSGR Krishnammal College for Women Virutcham Eco Watch Club, highlighting program activities and venue details.',
    tools: ['Canva'],
    imageSrc: '/projects/WhatsApp Image 2026-12-11 at 12.48.33 PM.jpeg',
    imageAlt:
      'Tree Plantation Ceremony poster for Virutcham Eco Watch Club at PSGR Krishnammal College for Women',
    dimensionsLabel: '4:5 Event Poster',
  },
  {
    id: 'sahana-typography-poster',
    title: 'Sahana Typography Poster',
    category: 'Typography & Creative Experiments',
    formatTag: 'Experimental Typography',
    description:
      'Expressive typographic composition layering a monochrome portrait silhouette inside tall textured crimson display lettering.',
    tools: ['Canva'],
    imageSrc: '/projects/WhatsApp Image 2026-12-11 at 12.48.34 PM (2).jpeg',
    imageAlt: 'Sahana Typography Poster combining tall textured red lettering with a monochrome portrait',
    dimensionsLabel: '2:3 Editorial Poster',
  },
  {
    id: 'standalone-logo-symbol',
    title: 'Standalone Logo Symbol',
    category: 'Logo & Branding',
    formatTag: 'Symbol & Icon Mark',
    description:
      'High-contrast geometric emblem combining a speech-bubble silhouette, inward arrows, a verification mark, and sparkle accents.',
    tools: ['Canva'],
    imageSrc: '/projects/WhatsApp Image 2026-12-11 at 12.48.31 PM (1).jpeg',
    imageAlt: 'Standalone black and white geometric logo symbol with speech bubble, arrows, and checkmark',
    dimensionsLabel: '1:1 Symbol Mark',
  },
  {
    id: 'ganesh-chaturthi-poster',
    title: 'Ganesh Chaturthi',
    category: 'Event & Festival Posters',
    formatTag: 'Festival Greeting Poster',
    description:
      'Festive greeting poster for Lions Club of Coimbatore PSGR Krishnammal College for Women, blending warm gold brush textures and illustration.',
    tools: ['Canva'],
    imageSrc: '/projects/WhatsApp Image 2026-12-11 at 12.48.35 PM.jpeg',
    imageAlt: 'Happy Ganesh Chaturthi festival greeting poster with gold brush backdrop and Ganesha illustration',
    dimensionsLabel: 'Portrait Poster',
  },
  {
    id: 'seek-sunset-social',
    title: 'Seek Sunset',
    category: 'Social Media Designs',
    formatTag: 'Social Media Visual',
    description:
      'Warm atmospheric social visual combining expressive brush headline typography with a sunset silhouette composition.',
    tools: ['Canva'],
    imageSrc: '/projects/WhatsApp Image 2026-12-11 at 12.48.34 PM.jpeg',
    imageAlt: 'Seek Sunset social media graphic with warm sunset gradient and silhouetted figures',
    dimensionsLabel: '4:5 Social Graphic',
  },
];

export const FEATURED_PROJECT = {
  title: 'AI-INTEGRATED GRAMMAR TOOL',
  subtitle: 'Academic Project · Communication & Interface Focus',
  description:
    'An AI-powered grammar correction and translation tool designed to improve written communication while preserving the original meaning.',
  features: [
    {
      title: 'AI-Based Grammar Correction',
      detail: 'Identifies and resolves grammatical errors to produce clear, polished writing.',
    },
    {
      title: 'Professional English Rephrasing',
      detail: 'Rephrases text into grammatically accurate and professional English.',
    },
    {
      title: 'Original Meaning Preservation',
      detail: 'Refines tone and sentence structure while keeping the writer’s original intent intact.',
    },
    {
      title: 'Translation Across 10 Languages',
      detail: 'Supports multilingual translation across 10 languages for broader accessibility.',
    },
    {
      title: 'Intuitive User Interface',
      detail: 'Focuses on improving written communication through a clean, approachable experience.',
    },
  ],
} as const;

export const INTERNSHIP_EXPERIENCE = {
  position: 'HR Associate Intern',
  company: 'Meark Enterprises',
  duration: 'April 2024 – July 2024',
  responsibilities: [
    'Organized employee data',
    'Supported HR documentation',
    'Maintained organized records',
    'Assisted with internal documentation',
    'Supported team coordination',
    'Collaborated with 1–3 team members',
  ],
} as const;

export const CERTIFICATIONS = [
  {
    id: 'cert-canva',
    title: 'Canva Design Fundamentals',
    issuer: 'Coursera',
    tool: 'Canva',
    accent: '#C5B0F0',
  },
  {
    id: 'cert-figma',
    title: 'Figma for UI/UX: Master Web Design in Figma',
    issuer: 'Coursera',
    tool: 'Figma',
    accent: '#E89BAE',
  },
] as const;

export const ACHIEVEMENTS = [
  {
    id: 'ach-jamboree',
    title: "Jamboree'25 Intercollegiate Cultural Festival",
    role: 'Group Dance Participant',
    venue: 'Kathir College of Arts and Science',
    date: 'January 2025',
    note: 'Represented PSGR Krishnammal College for Women.',
  },
  {
    id: 'ach-scholars',
    title: 'Nationwide Scholars Challenge',
    role: 'Online State-Level Competition Participant',
    venue: 'State-Level Online Event',
    date: 'March 2025',
    note: 'Participated in the online state-level competition.',
  },
] as const;
