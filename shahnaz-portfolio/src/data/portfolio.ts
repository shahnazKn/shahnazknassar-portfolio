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

export interface PortfolioData {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  linkedin: string;
  linkedinUrl: string;
  summary: string;
  navLinks: NavLink[];
  skills: string[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  education: EducationItem[];
  certifications: string[];
}

export const portfolioData: PortfolioData = {
  name: 'Shahnaz K Nassar',
  title: 'Frontend Developer | Software Engineer',
  location: 'Dubai, UAE',
  email: 'shahnazknassar@gmail.com',
  phone: '+971 *** *** 469',
  linkedin: 'linkedin.com/in/shahnaz-k-nassar',
  linkedinUrl: 'https://linkedin.com/in/shahnaz-k-nassar',
  summary:
    'Software Engineer with 6+ years of frontend development experience building scalable web applications using React, Angular, and TypeScript. Experienced in developing Single Page Applications (SPAs), integrating Web3 wallets, and handling blockchain-based transactions. Strong in creating reusable components, optimizing performance, and implementing responsive UI from Figma designs.',
  navLinks: [
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],
  skills: [
    'JavaScript',
    'TypeScript',
    'React.js',
    'Angular',
    'Vue.js',
    'Ext JS',
    'HTML5',
    'CSS3',
    'Tailwind CSS',
    'Styled Components',
    'SPA Architecture',
    'Responsive Design',
    'REST APIs',
    'WebSockets',
    'NgRx',
    'Webpack',
    'Git',
    'Jenkins',
    'CI/CD',
    'Jasmine',
    'Figma-to-Code',
    'Performance Optimization',
    'Accessibility (ARIA)',
    'Web3 / RainbowKit',
    'Agile Development',
  ],
  experience: [
    {
      company: 'Shlenpower (SPG Marketing L.L.C)',
      role: 'Frontend Developer',
      location: 'Dubai, UAE',
      period: 'Feb 2026 — Present',
      highlights: [
        'Develop interactive SPAs using React and TypeScript.',
        'Build reusable, responsive UI components.',
        'Integrate Web3 wallet connectivity using RainbowKit.',
        'Implement wallet authentication and blockchain transaction flows.',
        'Handle asynchronous data and real-time transaction updates.',
        'Collaborate with backend and blockchain teams for API and Web3 integration.',
      ],
    },
    {
      company: 'Cognizant Technology Solutions',
      role: 'Frontend Developer',
      location: 'India',
      period: 'Jul 2020 — Nov 2025',
      highlights: [
        'Built and maintained frontend applications using Angular, React, and Ext JS.',
        'Integrated REST APIs and implemented role-based UI flows.',
        'Improved performance through lazy loading, caching, and optimized rendering.',
        'Developed modular components and complex form validations.',
        'Worked with NgRx for state management in Angular applications.',
        'Converted Figma designs into responsive UI components.',
        'Supported CI/CD workflows and deployment using Jenkins.',
        'Created unit tests using Jasmine and supported UAT activities.',
      ],
    },
  ],
  projects: [
    {
      title: 'RestaurantPro',
      stack: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS', 'Razorpay'],
      description: 'Full-stack restaurant management platform with role-based access.',
      highlights: [
        'Built responsive UI with reusable React components.',
        'Implemented authentication and REST API integration.',
        'Integrated Razorpay for payment processing.',
        'Deployed using CI/CD pipelines.',
      ],
    },
    {
      title: 'Parts Editing Application',
      stack: ['Angular'],
      description: 'After-sales parts management with 3D visualization.',
      highlights: [
        'Implemented 3D image viewing capabilities.',
        'Built service ticket raising workflows.',
      ],
    },
    {
      title: 'Instrument Health Suite',
      stack: ['Vue', 'ThingWorx'],
      description: 'Lab equipment monitoring dashboards.',
      highlights: [
        'Built dashboards for equipment health monitoring.',
        'Implemented login, alerts, and service workflows.',
      ],
    },
    {
      title: 'Axeda Migration App',
      stack: ['ThingWorx'],
      description: 'Legacy IoT system migration to modern platform.',
      highlights: [
        'Migrated legacy system to new IoT platform.',
        'Developed user dashboards and workflow tracking.',
      ],
    },
  ],
  education: [
    {
      degree: 'Masters in Computer Application (MCA)',
      institution: 'Amrita Vishwa Vidyapeetham',
      period: '2018 — 2020',
    },
    {
      degree: 'Bachelors in Computer Application (BCA)',
      institution: 'Amrita Vishwa Vidyapeetham',
      period: '2015 — 2018',
    },
    {
      degree: 'Higher Secondary (CBSE)',
      institution: 'Al Ameen Public School, Ernakulam, India',
      period: '2015',
    },
  ],
  certifications: [
    'Full Stack Developer (MERN Stack) — Illinois Technology via Entri Elevate (2025)',
    'Mastering Sencha Ext JS — Udemy (2025)',
    'ThingWorx Fundamental & Professional — PTC University',
  ],
};
