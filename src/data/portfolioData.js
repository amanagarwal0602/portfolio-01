export const profile = {
  name: 'Amit Agarwal',
  monogram: 'AA',
  tagline: 'B.Tech CSE Student · QA & Testing · 3★ CodeChef',
  objective:
    'CS undergraduate focused on software QA, AI data quality, and reliable delivery. Paid internship experience across CVAT validation and team coordination.',
  location: 'Vijayawada, India',
  email: 'amanagarwal0602@gmail.com',
  phone: '+91 92768 0904',
  phoneHref: 'tel:+91927680904',
  linkedin: 'https://linkedin.com/in/amit-agarwal-7a14a9202',
  github: 'https://github.com/amanagarwal0602',
};

export const heroStats = [
  { label: 'Current CGPA', value: '8.95', sub: 'Year 1: 9.35 / 10' },
  { label: 'Project Revenue', value: '$15K', sub: 'MidCentury Labs' },
  { label: 'Paid Earnings', value: '$7K', sub: 'AI Data & QA' },
  { label: 'LeetCode Solved', value: '115+', sub: '3★ CodeChef' },
];

export const orbitalMilestones = [
  {
    id: 'midcentury',
    sector: 'EXPERIENCE',
    planetName: 'MidCentury Labs',
    title: 'Paid Intern — AI Data Operations',
    organization: 'MidCentury Labs Inc. (USA)',
    period: '2026',
    location: 'Remote',
    badge: 'Paid Internship',
    metrics: ['$15K Revenue', '$7K Earned', '21 Keypoints'],
    highlights: [
      'Onboarded, trained, and coordinated AI annotation contributors.',
      'Validated 21 hand-tracking keypoints in CVAT for computer vision.',
      'Supported $15K project revenue; earned $7K in paid operations.',
      'Reviewed accuracy, guideline compliance, and on-time delivery.',
    ],
    theme: {
      core: 'radial-gradient(circle at 32% 30%, #fff4d6 0%, #e6b86a 28%, #9f5b1e 68%, #2a1406 100%)',
      accent: '#D4AF7F',
      ring: true,
    },
  },
  {
    id: 'voice-ai',
    sector: 'EXPERIENCE',
    planetName: 'AI Voice Data',
    title: 'AI Voice Contributor',
    organization: 'Jeenie, Chorus & AI Data Projects',
    period: '2024 – 2025',
    location: 'Remote',
    badge: 'Data QA',
    metrics: ['Hindi & English', 'Speech AI'],
    highlights: [
      'Contributed Hindi & English speech datasets for ASR training.',
      'Performed annotation and multilingual dataset quality checks.',
    ],
    theme: {
      core: 'radial-gradient(circle at 30% 28%, #d7f9ff 0%, #26b4db 34%, #0a638f 70%, #041d30 100%)',
      accent: '#38BDF8',
      ring: false,
    },
  },
  {
    id: 'sih-2025',
    sector: 'LEADERSHIP',
    planetName: 'SIH 2025',
    title: 'Team Leader — Smart India Hackathon',
    organization: 'KL University',
    period: '2025',
    location: 'Vijayawada',
    badge: 'Team Lead',
    metrics: ['Problem Solving', 'Execution'],
    highlights: [
      'Led student team in problem analysis and solution architecture.',
      'Coordinated discussions and end-to-end prototype delivery.',
    ],
    theme: {
      core: 'radial-gradient(circle at 30% 28%, #ffd7c2 0%, #f06d44 35%, #8a231c 72%, #24070a 100%)',
      accent: '#FB923C',
      ring: true,
    },
  },
  {
    id: 'kl-university',
    sector: 'EDUCATION',
    planetName: 'KL University',
    title: 'B.Tech — Computer Science Engineering',
    organization: 'KL University',
    period: '2024 – Present',
    location: 'Vijayawada',
    badge: '8.95 CGPA',
    metrics: ['Current: 8.95 / 10', 'Year 1: 9.35 / 10'],
    highlights: [
      'Focus: Data Structures, Algorithms & QA Engineering.',
      'Active competitive programmer and SIH 2025 team leader.',
    ],
    theme: {
      core: 'radial-gradient(circle at 32% 30%, #e0e7ff 0%, #6366f1 36%, #1e2975 72%, #0a0f2c 100%)',
      accent: '#818CF8',
      ring: true,
    },
  },
  {
    id: 'nd-kothari',
    sector: 'EDUCATION',
    planetName: 'HSC (PCM)',
    title: 'Higher Secondary (PCM)',
    organization: 'ND Kothari English School',
    period: '2023',
    location: 'Surat, Gujarat',
    badge: 'PCM',
    metrics: ['Physics · Chemistry · Math'],
    highlights: [
      'Core PCM curriculum with analytical problem-solving focus.',
      'JEE preparation at Physics Wallah Institute.',
    ],
    theme: {
      core: 'radial-gradient(circle at 32% 28%, #f8fafc 0%, #94a3b8 38%, #475569 72%, #0f172a 100%)',
      accent: '#CBD5E1',
      ring: false,
    },
  },
];

