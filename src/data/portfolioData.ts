import {
  AchievementItem,
  CertificationItem,
  EducationEntry,
  ExperienceItem,
  LeadershipOrganization,
  NavItem,
  ProfileConfig,
  ProjectItem,
  SkillCategory,
} from '../types/portfolio';

export const PROFILE_CONFIG: ProfileConfig = {
  name: 'Mahalakshmi Gopinath',
  shortBrand: 'Mahalakshmi Gopinath',
  headline: 'Building Ideas Into Intelligent Digital Experiences.',
  professionalTitle:
    'Computer Science Engineering Student | AI & ML Enthusiast | Developer',
  introduction:
    "I'm a Computer Science Engineering student passionate about technology, artificial intelligence and building meaningful digital experiences. I enjoy turning ideas into functional applications, exploring new technologies and creating solutions that combine creativity with engineering.",
  // Configurable profile photograph path.
  profileImageUrl:
    '/assets/aistudio/WhatsApp_Image_2026-12-09_at_15.39.06_0456b0c9.jpeg',
  profileImageAlt: 'Portrait of Mahalakshmi Gopinath',
  resumeAssetPath: '/resume/Mahalakshmi_Gopinath_Resume.pdf',
  resumeFileName: 'Mahalakshmi_Gopinath_Resume.pdf',
  email: 'mahalakshmi003848@gmail.com',
  phoneDisplay: '+91 8904192188',
  phoneHref: 'tel:+918904192188',
  linkedinUrl: 'https://www.linkedin.com/in/mahalakshmi-gopinath-5b54a5384',
  githubUrl: 'https://github.com/mahalakshmi003848-jpg',
  location: 'Bengaluru, India',
};

