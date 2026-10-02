export interface ExperienceItem {
  id: string;
  type: 'Education' | 'Internship' | 'Project / Innovation' | 'Hackathon' | 'Research' | 'Career';
  title: string;
  organization: string;
  period: string;
  location: string;
  description: string;
  keyTakeaways: string[];
  badge: string;
}

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'career-tcs',
    type: 'Career',
    title: 'Software & Technology Engineer',
    organization: 'Tata Consultancy Services (TCS)',
    period: 'Current / Career Track',
    location: 'India',
    description: 'Engineering enterprise software applications, scalable cloud components, and automated data processing modules.',
    keyTakeaways: [
      'Delivered production-grade enterprise software modules',
      'Collaborated across cross-functional engineering teams',
      'Maintained high standards for code quality and reliability'
    ],
    badge: 'Current / Career',
  },
  {
    id: 'research-graph-ml',
    type: 'Research',
    title: 'Graph Neural Network Security Research',
    organization: 'Academic & Cybersecurity Research Group',
    period: '2023 - 2024',
    location: 'India',
    description: 'Focused on Uncertainty-Aware Temporal Graph Analytics for Lateral Movement Detection and Attack-Path Reconstruction in large enterprise logs.',
    keyTakeaways: [
      'Published research findings on dynamic threat graph modeling',
      'Engineered Bayesian uncertainty estimation routines',
      'Pioneered novel lateral movement attack path reconstruction algorithms'
    ],
    badge: 'Research Publication Track',
  },
  {
    id: 'hackathons-achievements',
    type: 'Hackathon',
    title: 'Hackathon Winner & Tech Innovator',
    organization: 'Hack the Horizon 2.0 & ICT Academy',
    period: '2023 - 2024',
    location: 'National Competitions',
    description: 'Secured 1st Place at Hack the Horizon 2.0 (Open Track) and got shortlisted in top teams among 5000+ entries at ICT Academy Hackathon.',
    keyTakeaways: [
      'Built 24-48 hour rapid prototypes under extreme time constraints',
      'Presented live technical demonstrations to judges and industry leaders',
      'Won top honors for real-world AI implementation and UX polish'
    ],
    badge: '1st Place & Top Shortlist',
  },
  {
    id: 'projects-milestone',
    type: 'Project / Innovation',
    title: 'Independent Systems & Product Development',
    organization: 'Personal & Open Source Projects',
    period: '2022 - Present',
    location: 'Global',
    description: 'Conceptualized, architected, and built EvaSafe, EV ChargePay, CarbonTrace, and full-stack MERN platforms.',
    keyTakeaways: [
      'Mastered computer vision, IoT telemetry, and sustainability analytics',
      'Bridged backend algorithms with responsive modern web interfaces',
      'Emphasized clean user experience and low latency execution'
    ],
    badge: 'Product Portfolio',
  },
  {
    id: 'ai-internship',
    type: 'Internship',
    title: 'AI & Machine Learning Intern',
    organization: 'AI & Data Science Lab',
    period: '2023',
    location: 'Remote / Hybrid',
    description: 'Engineered custom deep learning vision models, data preprocessing pipelines, and automated feature extraction modules.',
    keyTakeaways: [
      'Optimized neural network inference speeds for edge device deployment',
      'Annotated and preprocessed multi-modal datasets for custom training',
      'Integrated Python ML models with REST APIs'
    ],
    badge: 'AI Internship',
  },
  {
    id: 'education-degree',
    type: 'Education',
    title: 'Bachelor of Engineering in Computer Science / AI',
    organization: 'University Engineering College',
    period: '2020 - 2024',
    location: 'India',
    description: 'Graduated with strong foundations in Data Structures, Algorithms, Machine Learning, Computer Networks, and Software Engineering.',
    keyTakeaways: [
      'Deep academic grounding in computer science principles',
      'Consistently excelled in AI and systems engineering courses',
      'Led student tech clubs and developer hackathon teams'
    ],
    badge: 'B.E. Computer Science',
  },
];