export const projects = [
  {
    id: 'community-platform',
    code: '01',
    category: 'Web App',
    status: 'In Progress',
    title: 'Community Management Platform',
    year: '2026',
    context: 'Full-Stack Workflow',
    stack: ['Node.js', 'Express.js', 'MongoDB', 'EJS'],
    highlights: [
      'Community operations and contributor coordination workflows.',
      'Server-rendered EJS frontend with Express.js & MongoDB.',
    ],
    theme: {
      core: 'radial-gradient(circle at 32% 28%, #d1fae5 0%, #10b981 36%, #065f46 72%, #022c22 100%)',
      accent: '#34D399',
    },
  },
  {
    id: 'adaptive-headlight',
    code: '02',
    category: 'IoT',
    status: 'Completed',
    title: 'Adaptive Headlight System',
    year: '2024',
    context: 'FIS Tech Expo · Vijayawada',
    stack: ['IoT', 'Sensors', 'Embedded C'],
    highlights: [
      'Auto-adjusts headlight intensity from sensor input.',
      'Showcased live at FIS Tech Expo 2024.',
    ],
    theme: {
      core: 'radial-gradient(circle at 32% 28%, #fef3c7 0%, #f59e0b 38%, #92400e 74%, #2d1203 100%)',
      accent: '#FBBF24',
    },
  },
  {
    id: 'quiz-system-c',
    code: '03',
    category: 'C',
    status: 'Completed',
    title: 'Online Quiz System in C',
    year: '2023',
    context: 'Personal Project',
    stack: ['C', 'Timers', 'Scoring'],
    highlights: [
      'Console quiz engine with timed question rounds.',
      'Automated scoring with modular C structure.',
    ],
    theme: {
      core: 'radial-gradient(circle at 32% 28%, #ede9fe 0%, #8b5cf6 38%, #4c1d95 74%, #1e0a3f 100%)',
      accent: '#A78BFA',
    },
  },
  {
    id: 'hervoice',
    code: '04',
    category: 'Community',
    status: 'In Progress',
    title: 'HerVoice Platform',
    year: '2025',
    context: 'KL University Project',
    stack: ['HTML', 'CSS', 'JavaScript', 'UX'],
    highlights: [
      'Digital network and storytelling platform celebrating women.',
      'Interactive hero modal login flow with admin and user views.',
    ],
    githubUrl: 'https://github.com/amanagarwal0602/Her-Voice',
    theme: {
      core: 'radial-gradient(circle at 32% 28%, #fce7f3 0%, #ec4899 38%, #831843 74%, #2d0517 100%)',
      accent: '#F472B6',
    },
  },
  {
    id: 'neonbot-chatbot',
    code: '05',
    category: 'AI / Python',
    status: 'Completed',
    title: 'NeonBot — Streaming AI Chatbot',
    year: '2026',
    context: 'Open-Source Python CLI',
    stack: ['Python', 'Groq API', 'OpenAI SDK', 'Transformers'],
    highlights: [
      'Streaming terminal chatbot powered by Groq OpenAI-compatible API.',
      'Auto-summarizes conversation history every 5 turns with token tracking.',
    ],
    githubUrl: 'https://github.com/amanagarwal0602/Chat_Bot',
    theme: {
      core: 'radial-gradient(circle at 32% 28%, #e0f2fe 0%, #38bdf8 36%, #0369a1 72%, #082f49 100%)',
      accent: '#38BDF8',
    },
  },
  {
    id: 'pathwise-fsad',
    code: '06',
    category: 'Full-Stack',
    status: 'Completed',
    title: 'PathWise Career Guidance Platform',
    year: '2026',
    context: 'FSAD Full-Stack Application',
    stack: ['React', 'Spring Boot', 'MySQL', 'JWT'],
    highlights: [
      'Career guidance and counseling platform with role-based routing.',
      'Java 21 Spring Boot backend with Security, WebSocket, and MySQL/H2.',
    ],
    githubUrl: 'https://github.com/amanagarwal0602/PathWise-FSAD',
    liveUrl: 'https://path-wise-fsad.vercel.app',
    theme: {
      core: 'radial-gradient(circle at 32% 28%, #e0e7ff 0%, #6366f1 36%, #312e81 74%, #1e1b4b 100%)',
      accent: '#818CF8',
    },
  },
  {
    id: 'soa-food-ordering',
    code: '07',
    category: 'Microservices',
    status: 'Completed',
    title: 'SOA Food Ordering Microservices',
    year: '2026',
    context: 'Service-Oriented Architecture',
    stack: ['Spring Cloud', 'React', 'Docker', 'Terraform'],
    highlights: [
      'Microservices setup with API Gateway, Eureka, Cafe, Menu & Order services.',
      'Containerized via Docker Compose with Terraform GCP deployment scripts.',
    ],
    githubUrl: 'https://github.com/amanagarwal0602/SOA_Project',
    theme: {
      core: 'radial-gradient(circle at 32% 28%, #ffedd5 0%, #fb923c 36%, #9a3412 74%, #431407 100%)',
      accent: '#FB923C',
    },
  },
  {
    id: 'lumiere-cafe',
    code: '08',
    category: 'Web App',
    status: 'Completed',
    title: 'Lumière Café Management System',
    year: '2026',
    context: 'Serverless Web Experience',
    stack: ['React', 'Tailwind CSS', 'Framer Motion', 'Node.js'],
    highlights: [
      'UK-style café site with categorized menus, gallery lightbox & reservations.',
      'Includes QR code support, RBAC controls, and an admin management panel.',
    ],
    githubUrl: 'https://github.com/amanagarwal0602/randomcafe',
    liveUrl: 'https://premium-cafe-rho.vercel.app',
    theme: {
      core: 'radial-gradient(circle at 32% 28%, #fef9c3 0%, #d4af7f 36%, #78350f 74%, #291304 100%)',
      accent: '#D4AF7F',
    },
  },
  {
    id: 'internship-hub',
    code: '09',
    category: 'Web App',
    status: 'Completed',
    title: 'InternHub Management Platform',
    year: '2025',
    context: 'Remote Internship System',
    stack: ['React', 'Vite', 'React Router', 'MongoDB'],
    highlights: [
      'Student task management with automatic progress tracking and dashboards.',
      'Mentor evaluation panel for monitoring student submissions and feedback.',
    ],
    githubUrl: 'https://github.com/amanagarwal0602/internship-hub',
    liveUrl: 'https://internship-hub-rho.vercel.app',
    theme: {
      core: 'radial-gradient(circle at 32% 28%, #ccfbf1 0%, #14b8a6 36%, #115e59 74%, #042f2e 100%)',
      accent: '#2DD4BF',
    },
  },
  {
    id: 'loan-management-system',
    code: '10',
    category: 'Web App',
    status: 'Completed',
    title: 'Loan Management System',
    year: '2025',
    context: 'React Analytics Dashboard',
    stack: ['React', 'Vite', 'Chart.js', 'React Router'],
    highlights: [
      'Tracks loan workflows, applications, and repayment statuses smoothly.',
      'Interactive Chart.js visualizations built with React 19 and Vite.',
    ],
    githubUrl: 'https://github.com/amanagarwal0602/Loan-Management-System',
    liveUrl: 'https://loan-management-system-amber.vercel.app',
    theme: {
      core: 'radial-gradient(circle at 32% 28%, #f1f5f9 0%, #94a3b8 38%, #334155 74%, #0f172a 100%)',
      accent: '#CBD5E1',
    },
  },
  {
    id: 'student-result-analysis',
    code: '11',
    category: 'Web App',
    status: 'Prototype',
    title: 'Student Result Analysis Dashboard',
    year: '2025',
    context: 'Multi-Role Academic Portal',
    stack: ['HTML', 'CSS', 'JavaScript'],
    highlights: [
      'Dedicated portals for Admin, Faculty, Student, and Public views.',
      'Organizes academic performance and result analysis cleanly.',
    ],
    githubUrl: 'https://github.com/amanagarwal0602/Student_Result_Analysis',
    theme: {
      core: 'radial-gradient(circle at 32% 28%, #fae8ff 0%, #c084fc 38%, #6b21a8 74%, #2e1065 100%)',
      accent: '#C084FC',
    },
  },
];