export const NAVIGATION_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'education', label: 'Education', href: '#education' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'leadership', label: 'Leadership', href: '#leadership' },
  { id: 'certifications', label: 'Certifications', href: '#certifications' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const EDUCATION_DATA: EducationEntry[] = [
  {
    institution: 'REVA University',
    degree: 'Bachelor of Technology',
    specialization:
      'Computer Science and Engineering – Artificial Intelligence and Machine Learning',
    period: '2025–2029',
    cgpa: '9.0',
    location: 'Bengaluru, Karnataka',
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    subtitle: 'Core languages for algorithmic thinking and application logic',
    items: [
      { name: 'Python', iconKey: 'python' },
      { name: 'C', iconKey: 'c' },
      { name: 'JavaScript', iconKey: 'javascript' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Component architecture, responsive layouts, and modern interfaces',
    items: [
      { name: 'React.js', iconKey: 'react' },
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
      { name: 'Tailwind CSS', iconKey: 'tailwind' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend and Database',
    subtitle: 'Data modeling, persistence, and hosted cloud backends',
    items: [
      { name: 'Supabase', iconKey: 'supabase' },
      { name: 'SQL', iconKey: 'sql' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    subtitle: 'Version control, build tooling, and daily engineering workflow',
    items: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'VS Code', iconKey: 'vscode' },
      { name: 'Vite', iconKey: 'vite' },
    ],
  },
  {
    id: 'interests',
    title: 'Areas of Interest',
    subtitle: 'Foundational domains driving research, projects, and exploration',
    items: [
      { name: 'Artificial Intelligence', iconKey: 'ai' },
      { name: 'Machine Learning', iconKey: 'ml' },
      { name: 'Data Structures and Algorithms', iconKey: 'dsa' },
      { name: 'Web Development', iconKey: 'web' },
    ],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'skillsync-ai',
    title: 'SkillSync AI',
    subtitle: 'Intelligent Skill Gap Analyzer',
    category: 'Web Applications',
    featured: true,
    description:
      "An AI-powered web application that analyzes a user's resume against a target job description, identifies matched, partially matched and missing skills, and helps users understand their skill gaps.",
    overview:
      'Built with a full-stack TypeScript architecture combining React, Vite, and Tailwind CSS on the frontend with Node.js, Express.js, Google Gemini API, Supabase, and PostgreSQL to evaluate resumes, score career readiness, surface skill insights, and organize learning roadmaps.',
    technologies: [
      'React',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'Google Gemini API',
      'Supabase',
      'PostgreSQL',
    ],
    previewImage: '/assets/aistudio/Screenshot_2026-12-09_153447_b298d738.png',
    previewAlt:
      'SkillSync AI workspace overview showing career readiness score and skill distribution',
    screenshots: [
      {
        src: '/assets/aistudio/Screenshot_2026-12-09_153447_b298d738.png',
        alt: 'SkillSync AI workspace overview with career readiness and skill distribution breakdown',
        caption: 'Overview — Career Readiness & Skill Distribution',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-12-09_153454_30ae310e.png',
        alt: 'SkillSync AI resume upload and target role analysis screen',
        caption: 'New Analysis — Resume Upload & Role Evaluation',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-12-09_153501_4f6f5056.png',
        alt: 'SkillSync AI skill insights view detailing matched, partial, and missing skills',
        caption: 'Skill Insights — Matched, Partial & Missing Skills',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-12-09_153506_359448de.png',
        alt: 'SkillSync AI personalized learning roadmap view with prioritized phases',
        caption: 'Learning Roadmap — Prioritized Skill Gap Plan',
      },
    ],
    githubUrl: 'https://github.com/mahalakshmi003848-jpg/SKILLSYNC',
    liveUrl: 'https://skillsync-virid.vercel.app/',
  },
  {
    id: 'taskflow',
    title: 'TaskFlow',
    subtitle: 'Intelligent Task Management Platform',
    category: 'Web Applications',
    featured: true,
    description:
      'A premium AI-powered productivity and task management application designed to help users organize tasks, manage projects, track deadlines and improve productivity.',
    overview:
      'TaskFlow brings together structured project workflows, deadline visibility, and Gemini AI assistance inside a responsive React and Supabase architecture styled with Tailwind CSS.',
    technologies: ['React', 'Supabase', 'Gemini AI', 'Tailwind CSS'],
    previewImage: '/src/assets/images/project_taskflow_preview_1796228500911.jpg',
    previewAlt: 'TaskFlow intelligent task management workspace interface preview',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'spendwise',
    title: 'SpendWise',
    subtitle: 'Personal Expense Tracker',
    category: 'Web Applications',
    featured: true,
    description:
      'A personal finance application designed to help users manage expenses, organize financial information and monitor spending.',
    overview:
      'SpendWise focuses on clarity in everyday financial tracking—enabling users to record expenses, categorize financial entries, and review spending habits through a fast Vite and React interface.',
    technologies: ['React', 'JavaScript', 'Vite', 'CSS'],
    previewImage: '/src/assets/images/project_spendwise_preview_1796228501308.jpg',
    previewAlt: 'SpendWise personal expense tracking application preview',
    githubUrl: 'https://github.com/mahalakshmi003848-jpg/spendwise',
    liveUrl: null,
  },
  {
    id: 'campus-connect',
    title: 'Campus Connect',
    subtitle: 'Campus Community Platform',
    category: 'Web Applications',
    description:
      'A student-focused web application designed to connect students with campus events, clubs and opportunities.',
    overview:
      'Campus Connect centralizes student club updates, campus events, and student opportunities in a unified React and Supabase experience built around university community engagement.',
    technologies: ['React', 'Supabase'],
    previewImage: '/src/assets/images/project_campus_connect_preview_1796228502517.jpg',
    previewAlt: 'Campus Connect university events and clubs portal preview',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'ipl-ticket-booking',
    title: 'IPL Ticket Booking',
    subtitle: 'Cricket Match Ticket Booking Web App',
    category: 'Web Applications',
    description:
      'A web-based cricket ticket booking application built for browsing fixtures and managing match bookings.',
    overview:
      'Developed with React, Vite, and Supabase to deliver an interactive web-based cricket ticket reservation flow with structured match and booking views.',
    technologies: ['React', 'Vite', 'Supabase'],
    previewImage: '/src/assets/images/project_ipl_booking_preview_1796228502290.jpg',
    previewAlt: 'IPL Ticket Booking stadium seat selection interface preview',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'ocr-text-detection',
    title: 'OCR Text Detection',
    subtitle: 'Optical Character Recognition Pipeline',
    category: 'AI & Computer Vision',
    description:
      'A Python-based Optical Character Recognition project that extracts text from images.',
    overview:
      'Built using Python, Tesseract OCR, OpenCV, and image processing libraries to preprocess visual inputs and accurately extract readable text from image documents.',
    technologies: [
      'Python',
      'Tesseract OCR',
      'OpenCV',
      'Image Processing Libraries',
    ],
    previewImage: '/src/assets/images/project_ocr_detection_preview_1796228502274.jpg',
    previewAlt: 'OCR Text Detection document scanning and text extraction visualization',
    githubUrl: null,
    liveUrl: null,
  },
  {
    id: 'rule-based-ai-chatbot',
    title: 'Rule-Based AI Chatbot',
    subtitle: 'Conversational Logic Internship Project',
    category: 'AI & Computer Vision',
    description:
      'A rule-based chatbot developed as part of internship project work.',
    overview:
      'Implemented in Python during the Artificial Intelligence Internship at DecodeLabs, focusing on structured intent matching and deterministic conversational responses.',
    technologies: ['Python'],
    previewImage: '/src/assets/images/project_ai_chatbot_preview_1796228504544.jpg',
    previewAlt: 'Rule-Based AI Chatbot conversational decision flow preview',
    githubUrl: null,
    liveUrl: null,
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'decodelabs',
    organization: 'DecodeLabs',
    role: 'Artificial Intelligence Internship',
    summary:
      'Applied Python and foundational AI techniques through hands-on project development spanning rule-based conversational systems and computer vision text extraction.',
    projects: [
      {
        name: 'Rule-Based AI Chatbot',
        detail:
          'Developed a Python-based rule-driven conversational chatbot designed around structured query matching and response logic.',
      },
      {
        name: 'OCR Text Detection',
        detail:
          'Built an Optical Character Recognition workflow using Python, Tesseract OCR, OpenCV, and image processing libraries to extract text from images.',
      },
    ],
  },
];

export const LEADERSHIP_ORGANIZATIONS: LeadershipOrganization[] = [
  {
    id: 'aifi',
    organization: 'AIFI',
    role: 'Marketing Co-Lead',
    badgeText: 'Current Leadership Role',
    logoUrl: null,
    emblemKey: 'aifi',
    accentColor: 'violet',
    description:
      'Driving outreach, brand communication, and creative campaign coordination to foster active student participation and community visibility.',
    focusAreas: [
      'Marketing Strategy',
      'Communication',
      'Creative Coordination',
      'Student Engagement',
    ],
  },
  {
    id: 'face-reva',
    organization: 'FACE – REVA University',
    role: 'Member of FACE Club · Event Management & Technical Team',
    logoUrl: null,
    emblemKey: 'face',
    accentColor: 'cyan',
    description:
      'Contributing across both event execution and technical logistics for university-wide initiatives, supporting seamless collaboration between organizing teams.',
    focusAreas: [
      'Event Coordination',
      'Teamwork',
      'Technical Event Support',
    ],
  },
  {
    id: 'under25-reva',
    organization: 'UNDER25 – REVA',
    role: 'Content Core Member',
    logoUrl: null,
    emblemKey: 'under25',
    accentColor: 'violet',
    description:
      'Crafting compelling student-focused storytelling, editorial concepts, and collaborative creative initiatives across campus experiences.',
    focusAreas: [
      'Content Creation',
      'Student Community Engagement',
      'Creative Collaboration',
    ],
    highlight: 'Under25 Summit – REVA University · Best Summit Award',
  },
  {
    id: 'fractionz',
    organization: 'FRACTIONZ',
    role: 'Band Manager',
    logoUrl: null,
    emblemKey: 'fractionz',
    accentColor: 'cyan',
    description:
      'Leading operational planning, scheduling, event organization, and cross-functional team coordination for creative musical performances.',
    focusAreas: [
      'Team Coordination',
      'Management',
      'Event Organization',
      'Creative Collaboration',
    ],
  },
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: 'udemy-dsa-python',
    title: 'The Complete Data Structures and Algorithms Course in Python',
    provider: 'Udemy',
    focus: 'Algorithmic problem solving, core data structures, and Python implementation',
  },
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    id: 'best-summit-award',
    title: 'Best Summit Award',
    context: 'Under25 Summit – REVA University',
  },
  {
    id: 'academic-cgpa',
    title: 'Academic Achievement: CGPA 9.0',
    context:
      'REVA University · B.Tech Computer Science and Engineering (AI & ML)',
    metric: '9.0',
  },
];
