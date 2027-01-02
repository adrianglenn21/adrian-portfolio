// Real content carried over from the previous portfolio (../portfolio-v3/src/data/portfolio.ts).
export const profile = {
  name: 'Adrian',
  firstName: 'Adrian',
  title: 'Full-Stack Developer · IoT Engineer · DevOps · AI Automation',
  location: 'Davao City, Philippines',
  availability: 'Open to opportunities',
  email: 'adrianglenn.atibagos@gmail.com',
  githubUrl: 'https://github.com/adrianglenn21',
  linkedinUrl: 'https://www.linkedin.com/in/adrian-glenn-atibagos-a650441b3/',
  bio: 'Software at the edge of web, hardware and AI — IoT dashboards, computer-vision pipelines and automation, running on Linux infrastructure I manage myself.',
  philosophy:
    'I build intelligent software systems, connected infrastructure, and automation solutions that bridge software and the physical world.',
  stats: [
    { value: '4+', label: 'Years of professional experience' },
    { value: '6', label: 'Disciplines practiced end to end' },
    { value: '30+', label: 'Technologies used in production' },
  ],
};

export interface Project {
  id: string; index: string; name: string; category: string;
  headline: string; description: string; challenge: string; contribution: string;
  stack: string[]; status: string; githubUrl?: string;
  images?: { src: string; alt: string; position?: string }[];
  galleryAspect?: string;
}