export const skillConstellations = [
  {
    id: 'languages',
    title: 'Languages',
    code: '01',
    accent: '#D4AF7F',
    items: ['C', 'C++', 'Java', 'Python'],
  },
  {
    id: 'core-cs',
    title: 'Core CS',
    code: '02',
    accent: '#38BDF8',
    items: ['Data Structures', 'Algorithms', 'Problem Solving'],
  },
  {
    id: 'tools',
    title: 'Tools',
    code: '03',
    accent: '#818CF8',
    items: ['Git', 'GitHub', 'CVAT'],
  },
  {
    id: 'ai-qa',
    title: 'AI & Quality',
    code: '04',
    accent: '#34D399',
    items: ['Computer Vision', 'AI Data Annotation', 'Quality Validation'],
  },
];

export const softSkills = [
  'Leadership',
  'Communication',
  'Analytical Thinking',
  'Attention to Detail',
  'Team Coordination',
  'Time Management',
];

export const spokenLanguages = [
  { name: 'English', level: 'Fluent' },
  { name: 'Hindi', level: 'Native' },
  { name: 'Gujarati', level: 'Native' },
];

export const competitiveStats = [
  {
    id: 'codechef',
    platform: 'CodeChef',
    headline: '3-Star',
    subtitle: 'Rated Programmer',
    detail: 'Timed algorithmic contests & optimization.',
    color: '#D4AF7F',
  },
  {
    id: 'leetcode',
    platform: 'LeetCode',
    headline: '115+',
    subtitle: 'Problems Solved',
    detail: 'DSA, edge cases & clean logic.',
    color: '#38BDF8',
  },
];

