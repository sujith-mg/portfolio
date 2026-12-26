export interface ProjectMetric {
  label: string;
  value: string;
}

export interface FeatureItem {
  text: string;
  status: 'implemented' | 'planned';
}

export interface Project {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  technologies: string[];
  metrics?: ProjectMetric[];
  features: FeatureItem[];
  note?: string;
  githubUrl: string;
  visualType: 'neurovision' | 'campusbite';
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location?: string;
  period: string;
  scoreLabel: string;
  scoreValue: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  score?: string;
}

export const PROFILE = {
  name: 'Sujith M',
  initials: 'SM',
  eyebrow: 'B.Tech AI & Data Science · Class of 2028',
  title: 'Software Developer · AI/ML Engineer · Data Science',
  intro:
    'I build reliable, measurable AI/ML systems and full-stack web applications—combining deep learning pipelines, clean software engineering, and practical automation.',
  email: 'sujith7134@gmail.com',
  githubUrl: 'https://github.com/sujith-mg',
  githubLabel: 'github.com/sujith-mg',
  linkedinUrl: 'https://www.linkedin.com/in/sujithads/',
  linkedinLabel: 'linkedin.com/in/sujithads',
  resumePath: `${import.meta.env.BASE_URL}Sujith_M_Resume.pdf`,
  resumeFilename: 'Sujith_M_Resume.pdf',
  portraitPath: `${import.meta.env.BASE_URL}profile.jpg`,
  heroStats: [
    { label: 'B.Tech CGPA', value: '7.95' },
    { label: 'Top Model Accuracy', value: '96.31%' },
    { label: 'Internships', value: '02' },
  ],
};