export const projects: Project[] = [
  {
    id: 'aethervale', index: '01', name: 'Aethervale',
    category: '3D Game / React Three Fiber',
    headline: 'A fully playable procedural 3D open-world in the browser — zero external assets.',
    description:
      'Seeded Perlin terrain with biomes, a waterfall lake and a procedurally built timber village; wandering NPCs with dialogue, vehicles, a day/night cycle with rain, synthesized WebAudio sound, and autosave — every mesh, texture and sound generated in code at runtime.',
    challenge:
      'Keeping a 60fps render loop without React re-renders: per-frame state lives in a mutable LIVE singleton outside React, Zustand updates only on discrete events, and collision reuses the same analytic terrain-height function that builds the mesh.',
    contribution: 'Design & full build — seeded world generation, procedural village/characters/vehicles, weather and day-night systems, performance presets with adaptive resolution, and the save system.',
    stack: ['React 19', 'TypeScript', 'Three.js', 'React Three Fiber 9', 'Zustand', 'Vite 6', 'Tailwind CSS 4'],
    status: 'Open source \u00b7 MIT',
    githubUrl: 'https://github.com/adrianglenn21/aethervale-open-world',
    galleryAspect: '4/3',
    images: [
      { src: '/projects/aethervale-hero-menu.webp', alt: 'Aethervale main menu over the live procedural valley', position: 'center 30%' },
      { src: '/projects/aethervale-gameplay-village.webp', alt: 'Player character arriving in Aethervale Village, with HUD, journey checklist and minimap', position: 'center 35%' },
      { src: '/projects/aethervale-gameplay-trail-sign.webp', alt: 'Player reading the Valley Trail sign with an interaction prompt', position: 'center 30%' },
      { src: '/projects/aethervale-settings.webp', alt: 'Settings panel with Performance, Balanced and Quality presets', position: 'center' },
    ],
  },
  {
    id: 'commitly', index: '02', name: 'Commitly',
    category: 'Dev Tool / Git Analytics',
    headline: 'Personal Git analytics for self-hosted servers — your history never leaves your machine.',
    description:
      'Connects once by SSH to Gitea, Forgejo or GitLab, then mirror-syncs many repositories in the background into a local database. Dashboards, contribution calendars, streaks and trends, rule-based classification of commits into feature categories, and CSV/PDF reports.',
    challenge:
      'Incremental sync that never touches working copies, dedupes by commit hash, and isolates failures per repository — with credentials encrypted and stored outside the database, no SaaS and no Docker.',
    contribution: 'Full-stack build — FastAPI ingestion/classification engine and scheduler, React/TypeScript dashboard, and report generation.',
    stack: ['Python 3.12', 'FastAPI', 'React 19', 'TypeScript', 'SQLite', 'SSH / Git'],
    status: 'Open source',
    githubUrl: 'https://github.com/adrianglenn21/commitly',
    galleryAspect: '16/10',
    images: [
      { src: '/projects/commitly-overview.webp', alt: 'Commitly overview dashboard with total commits, lines added and deleted, active days and development categories', position: 'top' },
      { src: '/projects/commitly-calendar.webp', alt: 'Commitly activity calendar showing twelve months of commits and current streak', position: 'top' },
      { src: '/projects/commitly-analytics.webp', alt: 'Commitly analytics with commit activity over time, code changes, and commits by weekday and hour', position: 'top' },
      { src: '/projects/commitly-features.webp', alt: 'Commitly feature intelligence classifying commits into categories such as Feature Development, Bug Fixes and Documentation', position: 'top' },
    ],
  },
  {
    id: 'themora', index: '03', name: 'Themora.Build',
    category: 'Full-Stack / Construction Tech',
    headline: 'Construction management from CRM to Stripe payments — one system, every role.',
    description:
      'Customer CRM, projects with budgets and milestones, field work orders with a mobile field mode, quotations, invoicing, expenses and materials, employees, documents, reporting, and a customer portal — with secure online payments via Stripe Checkout.',
    challenge:
      'Six user roles (office, PMs, supervisors, field workers, accountants, customers) each seeing only what they should — plus immutable issued invoices, Decimal money math, and signature-verified Stripe webhooks.',
    contribution: 'Full-stack build — Django REST API, React office/field/portal frontends, and the Stripe Checkout + webhook payment flow.',
    stack: ['Django 5', 'REST Framework', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Stripe', 'PostgreSQL-ready'],
    status: 'Open source \u00b7 MIT',
    githubUrl: 'https://github.com/adrianglenn21/themora-cms',
    galleryAspect: '16/10',
    images: [
      { src: '/projects/themora-dashboard.webp', alt: 'Themora dashboard with active projects, outstanding invoices, revenue received, project progress and site health', position: 'top' },
      { src: '/projects/themora-projects.webp', alt: 'Themora projects list page', position: 'top' },
      { src: '/projects/themora-project.webp', alt: 'Themora project detail with progress, contract amount, budget tracking and work orders', position: 'top' },
      { src: '/projects/themora-work-orders.webp', alt: 'Themora work orders list page', position: 'top' },
      { src: '/projects/themora-work-order.webp', alt: 'Themora work order detail page', position: 'top' },
      { src: '/projects/themora-field.webp', alt: 'Themora mobile field mode with assigned work order cards, progress and due dates', position: 'top' },
      { src: '/projects/themora-invoice.webp', alt: 'Themora invoice page with totals, balance due, line items and Generate payment link action', position: 'top' },
      { src: '/projects/themora-reports.webp', alt: 'Themora reports page', position: 'top' },
    ],
  },
  {
    id: 'catturato', index: '04', name: 'Catturato',
    category: 'Marketplace / Recommendation Engine',
    headline: 'A local photography marketplace with an Apriori engine that learns from real bookings.',
    description:
      'Customers discover verified photographers by category, location, price and rating, then book with server-side overlap checks, reviews and favourites. Photographers manage requests and earnings; admins run the platform — and recommendations come from a real Apriori association-rule engine (support / confidence / lift) trained on actual booking history, with a clearly-labelled fallback when data is thin.',
    challenge:
      'Role-aware sign-in without manual role selection, booking overlap conflicts enforced server-side, and honest recommendations: thresholds live in the database and are editable by admins, never hardcoded.',
    contribution: 'Full-stack build — React/shadcn frontends for customer, photographer and admin roles, Express + Prisma API, and the pure, testable Apriori module.',
    stack: ['React 19', 'TypeScript', 'Express', 'Prisma', 'SQLite', 'JWT', 'Tailwind CSS 4', 'shadcn/ui'],
    status: 'Open source',
    githubUrl: 'https://github.com/adrianglenn21/catturato',
    galleryAspect: '16/10',
    images: [
      { src: '/projects/catturato-01-login.webp', alt: 'Catturato login page with photography hero panel and role-aware sign-in', position: 'top' },
      { src: '/projects/catturato-02-customer-dashboard.webp', alt: 'Catturato customer dashboard with upcoming and completed bookings and Apriori recommendations', position: 'top' },
      { src: '/projects/catturato-03-discover.webp', alt: 'Catturato discover page filtering verified photographers by category, location, price, rating and availability', position: 'top' },
      { src: '/projects/catturato-04-photographer-profile.webp', alt: 'Catturato photographer profile with portfolio gallery, services, reviews and booking form', position: 'top' },
      { src: '/projects/catturato-05-photographer-dashboard.webp', alt: 'Catturato photographer dashboard with earnings, new requests and rating', position: 'top' },
      { src: '/projects/catturato-06-admin-dashboard.webp', alt: 'Catturato admin dashboard with platform stats, bookings by status and latest bookings', position: 'top' },
      { src: '/projects/catturato-07-admin-recommendations.webp', alt: 'Catturato admin recommendation engine with mined Apriori association rules and editable thresholds', position: 'top' },
    ],
  },
];

export interface ExpertiseGroup { title: string; summary: string; technologies: string[]; }
export const expertise: ExpertiseGroup[] = [
  {
    title: 'Software Engineering',
    summary: 'TypeScript-first frontends and Python/PHP backends, shipped end to end.',
    technologies: ['React', 'TypeScript', 'Vue.js', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Python', 'Flask', 'Django', 'PHP', 'REST APIs', 'SQL', 'MySQL', 'C#', '.NET 11', 'ASP.NET Core', 'Blazor', 'EF Core', 'PostgreSQL'],
  },
  {
    title: 'Infrastructure & DevOps',
    summary: 'Linux servers and virtualised hosts, managed like production.',
    technologies: ['Ubuntu Server', 'Proxmox VE', 'Linux administration', 'Nginx', 'Docker', 'Git', 'SSH', 'Networking', 'Headscale', 'Tailscale', 'Backup automation', 'Azure', 'Cloudflare', 'GitHub Actions'],
  },
  {
    title: 'Industrial IoT',
    summary: 'Sensors and PLCs over industrial protocols, into live operator dashboards.',
    technologies: ['MQTT', 'Modbus', 'PLC integration', 'InfluxDB', 'Real-time monitoring', 'Industrial data collection', 'IoT dashboards'],
  },
  {
    title: 'AI & Computer Vision',
    summary: 'Detection and tracking pipelines that turn video into events.',
    technologies: ['YOLO', 'OpenCV', 'Supervision', 'ByteTrack', 'Object detection', 'Video analysis', 'AI-assisted data analysis'],
  },
  {
    title: 'Data Engineering & Automation',
    summary: 'Boring, well-tested pipelines — explicit schemas, idempotent runs, real logs.',
    technologies: ['Pandas', 'Data processing', 'Time-series analytics', 'Data visualisation', 'Automated reporting', 'PDF generation', 'Automation workflows'],
  },
];

export interface Role { period: string; title: string; org: string; description: string; tags: string[]; }
export const experience: Role[] = [
  {
    period: '2025 — Present', title: 'Freelance Software Developer & DevOps', org: 'Independent',
    description: 'Building full-stack applications, automation systems and self-hosted infrastructure for clients — spanning web platforms, IoT data pipelines, computer-vision tooling and Linux server administration on Proxmox.',
    tags: ['Full-Stack', 'DevOps', 'IoT', 'Automation'],
  },
  {
    period: '2023 — 2025', title: 'Dolibarr & PrestaShop Developer', org: 'SAS-AIN',
    description: 'Developed and customised ERP (Dolibarr) and e-commerce (PrestaShop) platforms: modules, integrations and storefront features in PHP/MySQL, with performance and maintenance work across production deployments.',
    tags: ['PHP', 'MySQL', 'PrestaShop', 'Dolibarr'],
  },
  {
    period: '2021 — 2023', title: 'Software Engineer', org: 'Salmet GmbH',
    description: 'Software engineering on production systems — feature development, API and data integration, and shipping for real users through reviews and testing.',
    tags: ['JavaScript', 'Python', 'REST APIs'],
  },
  {
    period: '2020 — 2021', title: 'Junior Full-Stack Developer', org: '',
    description: 'Where it started: HTML/CSS/JavaScript interfaces, PHP backends and MySQL schemas. Learned the fundamentals by shipping, breaking, and fixing real systems for real clients.',
    tags: ['JavaScript', 'PHP', 'MySQL'],
  },
];
