export interface NavLink {
  id: string;
  label: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  period: string;
  highlights: string[];
}

export interface ProjectItem {
  title: string;
  stack: string[];
  description: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface CertificationItem {
  name: string;
  url?: string;
}

export interface SkillItem {
  name: string;
  level?: string;
}

export interface PortfolioData {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  linkedinUrl: string;
  summary: string;
  heroTagline: string;
  navLinks: NavLink[];
  skills: SkillItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
}

export const portfolioData: PortfolioData = {
  name: 'Shahnaz K Nassar',
  title: 'Senior Frontend Developer',
  location: 'Dubai, UAE',
  email: 'shahnazknassar@gmail.com',
  phone: '+971 *** *** 469',
  linkedin: 'linkedin.com/in/shahnaz-k-nassar',
  linkedinUrl: 'https://linkedin.com/in/shahnaz-k-nassar',
  summary:
    'Result-driven Senior Frontend Developer with 6+ years of experience designing, developing, and optimizing high-performance enterprise web applications across Life Sciences, Automotive, and Web3/FinTech domains.\n Proficient in React.js, Angular, Ext JS, TypeScript, and modern JavaScript (ES6+).\n Proven track record of boosting application performance by 25%, elevating stakeholder satisfaction, and transforming complex data into intuitive, high-clarity user dashboards.\n Expert in converting Figma designs into scalable, reusable code within Agile environments.',
  heroTagline:
    'Building high-performance SPAs across Life Sciences, Automotive, and Web3 — from Figma designs to real-time dashboards.',
  navLinks: [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],
  skills: [
    { name: 'React.js' },
    { name: 'Angular' },
    { name: 'Sencha Ext JS' },
    { name: 'Vue.js', level: 'Beginner' },
    { name: 'Next.js', level: 'Beginner' },
    { name: 'JavaScript (ES6+)' },
    { name: 'TypeScript' },
    { name: 'HTML5' },
    { name: 'CSS' },
    { name: 'Tailwind CSS' },
    { name: 'Single Page Applications' },
    { name: 'Redux' },
    { name: 'React Context API' },
    { name: 'NgRx' },
    { name: 'RESTful APIs' },
    { name: 'WebSockets' },
    { name: 'Web3 & Wallet Integrations' },
    { name: 'Amplitude Analytics' },
    { name: 'Life Sciences' },
    { name: 'Automotive' },
    { name: 'Webpack' },
    { name: 'Vercel' },
    { name: 'CI/CD' },
    { name: 'Jasmine' },
    { name: 'Karma' },
    { name: 'Agile / Scrum' },
    { name: 'Code Reviews' },
    { name: 'Figma-to-Code' },
    { name: 'Performance Optimization' },
  ],
  experience: [
    {
      company: 'Shlenpower (SPG Marketing L.L.C)',
      role: 'Frontend Developer',
      location: 'Dubai, UAE',
      period: 'Feb 2026 — Present',
      highlights: [
        'Engineered highly interactive SPAs using React and TypeScript for decentralized Web3 operations.',
        'Integrated secure Web3 wallet connectivity via RainbowKit, enabling authentication and multi-step blockchain transaction flows.',
        'Optimized asynchronous data streaming and WebSockets to present real-time transaction updates on user dashboards.',
        'Integrated Amplitude analytics for the marketing team, enabling user-behavior tracking and data-driven marketing analysis.',
        'Partnered with backend and smart contract engineering teams to align API contracts and secure frontend user interactions.',
      ],
    },
    {
      company: 'Cognizant Technology Solutions',
      role: 'Senior Frontend Developer',
      location: 'India',
      period: 'Jul 2020 — Dec 2025',
      highlights: [
        'Developed and scaled remote monitoring dashboards for clinical laboratory equipment, automating critical alert triggers and device-service workflows.',
        'Built an enterprise-grade after-sales parts management system with 3D image components and global localization ($i18n$), improving asset visibility and stakeholder satisfaction.',
        'Spearheaded user-dashboard development for a large-scale legacy migration to a modern IoT platform (ThingWorx), ensuring seamless workflow continuity for global users.',
        'Improved core application rendering speeds and reduced load times by 25% through lazy loading, state caching, and DOM performance tuning.',
        'Created reusable component libraries, mentored junior developers, and conducted unit testing (Jasmine/Karma) with QA during UAT for zero-defect releases.',
      ],
    },
  ],
  projects: [
    {
      title: 'RestaurantPro',
      stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Razorpay'],
      description:
        'Full-stack restaurant management platform with role-based access control and integrated payment processing.',
      highlights: [
        'Developed a responsive MERN-stack application with role-based access control (RBAC).',
        'Integrated Razorpay for client-side payment processing.',
        'Built reusable React components and REST API integrations.',
      ],
    },
    {
      title: 'Instrument Health Suite',
      stack: ['Vue.js', 'ThingWorx'],
      description: 'Life Sciences remote monitoring dashboards for clinical laboratory equipment.',
      highlights: [
        'Built dashboards for equipment health monitoring across clinical laboratory environments.',
        'Automated critical alert triggers and device-service workflows to reduce issue-resolution time.',
        'Implemented login, alerts, and service workflows for non-technical end users.',
      ],
    },
    {
      title: 'After-Sales Parts Application',
      stack: ['Angular', 'Sencha Ext JS'],
      description: 'Enterprise automotive parts management with 3D visualization and global localization.',
      highlights: [
        'Built an enterprise-grade parts management system with 3D image components.',
        'Implemented global localization ($i18n$) for international stakeholder access.',
        'Enhanced asset visibility and stakeholder satisfaction across the supply chain.',
      ],
    },
    {
      title: 'IoT Platform Migration',
      stack: ['ThingWorx'],
      description: 'Large-scale legacy IoT system migration to a modern platform.',
      highlights: [
        'Spearheaded user-dashboard development for legacy-to-ThingWorx migration.',
        'Secured seamless workflow continuity for global users during platform transition.',
        'Developed workflow tracking and monitoring interfaces for IoT operations.',
      ],
    },
  ],
  education: [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Amrita Vishwa Vidyapeetham',
      period: '2020',
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Amrita Vishwa Vidyapeetham',
      period: '2018',
    },
  ],
  certifications: [
    {
      name: 'Full Stack Developer (MERN Stack) — Illinois Technology (via Entri Elevate) (2025)',
      url: 'https://www.credly.com/badges/13c739bd-5491-4686-ada7-ff3d4951d671',
    },
    {
      name: 'Mastering Sencha Ext JS — Udemy (2023)',
      url: 'https://www.udemy.com/certificate/UC-c16788d8-0178-45c8-9524-f83cb5d374b2/',
    },
  ],
};
