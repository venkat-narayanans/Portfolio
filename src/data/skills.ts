export interface Skill {
  name: string;
  category: 'AI & Data' | 'Development' | 'Systems & Automation' | 'Specialized';
  level: number; // Percentage
  description: string;
  iconName: string;
  highlight?: string;
  size?: 'large' | 'medium' | 'small';
}

export const SKILLS: Skill[] = [
  {
    name: 'Artificial Intelligence & ML',
    category: 'AI & Data',
    level: 92,
    description: 'Deep Learning, Temporal Graph Neural Networks, Uncertainty Estimation, NLP, and Transformer architectures.',
    iconName: 'BrainCircuit',
    highlight: 'Core Focus',
    size: 'large',
  },
  {
    name: 'Python',
    category: 'AI & Data',
    level: 95,
    description: 'PyTorch, PyTorch Geometric, OpenCV, NumPy, Pandas, FastAPI, and data pipeline optimization.',
    iconName: 'Code2',
    highlight: 'Primary Language',
    size: 'large',
  },
  {
    name: 'React & TypeScript',
    category: 'Development',
    level: 90,
    description: 'Modern SPA development, state management, custom hooks, Tailwind CSS, Framer Motion, and Three.js visuals.',
    iconName: 'Atom',
    highlight: 'Frontend Core',
    size: 'large',
  },
  {
    name: 'Computer Vision',
    category: 'AI & Data',
    level: 88,
    description: 'YOLOv8 object detection, video stream analysis, gesture tracking, image segmentation, and OpenCV pipelines.',
    iconName: 'Eye',
    size: 'medium',
  },
  {
    name: 'Automation & Scripts',
    category: 'Systems & Automation',
    level: 94,
    description: 'Workflow automation, Web scraping, IoT messaging protocols (MQTT), and automated reporting systems.',
    iconName: 'Zap',
    size: 'medium',
  },
  {
    name: 'Backend Architecture',
    category: 'Development',
    level: 86,
    description: 'Node.js, Express, FastAPI, PostgreSQL, MongoDB, REST API design, and authentication flows.',
    iconName: 'Server',
    size: 'medium',
  },
  {
    name: 'Docker & DevOps',
    category: 'Systems & Automation',
    level: 82,
    description: 'Containerization, environment configuration, microservices deployment, and CI/CD automation.',
    iconName: 'Container',
    size: 'small',
  },
  {
    name: 'Git & GitHub Workflow',
    category: 'Systems & Automation',
    level: 92,
    description: 'Version control, collaborative development, pull request reviews, and GitHub Actions pipelines.',
    iconName: 'GitBranch',
    size: 'small',
  },
  {
    name: 'JavaScript (ES6+)',
    category: 'Development',
    level: 92,
    description: 'Asynchronous architecture, DOM manipulation, ES Next features, performance optimization.',
    iconName: 'FileCode',
    size: 'small',
  },
  {
    name: 'Blockchain & Smart Contracts',
    category: 'Specialized',
    level: 78,
    description: 'Decentralized concepts, Web3 integrations, tokenomics basics, and secure ledger principles.',
    iconName: 'ShieldCheck',
    size: 'small',
  },
];
