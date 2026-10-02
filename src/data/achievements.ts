export interface Achievement {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  event: string;
  organizer: string;
  award: string;
  year: string;
  description: string;
  highlightMetric?: string;
  badgeColor: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'hack-the-horizon',
    number: '01',
    title: 'Hack the Horizon 2.0',
    subtitle: 'National Tech Hackathon',
    event: 'Hack the Horizon 2.0',
    organizer: 'National Tech Consortium',
    award: '1st Place — Open Track Winner',
    year: '2024',
    description: 'Awarded 1st place in the open innovation track for designing and deploying a real-time AI computer vision and safety response system.',
    highlightMetric: '1st Place Winner',
    badgeColor: 'from-amber-500/20 to-sky-500/20 border-amber-500/40 text-amber-300',
  },
  {
    id: 'ict-academy-hackathon',
    number: '02',
    title: 'ICT Academy Hackathon',
    subtitle: 'Statewide Developer Competition',
    event: 'ICT Academy Hackathon',
    organizer: 'ICT Academy',
    award: 'Shortlisted — Top Teams Nationwide',
    year: '2023',
    description: 'Selected into the top finalist teams out of 5,000+ participating engineering teams for innovative smart automation and sustainability solutions.',
    highlightMetric: 'Top 5,000+ Shortlist',
    badgeColor: 'from-sky-500/20 to-violet-500/20 border-sky-500/40 text-sky-300',
  },
  {
    id: 'attack-path-research-recognition',
    number: '03',
    title: 'Security Graph AI Milestone',
    subtitle: 'Temporal Graph Analytics Research',
    event: 'Cybersecurity Innovation Summit',
    organizer: 'Research & Security Forum',
    award: 'Excellence in AI Research',
    year: '2024',
    description: 'Recognized for pioneering uncertainty-aware temporal graph analytics for enterprise lateral movement detection and attack path reconstruction.',
    highlightMetric: 'Graph ML Breakthrough',
    badgeColor: 'from-violet-500/20 to-cyan-500/20 border-violet-500/40 text-violet-300',
  },
];