export const PROJECTS: Project[] = [
  {
    id: 'neurovision-ai',
    index: '01',
    title: 'NeuroVision AI',
    subtitle: 'Brain Tumor Detection, Segmentation & Classification',
    category: 'Deep Learning · Computer Vision',
    description:
      'An end-to-end medical imaging web application that classifies brain MRI scans across four categories (Glioma, Meningioma, Pituitary Tumor, and Healthy Brain), segments tumor regions, and surfaces visual explanations via Grad-CAM.',
    technologies: ['Python', 'PyTorch', 'EfficientNet-B0', 'U-Net', 'Grad-CAM', 'OpenCV', 'Streamlit'],
    metrics: [
      { label: 'Classification Accuracy', value: '96.31%' },
      { label: 'Dice Score', value: '0.8213' },
      { label: 'IoU Score', value: '0.7315' },
    ],
    features: [
      { text: '4-class brain MRI classification powered by EfficientNet-B0', status: 'implemented' },
      { text: 'Pixel-level tumor region segmentation using U-Net architecture', status: 'implemented' },
      { text: 'Grad-CAM heatmap overlays for interpretable model predictions', status: 'implemented' },
      { text: 'Interactive Streamlit interface for real-time image inference', status: 'implemented' },
    ],
    note: 'Academic research project intended for educational demonstration only—not for clinical diagnosis.',
    githubUrl: 'https://github.com/sujith-mg/NeuroVision_AI',
    visualType: 'neurovision',
  },
  {
    id: 'campusbite',
    index: '02',
    title: 'CampusBite',
    subtitle: 'Campus Canteen Management System',
    category: 'Full-Stack Web · Product Engineering',
    description:
      'A streamlined campus canteen management system designed to cut peak-hour queues through digital pre-ordering, live order status tracking, QR-based pickup verification, and structured kitchen inventory workflows.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'MySQL', 'PostgreSQL', 'Git'],
    features: [
      { text: 'Digital menu browsing and food pre-ordering flow', status: 'implemented' },
      { text: 'Order status tracking from placement to pickup readiness', status: 'implemented' },
      { text: 'QR-based order verification at the canteen counter', status: 'implemented' },
      { text: 'Inventory management and item availability controls', status: 'implemented' },
      { text: 'Online payment gateway integration', status: 'planned' },
      { text: 'Feedback collection and sales analytics dashboard', status: 'planned' },
    ],
    note: 'Roadmap items are clearly separated above so implemented functionality is distinguished from planned enhancements.',
    githubUrl: 'https://github.com/sujith-mg/Canteen-Management-System-',
    visualType: 'campusbite',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Programming',
    items: ['Python', 'Java', 'C'],
  },
  {
    category: 'AI / ML',
    items: ['Machine Learning', 'Deep Learning', 'CNN', 'PyTorch', 'OpenCV'],
  },
  {
    category: 'Development',
    items: ['HTML', 'CSS', 'JavaScript', 'Streamlit'],
  },
  {
    category: 'Database',
    items: ['MySQL', 'PostgreSQL'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'VS Code'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Machine Learning Intern',
    company: 'CodSoft',
    period: 'Nov 2026 – Present',
    summary:
      'Hands-on machine learning development in Python focused on end-to-end data pipelines and predictive modeling.',
    highlights: [
      'Performed data preprocessing, feature preparation, model training, and evaluation in Python.',
      'Applied core machine learning algorithms to build and validate predictive analytics workflows.',
    ],
  },
  {
    role: 'Web Development Intern',
    company: 'Mechnido',
    period: 'Jun 2026 – Jul 2026',
    summary:
      'Supported frontend engineering tasks and gained practical exposure to structured web application development.',
    highlights: [
      'Built and refined frontend UI components with attention to clean layout and usability.',
      'Strengthened practical software engineering, debugging, and collaborative problem-solving skills.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech — Artificial Intelligence and Data Science',
    institution: 'Velalar College of Engineering and Technology',
    location: 'Erode',
    period: 'Jul 2024 – Present',
    scoreLabel: 'CGPA',
    scoreValue: '7.95',
  },
  {
    degree: 'HSC — Computer Science & Mathematics',
    institution: 'Vivekananda Vidyalaya Matric Hr School',
    period: 'May 2022 – May 2024',
    scoreLabel: 'Score',
    scoreValue: '81%',
  },
  {
    degree: 'SSLC',
    institution: 'Vivekananda Vidyalaya Matric Hr School',
    period: 'May 2021 – May 2022',
    scoreLabel: 'Score',
    scoreValue: '80%',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Human Computer Interaction',
    issuer: 'NPTEL',
    score: '98%',
  },
  {
    title: 'Introduction to Industry 4.0 and Industrial Internet of Things',
    issuer: 'NPTEL',
    score: '78%',
  },
  {
    title: 'IBM Data Analysis with Python',
    issuer: 'Coursera',
  },
  {
    title: 'Hadoop and Spark Developer',
    issuer: 'Simplilearn',
  },
  {
    title: 'Technology Job Simulation',
    issuer: 'Deloitte',
  },
  {
    title: 'Data Visualisation & Analytics Job Simulation',
    issuer: 'Tata Forage',
  },
  {
    title: 'RDBMS PostgreSQL',
    issuer: 'EduPyramids',
    score: '95%',
  },
  {
    title: 'R Programming',
    issuer: 'EduPyramids',
    score: '95%',
  },
];

export const ABOUT = {
  summary:
    'I am a B.Tech Artificial Intelligence and Data Science student at Velalar College of Engineering and Technology, Erode (CGPA 7.95). I enjoy turning ambiguous problems into dependable software—from training and explaining deep learning models to crafting clean, responsive web interfaces.',
  interests: [
    'Software Development & Full-Stack Engineering',
    'Applied AI / ML & Computer Vision',
    'Workflow Automation & Data Systems',
  ],
  objective:
    'Seeking a fresher role as a Software Developer, AI/ML Engineer, or Data Science intern/graduate where I can contribute clean code, ship measurable features, and grow alongside experienced engineering teams.',
};

export const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];
