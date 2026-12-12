/**
 * ============================================================================
 * SATY SHIVANSH — PORTFOLIO DATA (SINGLE SOURCE OF TRUTH)
 * ============================================================================
 * All copy, skills, projects, experience, and contact info come directly from
 * your resume. Update placeholder links (`[add live link]` / `[add number]`)
 * below whenever your live URLs or exact metrics are finalized.
 */

export const portfolioData = {
  brand: {
    codePrefix: '/*s*/',
    codeName: 'saty',
    fullName: 'Saty Shivansh',
    title: 'Frontend Developer | CS Diploma Student (Final Year)',
    location: 'budaun, up',
    targetLocation: 'Noida / Ghaziabad',
    availability: 'Available for Frontend Engineer roles',
    // REPLACE PLACEHOLDER: Add your live deployed portfolio URL
    portfolioUrl: 'https://satyshivansh.vercel.app',
  },

  navLinks: [
    { id: 'work', label: 'Work' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'about', label: 'About' },
  ],

  hero: {
    headlineParts: [
      { text: 'Frontend ', italic: false },
      { text: 'developer', italic: true },
      { text: ' building fast, responsive web apps.', italic: false },
    ],
    intro:
      'Final-year CS diploma student and startup founder building user-friendly interfaces with React, Tailwind CSS, and LLM APIs—seeking Frontend Engineer roles in Noida/Ghaziabad.',
    primaryCta: {
      label: 'Start a conversation',
      href: '#contact',
    },
    secondaryCta: {
      label: 'Download resume',
      href: '/Saty-Shivansh-Resume.pdf?v=2',
      downloadName: 'Saty-Shivansh-Resume.pdf',
    },
    statues: [
      {
        id: 'apollo',
        code: '01',
        label: 'fig. 01 // apollo',
        albedo: '/images/statue-1.webp',
        depth: '/images/statue-1-depth.webp',
      },
      {
        id: 'venus',
        code: '02',
        label: 'fig. 02 // venus',
        albedo: '/images/statue-2.webp',
        depth: '/images/statue-2-depth.webp',
      },
      {
        id: 'marcus',
        code: '03',
        label: 'fig. 03 // marcus',
        albedo: '/images/statue-3.webp',
        depth: '/images/statue-3-depth.webp',
      },
    ],
  },

  stackStrip: {
    fileName: 'stack.ts',
    comment: "// core technologies & tools i ship with",
    items: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6)',
      'React.js',
      'Tailwind CSS',
      'Git & GitHub',
      'REST APIs',
      'Supabase',
      'LLM APIs',
      'Vercel',
    ],
  },

  work: {
    eyebrow: '// selected work',
    title: 'Selected ',
    titleItalic: 'work.',
    sideHint: '// one file per project',
    items: [
      {
        id: 'analytics-dashboard',
        fileName: 'analytics-dashboard.tsx',
        index: '01',
        metric: 'REST API + Recharts',
        subtitle: '# Responsive analytics dashboard with charts, tables & dark mode',
        title: 'Analytics Dashboard',
        bullets: [
          'Built a responsive dashboard with charts, data tables, search, filters and dark mode, fed by a REST API.',
          'Added loading, empty and error states, and made the layout work cleanly across mobile, tablet and desktop.',
        ],
        type: 'Web App',
        stack: 'React, Tailwind CSS, Recharts, REST API',
        image: '/images/project-analytics.svg',
        imageAlt: 'Analytics Dashboard UI preview with charts and KPIs',
        // REPLACE PLACEHOLDER: Add live demo & GitHub links
        liveUrl: 'https://example.com/analytics-dashboard',
        githubUrl: 'https://github.com/satyshivansh24-wq',
      },
      {
        id: 'ai-chat-assistant',
        fileName: 'ai-chat-ui.tsx',
        index: '02',
        metric: 'Streaming LLM UI',
        subtitle: '# Conversational AI interface with markdown & copy controls',
        title: 'AI Chat Assistant UI',
        bullets: [
          'Built a chat interface with streaming responses, message history, markdown rendering and a copy button.',
          'Integrated an LLM API with proper error handling and a clean, accessible UI.',
        ],
        type: 'AI Interface',
        stack: 'React, LLM API',
        image: '/images/project-ai-chat.svg',
        imageAlt: 'AI Chat Assistant UI preview',
        // REPLACE PLACEHOLDER: Add live demo & GitHub links
        liveUrl: 'https://example.com/ai-chat-assistant',
        githubUrl: 'https://github.com/satyshivansh24-wq',
      },
      {
        id: 'ecommerce-storefront',
        fileName: 'ecommerce-store.tsx',
        index: '03',
        metric: 'Context API Cart',
        subtitle: '# Multi-route storefront with search, filters & product pages',
        title: 'E-commerce Storefront',
        bullets: [
          'Built a product listing with search, category filters, sorting, product detail pages and a working cart.',
          'Used reusable components and Context API for cart state; fully responsive and mobile-first.',
        ],
        type: 'E-commerce',
        stack: 'React, Tailwind CSS, React Router',
        image: '/images/project-ecommerce.svg',
        imageAlt: 'E-commerce Storefront preview',
        // REPLACE PLACEHOLDER: Add live demo & GitHub links
        liveUrl: 'https://example.com/ecommerce-storefront',
        githubUrl: 'https://github.com/satyshivansh24-wq',
      },
      {
        id: 'portfolio-website',
        fileName: 'portfolio-site.tsx',
        index: '04',
        metric: 'Vercel + Fast Load',
        subtitle: '# Personal portfolio built for speed, motion & clarity',
        title: 'Portfolio Website',
        bullets: [
          'Built a fast, responsive personal portfolio with project showcase, contact form and smooth navigation.',
          'Deployed on Vercel with a clean layout and good Lighthouse performance scores.',
        ],
        type: 'Personal Site',
        stack: 'React, Tailwind CSS',
        image: '/images/project-portfolio.svg',
        imageAlt: 'Portfolio Website preview',
        // REPLACE PLACEHOLDER: Update with your live Vercel link
        liveUrl: 'https://satyshivansh.vercel.app',
        githubUrl: 'https://github.com/satyshivansh24-wq',
      },
      {
        id: 'localconnect',
        fileName: 'localconnect.md',
        index: '05',
        metric: 'Founder · 2-Sided Flow',
        subtitle: '# Creator marketplace connecting local businesses with creators',
        title: 'LocalConnect: Creator Marketplace (Founder)',
        bullets: [
          'Building a marketplace platform that connects local businesses with social media creators.',
          'Designed the product flow and user interface for both business and creator sides.',
        ],
        type: 'Startup / Product',
        stack: 'React, Tailwind CSS, Product & UI Design',
        image: '/images/project-localconnect.svg',
        imageAlt: 'LocalConnect Creator Marketplace preview',
        // REPLACE PLACEHOLDER: Add live link when launched
        liveUrl: 'https://example.com/localconnect',
        githubUrl: 'https://github.com/satyshivansh24-wq',
      },
    ],
  },

  skills: {
    titleLine1: 'Four areas I build in.',
    titleLine2: 'Six pillars to ship.',
    description:
      'From responsive React interfaces and Tailwind systems to REST APIs, Supabase, and AI-assisted workflows.',
    categories: [
      { id: 'frontend', label: 'Frontend', meta: '7 skills' },
      { id: 'tools', label: 'Tools', meta: '5 skills' },
      { id: 'backend', label: 'Backend & Data', meta: '5 skills' },
      { id: 'ai', label: 'AI Tools', meta: '5 skills' },
    ],
    cards: [
      {
        id: 'frontend-ui',
        category: 'frontend',
        numeral: '01',
        fig: 'fig. 01 · layout grid',
        tag: '// frontend',
        hoverNote: '// semantic & responsive',
        title: 'HTML5, CSS3 & UI/UX',
        summary: 'HTML5, CSS3, Responsive Design & Basic UI/UX built mobile-first.',
        image: '/images/skill-1.webp',
        dotPos: { top: '34%', left: '72%' },
      },
      {
        id: 'react-js',
        category: 'frontend',
        numeral: '02',
        fig: 'fig. 02 · react & es6',
        tag: '// frontend',
        hoverNote: '// hooks & state flow',
        title: 'JavaScript (ES6) & React.js',
        summary: 'Reusable React components, Context API, React Router & clean state.',
        image: '/images/skill-2.webp',
        dotPos: { top: '48%', left: '50%' },
      },
      {
        id: 'tailwind-speed',
        category: 'frontend',
        numeral: '03',
        fig: 'fig. 03 · tailwind & motion',
        tag: '// frontend',
        hoverNote: '// fast utility ui',
        title: 'Tailwind CSS & Motion',
        summary: 'Fast, consistent styling, dark mode & smooth UI micro-interactions.',
        image: '/images/skill-3.svg',
        dotPos: { top: '48%', left: '50%' },
      },
      {
        id: 'dev-tools',
        category: 'tools',
        numeral: '04',
        fig: 'fig. 04 · git & workflow',
        tag: '// tools',
        hoverNote: '// design to deploy',
        title: 'Git, GitHub, Figma & Vercel',
        summary: 'Git, GitHub, VS Code, Figma (basics), Vercel & Netlify deployments.',
        image: '/images/skill-4.svg',
        dotPos: { top: '50%', left: '50%' },
      },
      {
        id: 'backend-data',
        category: 'backend',
        numeral: '05',
        fig: 'fig. 05 · sql & apis',
        tag: '// backend & data',
        hoverNote: '// apis & persistence',
        title: 'Python, REST APIs, SQL & Supabase',
        summary: 'Python, REST APIs, JSON, SQL & Supabase with loading and error states.',
        image: '/images/skill-5.webp',
        dotPos: { top: '45%', left: '68%' },
      },
      {
        id: 'ai-tools',
        category: 'ai',
        numeral: '06',
        fig: 'fig. 06 · neural & llm',
        tag: '// ai tools',
        hoverNote: '// ship fast, review every line',
        title: 'AI Tools & LLM Integration',
        summary: 'Claude, ChatGPT, GitHub Copilot, Prompt Engineering & LLM APIs.',
        image: '/images/skill-6.webp',
        dotPos: { top: '50%', left: '50%' },
      },
    ],
  },

  experience: {
    eyebrow: '// experience',
    title: 'Built in production.',
    titleSub: 'Real client delivery.',
    subtitle:
      'Hands-on internship shipping responsive business websites, SEO foundations, and lead-generation assets.',
    role: 'Digital Marketing Intern',
    company: 'Inka Growth',
    location: 'Chandausi, UP',
    period: 'June 2026 - August 2026',
    bullets: [
      // REPLACE PLACEHOLDER: Update "[several]" with your exact number of sites delivered
      'Designed and built responsive business websites using WordPress and HTML/CSS (multiple client sites delivered).',
      'Performed keyword research, competitor analysis and on-page SEO to improve search visibility.',
      'Created social media content and supported lead generation for clients.',
    ],
    phases: [
      { id: '01', label: '01 Research', note: 'Keyword research & competitor analysis across client niches.' },
      { id: '02', label: '02 Design', note: 'Responsive layouts structured for mobile clarity and conversions.' },
      { id: '03', label: '03 Build', note: 'WordPress and HTML/CSS business websites shipped for clients.' },
      { id: '04', label: '04 SEO', note: 'On-page SEO metadata, headings, and performance cleanup.' },
      { id: '05', label: '05 Growth', note: 'Social media content and lead generation campaign support.' },
    ],
  },

  about: {
    title: 'About ',
    titleItalic: 'me.',
    lead: "I'm",
    name: 'Saty Shivansh',
    bodyStart:
      ', a final-year CS diploma student and founder of LocalConnect. I build responsive, user-friendly interfaces with HTML, CSS, JavaScript and React, and use AI tools and LLM APIs to ship faster—',
    highlightPhrase: 'while understanding and reviewing every line of code.',
    seekingRole: 'Currently seeking a Frontend Engineer or Full-Stack Engineer role.',
  },

  contact: {
    availabilityBadge: 'OPEN FOR FULL-TIME & INTERNSHIP ROLES',
    titlePrefix: 'Ready to join your ',
    titleItalic: 'engineering team.',
    subtitle:
      'Final-year CS diploma student & LocalConnect founder ready to ship fast, responsive React and Full-Stack products from day one.',
    roleOptions: [
      'Frontend Engineer',
      'Full-Stack Engineer',
      'SDE Intern',
      'Freelance / Contract',
    ],
    snapshot: [
      { label: 'Target Roles', value: 'Frontend / Full-Stack Engineer' },
      { label: 'Preferred Locations', value: 'Noida · Ghaziabad · Remote' },
    ],
    email: 'satyshivansh39@gmail.com',
    phone: '+91 9458509700',
    phoneHref: 'tel:+919458509700',
    location: 'Budaun, Uttar Pradesh',
    github: 'https://github.com/satyshivansh24-wq',
    githubHandle: 'github.com/satyshivansh24-wq',
    linkedin: 'https://www.linkedin.com/in/saty-shivansh-518869335',
    linkedinHandle: 'linkedin.com/in/saty-shivansh-518869335',
  },

  footer: {
    copyrightYear: new Date().getFullYear(),
  },
};
