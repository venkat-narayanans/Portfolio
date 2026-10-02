export interface Project {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  longDescription: string;
  category: 'AI / ML' | 'Full-Stack' | 'Automation & IoT' | 'Security & Research';
  techStack: string[];
  role: string;
  highlights: string[];
  metrics?: string;
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  color: string;
}

export const PROJECTS: Project[] = [
  {
    id: 'lateral-movement-detection',
    number: '01',
    title: 'Uncertainty-Aware Temporal Graph Analytics',
    subtitle: 'Lateral Movement Detection & Attack-Path Reconstruction',
    tagline: 'Deep Graph Neural Network architecture for enterprise intrusion detection and probabilistic threat path forecasting.',
    description: 'A cutting-edge security research system leveraging dynamic temporal graph neural networks to detect lateral movement across network logs and reconstruct complex enterprise attack paths under data uncertainty.',
    longDescription: 'Developed an end-to-end Graph ML pipeline that models enterprise authentication logs as time-evolving heterogeneous graphs. Incorporates Bayesian uncertainty estimation to handle missing sensor events and minimize false alarm rates in complex SOC environments.',
    category: 'Security & Research',
    techStack: ['Python', 'PyTorch Geometric', 'Temporal Graph Networks', 'Scikit-Learn', 'NetworkX', 'Network Logs'],
    role: 'Lead AI Researcher & Systems Architect',
    highlights: [
      'Reconstructed dynamic multi-hop attack graphs with precision metrics',
      'Engineered uncertainty estimation bounds for noisy authentication events',
      'Processed high-throughput temporal log streams efficiently'
    ],
    metrics: '94.8% Detection Precision',
    githubUrl: 'https://github.com/venkat-narayanan',
    liveUrl: '#',
    featured: true,
    color: 'from-blue-600/30 to-cyan-500/20',
  },
  {
    id: 'evasafe',
    number: '02',
    title: 'EvaSafe',
    subtitle: 'AI Safety & Vision Intelligence Engine',
    tagline: 'Computer vision and multi-sensory AI platform designed for real-time industrial hazard monitoring and worker protection.',
    description: 'An intelligent computer vision platform engineered to monitor industrial environments, enforce safety compliance, detect personal protective equipment (PPE) violations, and trigger low-latency alerts.',
    longDescription: 'EvaSafe combines custom YOLO model inference with edge-computing capabilities to stream video feeds, identify workplace hazards, and provide administrators with real-time incident analytics and heatmaps.',
    category: 'AI / ML',
    techStack: ['Python', 'OpenCV', 'PyTorch', 'YOLOv8', 'FastAPI', 'React', 'Tailwind CSS'],
    role: 'AI & Computer Vision Developer',
    highlights: [
      'Implemented real-time video stream pipeline with sub-100ms latency',
      'Trained custom object detection models for PPE and restricted zone intrusion',
      'Built interactive dashboard with incident logging and visual thermal heatmaps'
    ],
    metrics: 'Sub-100ms Inference Latency',
    githubUrl: 'https://github.com/venkat-narayanan',
    liveUrl: '#',
    featured: true,
    color: 'from-emerald-600/30 to-sky-500/20',
  },
  {
    id: 'ev-chargepay',
    number: '03',
    title: 'EV ChargePay',
    subtitle: 'Automated Electric Vehicle Charging & Payment Ecosystem',
    tagline: 'Smart IoT-driven EV charging management platform with automated billing and grid analytics.',
    description: 'A seamless smart energy platform designed to automate EV station reservations, dynamic grid load balancing, and contactless payment settlement for electric vehicle infrastructure.',
    longDescription: 'EV ChargePay links physical charging stations with a cloud control center, allowing EV drivers to find available chargers, reserve slots, monitor real-time charging telemetry, and automate micro-payments securely.',
    category: 'Automation & IoT',
    techStack: ['React', 'Node.js', 'Python', 'MQTT', 'Tailwind CSS', 'PostgreSQL', 'Stripe API'],
    role: 'Full-Stack & IoT Systems Lead',
    highlights: [
      'Architected end-to-end charging station telemetric tracking using MQTT protocols',
      'Designed dynamic price estimation algorithm based on grid load',
      'Integrated instant wallet checkout and digital invoicing system'
    ],
    metrics: 'Integrated IoT + Instant Billing',
    githubUrl: 'https://github.com/venkat-narayanan',
    liveUrl: '#',
    featured: true,
    color: 'from-sky-600/30 to-indigo-500/20',
  },
  {
    id: 'carbontrace',
    number: '04',
    title: 'CarbonTrace',
    subtitle: 'Enterprise Sustainability & Footprint Intelligence',
    tagline: 'Automated carbon accounting platform calculating Scope 1, 2, and 3 emissions for organizations.',
    description: 'An AI-enhanced analytics tool that automates carbon auditing, visualizes supply chain environmental impact, and generates compliance-ready sustainability scorecards.',
    longDescription: 'CarbonTrace parses raw utility logs, fuel consumption records, and logistics data into standard CO2 equivalent metrics, giving decision-makers actionable decarbonization roadmaps.',
    category: 'Full-Stack',
    techStack: ['TypeScript', 'React', 'Python', 'FastAPI', 'Chart.js', 'PostgreSQL', 'Tailwind CSS'],
    role: 'Full-Stack Developer & Data Architect',
    highlights: [
      'Automated data parser converting operational logs into CO2e metrics',
      'Built interactive ESG breakdown charts and target forecasting engines',
      'Created downloadable automated sustainability compliance PDF reports'
    ],
    metrics: 'Automated CO2e Accounting',
    githubUrl: 'https://github.com/venkat-narayanan',
    liveUrl: '#',
    featured: true,
    color: 'from-teal-600/30 to-violet-500/20',
  },
  {
    id: 'mern-exam-platform',
    number: '05',
    title: 'MERN Online Exam Platform',
    subtitle: 'Secure Educational Testing & Assessment Portal',
    tagline: 'Scalable assessment platform featuring timed evaluations, automated grading, and proctoring analytics.',
    description: 'A robust web platform designed for institutional examinations, supporting multi-tenant user roles, randomized question pools, and real-time performance analytics.',
    longDescription: 'Engineered with the MERN stack to deliver high reliability during concurrent exam sessions, complete with anti-cheat tab monitoring, auto-submission timers, and granular breakdown reports.',
    category: 'Full-Stack',
    techStack: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JWT', 'Tailwind CSS'],
    role: 'Full-Stack Engineer',
    highlights: [
      'Handled concurrent student sessions with zero state sync delays',
      'Built role-based dashboard for instructors, students, and administrators',
      'Integrated automated score calculation and instantaneous results feedback'
    ],
    metrics: '100% Reliable Session Sync',
    githubUrl: 'https://github.com/venkat-narayanan',
    liveUrl: '#',
    featured: false,
    color: 'from-purple-600/30 to-sky-500/20',
  },
];
