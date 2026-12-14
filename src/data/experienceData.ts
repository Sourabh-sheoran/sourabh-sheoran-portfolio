export interface FeaturedProject {
  name: string;
  tagline: string;
  description: string;
  url?: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  companySubtitle?: string;
  companyUrl?: string;
  logo?: string;
  period: string;
  location: string;
  type: 'Full-time' | 'Internship' | 'Contract' | 'Part-time';
  isCurrent: boolean;
  featuredProject?: FeaturedProject;
  featuredProjects?: FeaturedProject[];
  summary: string;
  responsibilities: string[];
  technologies: string[];
  metrics: { label: string; value: string }[];
  accentColor: string;
  glowColor: string;
  badge: string;
}

export const EXPERIENCES_DATA: ExperienceItem[] = [
  {
    id: 'ariedge-ai',
    role: 'Full Stack Developer Intern',
    company: 'Ariedge Private Limited',
    companySubtitle: 'Agent-First Software Company',
    companyUrl: 'https://ariedge.ai',
    logo: '/ariedge-logo.webp',
    period: 'Sep 2026 – Dec 2026',
    location: 'Remote',
    type: 'Internship',
    isCurrent: false,
    badge: 'Completed',
    featuredProjects: [
      {
        name: 'Ember',
        tagline: 'Enterprise AI Chatbot & RAG Platform',
        description:
          'Enterprise AI chatbot answering from a company’s uploaded files with streaming SSE responses, MongoDB vector search (RAG), multi-tenant database routing, and backend-enforced RBAC.',
        url: 'https://ariedge.ai/ember/',
      },
      {
        name: 'BallotNow',
        tagline: 'E-Voting Platform for University Societies (London)',
        description:
          'Live electronic voting platform featuring the Candidate Portal UI built from scratch, PostgreSQL-backed REST APIs, and redesigned election workflows.',
      },
    ],
    summary:
      'Completed full-stack internship at Ariedge Private Limited (agent-first software company), shipping production features across Ember, BallotNow, Prism, Navio, and the Ariedge website.',
    responsibilities: [
      'Ember (Enterprise AI Chatbot): Built Flask REST APIs with validation and permission checks; designed role-based access control (Viewer, Editor, Admin) for shared chats, enforced on the backend for every action with custom authentication and role decorators.',
      'Streamed AI answers using Python generators and Server-Sent Events (SSE); integrated MongoDB vector search (RAG), multi-tenant database routing, thread-safe caching, and secure secrets handling.',
      'Built the Ember frontend (AI chat flow, chat sharing, login) using React, TypeScript, Redux Toolkit, and Tailwind CSS.',
      'BallotNow (E-Voting Platform for University Societies in London): Designed and built the Candidate Portal UI from scratch and maintained it; built backend routes and REST APIs (PostgreSQL), connected them to the frontend, redesigned existing screens, and debugged issues across UI and API layers.',
      'Designed the complete UI for Prism, worked as frontend developer on Navio, built the full responsive Ariedge website from scratch, and contributed to an internal AI agent project.',
    ],
    technologies: [
      'Python',
      'Flask',
      'React',
      'TypeScript',
      'Redux Toolkit',
      'Tailwind CSS',
      'MongoDB (Vector Search / RAG)',
      'PostgreSQL',
      'Server-Sent Events',
      'REST APIs',
      'RBAC',
      'Git',
    ],
    metrics: [
      { label: 'Role Focus', value: 'Full-Stack & AI' },
      { label: 'Core Products', value: 'Ember & BallotNow' },
      { label: 'UI & Web', value: 'Prism, Navio & Site' },
      { label: 'Work Mode', value: 'Remote' },
    ],
    accentColor: '#C6A15B',
    glowColor: 'rgba(198, 161, 91, 0.35)',
  },
  {
    id: 'galcare-pharma',
    role: 'Frontend Developer',
    company: 'Galcare Pharmaceuticals',
    companyUrl: 'https://galcare.com',
    period: 'May 2026 – Aug 2026',
    location: 'Hybrid',
    type: 'Internship',
    isCurrent: false,
    badge: 'Pharmaceutical Platform',
    featuredProject: {
      name: 'Galcare Enterprise Portal',
      tagline: 'Live Healthcare & Formulations Architecture',
      description:
        'Corporate pharmaceutical digital presence managing 140+ formulations, compliance portfolios, and clinical product discovery for healthcare practitioners.',
    },
    summary:
      'Built responsive, high-traffic user interfaces for a live pharmaceutical platform with 10,000+ daily visitors, delivering client presentations and rigorous QA accuracy.',
    responsibilities: [
      'Engineered responsive, accessible UI modules for a live pharmaceutical platform serving 10,000+ daily visitors within existing system architecture.',
      'Presented regular UI updates and design iterations directly to 15+ clients, driving a measurable 20% boost in user engagement.',
      'Conducted exhaustive cross-browser and cross-device testing across 10+ viewport matrix environments, achieving 99.9% layout accuracy before deployment.',
      'Optimized asset loading, web typography, and component render cycles for peak performance across slow network connections.',
    ],
    technologies: [
      'React.js',
      'JavaScript',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'REST APIs',
      'UI/UX Design',
      'Cross-Device QA',
    ],
    metrics: [
      { label: 'Daily Traffic', value: '10,000+' },
      { label: 'Client Engagement', value: '+20%' },
      { label: 'Layout Accuracy', value: '99.9%' },
      { label: 'Client Demos', value: '15+ Clients' },
    ],
    accentColor: '#38bdf8',
    glowColor: 'rgba(56, 189, 248, 0.35)',
  },
];

export const EDUCATION_DATA = {
  degree: 'B.Tech in Computer Science & Engineering',
  institution: 'Vellore Institute of Technology',
  campus: 'Bhopal, India',
  period: 'Sep 2022 – Oct 2026',
  highlights: [
    'Top 10 Finalist, Health4Hack Hackathon (IIIT Delhi)',
    'Top 50, JustPay National Hackathon',
    'Director of Event Management, Health-O-Tech Club (led 10+ workshops with 200+ attendees)',
    'Discipline Committee Lead, Advitya (VIT) – oversaw operations for 5000+ attendees',
    'Sponsorship & Marketing Coordinator, Pahadi Club & NSS Core Member (250+ service hours)',
  ],
};