export const impactMetrics = [
  { label: 'Current CGPA', value: 8.95, decimals: 2, suffix: '/10', note: 'Year 1: 9.35' },
  { label: 'Project Revenue', value: 15, decimals: 0, prefix: '$', suffix: 'K', note: 'MidCentury Labs' },
  { label: 'Paid Earnings', value: 7, decimals: 0, prefix: '$', suffix: 'K', note: 'AI Data & QA' },
  { label: 'Keypoints Validated', value: 21, decimals: 0, suffix: '', note: 'CVAT Hand Tracking' },
];

export const certificatesRepoUrl = 'https://github.com/amanagarwal0602/My_Certificates';

export const certificates = [
  {
    id: 'aws-saa',
    title: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services',
    date: 'Oct 2026',
    tag: 'Cloud',
    accent: '#fb923c',
    pdfUrl:
      'https://github.com/amanagarwal0602/My_Certificates/blob/main/AWS_Solutions_Architect_Associate.pdf',
  },
  {
    id: 'aws-ccp',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    date: 'Jun 2026',
    tag: 'Cloud',
    accent: '#f59e0b',
    pdfUrl:
      'https://github.com/amanagarwal0602/My_Certificates/blob/main/AWS_Cloud_Practitioner.pdf',
  },
  {
    id: 'servicenow-cis-df',
    title: 'CIS – Data Foundations (CMDB & CSDM)',
    issuer: 'ServiceNow',
    date: 'Jul 2026',
    tag: 'Enterprise',
    accent: '#34d399',
    pdfUrl:
      'https://github.com/amanagarwal0602/My_Certificates/blob/main/ServiceNow_CIS_Data_Foundations.pdf',
  },
  {
    id: 'midcentury-intern',
    title: 'AI Training Intern — Paid Internship',
    issuer: 'MidCentury Labs, Inc.',
    date: 'Jul 2026',
    tag: 'Internship',
    accent: '#d4af7f',
    pdfUrl:
      'https://github.com/amanagarwal0602/My_Certificates/blob/main/MidCentury_Labs_Internship_Certificate.pdf',
  },
  {
    id: 'deloitte-data',
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte · Forage',
    date: 'Nov 2025',
    tag: 'Analytics',
    accent: '#38bdf8',
    pdfUrl:
      'https://github.com/amanagarwal0602/My_Certificates/blob/main/Deloitte_Data_Analytics_Job_Simulation.pdf',
  },
  {
    id: 'umich-postgresql',
    title: 'Database Design & Basic SQL in PostgreSQL',
    issuer: 'University of Michigan · Coursera',
    date: 'Jul 2025',
    tag: 'Database',
    accent: '#818cf8',
    pdfUrl:
      'https://github.com/amanagarwal0602/My_Certificates/blob/main/PostgreSQL_Database_Design_Coursera.pdf',
  },
  {
    id: 'sih-2025',
    title: 'Smart India Hackathon 2025 (Internal Round)',
    issuer: 'KL University · MoE',
    date: '2025',
    tag: 'Hackathon',
    accent: '#f472b6',
    pdfUrl:
      'https://github.com/amanagarwal0602/My_Certificates/blob/main/Smart_India_Hackathon_2025.pdf',
  },
];
