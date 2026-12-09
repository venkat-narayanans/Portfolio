import React from 'react';
import Timeline, { type JourneyItem } from '../ui/timeline';
import { ArrowDown, GraduationCap, Briefcase, Award, Sparkles } from 'lucide-react';

const topJourneyData: JourneyItem[] = [
  {
    id: "school-stansford",
    order: 1,
    year: "2010 — 2020",
    month: "June",
    badge: "EDUCATION",
    title: "Stansford International HSS",
    subtitle: "Class 1 — 10 • Puducherry",
    content: "Where my academic journey began and the foundation for everything that followed was built.",
  },
  {
    id: "college-smvec",
    order: 3,
    year: "2023 — 2027",
    month: "August",
    badge: "B.TECH IT",
    title: "Sri Manakula Vinayagar Eng. College",
    subtitle: "B.Tech IT • Puducherry",
    content: "Building foundation in technology while exploring AI/ML, software development, intelligent systems & emerging tech.",
  },
];

const bottomJourneyData: JourneyItem[] = [
  {
    id: "school-aditya",
    order: 2,
    year: "2021 — 2023",
    month: "June",
    badge: "EDUCATION",
    title: "Aditya Vidyashram",
    subtitle: "Classes 11 — 12 • Puducherry",
    content: "Two years of higher secondary education, building a stronger interest in technology and problem-solving.",
  },
  {
    id: "internship-petrichor",
    order: 4,
    year: "Jul 2025 — Nov 2025",
    month: "July",
    badge: "INTERNSHIP",
    title: "Petrichor Techlutions Pvt. Ltd.",
    subtitle: "Junior AI Intern • Jul 2025 — Nov 2025",
    content: "Worked on AI/ML projects involving computer vision, machine learning, database design, and intelligent applications.",
  },
  {
    id: "hackathons-combined",
    order: 5,
    year: "2024 — Present",
    month: "December",
    badge: "HACKATHONS & 5 WINS",
    title: "Hackathons & 5 Wins",
    subtitle: "Multiple Participations • 5 Victory Titles",
    content: "Participated in multiple hackathons, collaborating in teams under tight time constraints, achieving 5 hackathon wins as a builder & problem solver.",
  },
];

export const TimelineSection: React.FC = () => {
  return (
    <div id="experience" className="relative w-full bg-[#02040a] text-slate-100 min-h-screen">
      {/* Lead-in Header Section */}
      <section className="relative flex min-h-[65vh] flex-col items-center justify-center gap-6 px-6 text-center py-16 bg-gradient-to-b from-[#02040a] via-[#050b14] to-[#02040a]">
        {/* Radial Background Glow */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/10 blur-[140px]" />

        <div className="inline-flex items-center gap-2 rounded-full bg-sky-500/10 border border-sky-500/20 px-4 py-1.5 text-xs font-mono text-sky-400 tracking-wider uppercase">
          <Sparkles className="w-3.5 h-3.5 text-sky-400" />
          <span>CAREER & EDUCATION TRAJECTORY</span>
        </div>

        <h1 className="max-w-4xl text-3xl font-extrabold tracking-tight text-slate-100 sm:text-5xl md:text-6xl uppercase leading-tight">
          From Classrooms to Building in the Real World.
        </h1>

        <p className="max-w-2xl text-base sm:text-lg text-slate-400 font-light leading-relaxed">
          A timeline of the places and experiences that shaped my journey so far — from foundational education to AI engineering and hackathon victories.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800 text-xs font-mono text-slate-300">
            <GraduationCap className="w-4 h-4 text-indigo-400" />
            <span>3 Academic Stages</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800 text-xs font-mono text-slate-300">
            <Briefcase className="w-4 h-4 text-emerald-400" />
            <span>AI Internship</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/60 border border-slate-800 text-xs font-mono text-slate-300">
            <Award className="w-4 h-4 text-amber-400" />
            <span>5 Hackathon Wins</span>
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center gap-2 text-slate-500 text-xs font-mono">
          <span>Scroll down to explore horizontal timeline</span>
          <ArrowDown className="w-4 h-4 animate-bounce text-sky-400" />
        </div>
      </section>

      {/* GSAP Horizontal Timeline Component */}
      <Timeline
        title="From Classrooms to Building in the Real World"
        periodLabel="2010 — PRESENT"
        backgroundColor="#02040a"
        textColor="#f8fafc"
        mutedTextColor="#94a3b8"
        activeColor="#0ea5e9"
        imageUrl="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
        imageAlt="Venkat Narayan building projects and collaborating in hackathons"
        topItems={topJourneyData}
        bottomItems={bottomJourneyData}
      />

      {/* Outro summary card */}
      <section className="relative py-20 px-6 text-center bg-gradient-to-t from-[#02040a] via-[#050b14] to-[#02040a] border-t border-slate-900">
        <div className="max-w-3xl mx-auto space-y-4">
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-100">
            Building next-generation intelligent applications.
          </h3>
          <p className="text-slate-400 text-sm sm:text-base font-light leading-relaxed">
            Every step in this timeline represents a milestone in problem solving, technical learning, and real-world execution.
          </p>
        </div>
      </section>
    </div>
  );
};

export default TimelineSection;
