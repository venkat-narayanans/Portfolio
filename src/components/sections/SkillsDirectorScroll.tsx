import React, { useRef, useState } from 'react';
import {
  motion,
  transform,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from 'framer-motion';
import {
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  Layers,
  Lock,
  Network,
  Server,
  ShieldCheck,
} from 'lucide-react';
import SpotlightCard from '../ui/SpotlightCard';
import ScrambledText from '../ui/ScrambledText';
import ScrollReveal from '../ui/ScrollReveal';
import LightPillar from '../ui/LightPillar';

interface CoreLanguage {
  name: string;
  role: string;
  detail: string;
  icon: React.ReactNode;
}

interface AiGroup {
  category: string;
  title: string;
  tools: string[];
  detail: string;
  icon: React.ReactNode;
}

const CORE_LANGUAGES: CoreLanguage[] = [
  {
    name: 'Python',
    role: 'ML Pipelines & Automation',
    detail: 'Deep learning models, FastAPI microservices, and security tooling.',
    icon: <Code2 className="h-5 w-5 text-sky-400" />,
  },
  {
    name: 'Java',
    role: 'Backend Systems & Concurrency',
    detail: 'Object-oriented enterprise services and structured system design.',
    icon: <Cpu className="h-5 w-5 text-indigo-400" />,
  },
  {
    name: 'SQL',
    role: 'Relational Data & Queries',
    detail: 'Normalized schema architecture, indexing, and analytical querying.',
    icon: <Database className="h-5 w-5 text-cyan-400" />,
  },
];

const AI_GROUPS: AiGroup[] = [
  {
    category: 'Graph & Vision',
    title: 'Neural & Graph ML',
    tools: ['PyTorch', 'PyTorch Geometric', 'TensorFlow', 'OpenCV'],
    detail: 'Modeling temporal entity graphs and real-time computer vision pipelines.',
    icon: <Network className="h-5 w-5 text-sky-400" />,
  },
  {
    category: 'Semantic Memory',
    title: 'RAG & Vector Search',
    tools: ['LangChain (RAG)', 'FAISS'],
    detail: 'Low-latency embedding indexing and grounded retrieval over domain knowledge.',
    icon: <Layers className="h-5 w-5 text-cyan-300" />,
  },
  {
    category: 'Interpretability',
    title: 'Tabular & Explainable AI',
    tools: ['XGBoost', 'Scikit-learn', 'TreeSHAP'],
    detail: 'Translating ensemble model predictions into verifiable feature attributions.',
    icon: <BrainCircuit className="h-5 w-5 text-indigo-400" />,
  },
];

const SECURITY_CONTROLS = [
  'API Endpoint Discovery',
  'API Security Testing',
  'Authentication & Authorization',
  'IAM',
  'Threat Modeling',
  'Zero Trust Concepts',
  'Secure SDLC',
  'Cloud Security Fundamentals',
];

const RUNTIME_STACK = [
  'FastAPI',
  'REST APIs',
  'Next.js',
  'MySQL',
  'MongoDB',
  'FAISS',
  'Docker',
  'Git',
  'GitHub Actions',
  'Postman',
];

const STAGE_LIGHTING = {
  1: { topColor: '#38bdf8', bottomColor: '#6366f1' },
  2: { topColor: '#06b6d4', bottomColor: '#8b5cf6' },
  3: { topColor: '#38bdf8', bottomColor: '#0ea5e9' },
} as const;

const STAGE_TARGETS: Record<1 | 2 | 3, number> = {
  1: 0.02,
  2: 0.5,
  3: 0.9,
};

export const SkillsDirectorScroll: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState<1 | 2 | 3>(1);
  const [scanTriggered, setScanTriggered] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const nextStage: 1 | 2 | 3 = latest < 0.34 ? 1 : latest < 0.68 ? 2 : 3;
    if (nextStage !== activeStage) {
      setActiveStage(nextStage);
    }

    if (latest >= 0.69 && !scanTriggered) {
      setScanTriggered(true);
    } else if (latest < 0.58 && scanTriggered) {
      setScanTriggered(false);
    }
  });

  const scrollToStage = (stage: 1 | 2 | 3) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const containerTop = window.scrollY + rect.top;
    const scrollable = Math.max(el.offsetHeight - window.innerHeight, 1);
    window.scrollTo({
      top: containerTop + scrollable * STAGE_TARGETS[stage],
      behavior: 'smooth',
    });
  };

  // Stage 1: Core Languages (0% – 40%)
  const stage1Opacity = useTransform(scrollYProgress, (p) =>
    transform(p, [0, 0.24, 0.34, 0.4], [1, 1, 0.14, 0])
  );
  const stage1Scale = useTransform(scrollYProgress, (p) =>
    transform(p, [0, 0.38], [1, 0.93])
  );
  const stage1Filter = useTransform(scrollYProgress, (p) => {
    const blur = transform(p, [0.21, 0.38], [0, 8]);
    return `blur(${blur.toFixed(2)}px)`;
  });

  // Stage 2: AI & Graph ML (28% – 75%)
  const stage2Opacity = useTransform(scrollYProgress, (p) =>
    transform(p, [0.28, 0.39, 0.61, 0.70, 0.76], [0, 1, 1, 0.14, 0])
  );
  const stage2Y = useTransform(scrollYProgress, (p) =>
    transform(p, [0.28, 0.39, 0.74], [48, 0, -36])
  );
  const stage2Filter = useTransform(scrollYProgress, (p) => {
    const blur = transform(p, [0.28, 0.39, 0.61, 0.74], [8, 0, 0, 8]);
    return `blur(${blur.toFixed(2)}px)`;
  });

  // Stage 3: Security & Systems (64% – 100%)
  const stage3Opacity = useTransform(scrollYProgress, (p) =>
    transform(p, [0.63, 0.74, 1], [0, 1, 1])
  );
  const stage3Y = useTransform(scrollYProgress, (p) =>
    transform(p, [0.63, 0.74], [48, 0])
  );
  const stage3Filter = useTransform(scrollYProgress, (p) => {
    const blur = transform(p, [0.63, 0.74], [6, 0]);
    return `blur(${blur.toFixed(2)}px)`;
  });

  // Subtle scan sweep across Stage 3
  const sweepTop = useTransform(scrollYProgress, (p) => {
    const pct = transform(p, [0.65, 0.88], [0, 100]);
    return `${pct.toFixed(2)}%`;
  });
  const sweepOpacity = useTransform(scrollYProgress, (p) =>
    transform(p, [0.64, 0.69, 0.86, 0.93], [0, 0.75, 0.75, 0])
  );

  // Scroll hint fade-out
  const scrollCueOpacity = useTransform(scrollYProgress, (p) =>
    transform(p, [0, 0.08], [1, 0])
  );

  const progressScaleX = useTransform(scrollYProgress, (p) => Math.max(0.02, p));
  const lighting = STAGE_LIGHTING[activeStage];

  return (
    <section
      id="skills"
      ref={containerRef}
      className="relative h-[320vh] w-full bg-[#02040a] text-slate-100 font-['Plus_Jakarta_Sans']"
    >
      {/* Sticky Viewport */}
      <div className="sticky top-0 flex h-screen w-full flex-col justify-center overflow-hidden px-4 sm:px-8 lg:px-14 pb-24 pt-16">
        {/* Ambient Stage Lighting tuned to Portfolio Sky / Indigo / Violet palette */}
        <LightPillar
          topColor={lighting.topColor}
          bottomColor={lighting.bottomColor}
          intensity={0.34}
          glowAmount={0.42}
          pillarWidth={2.6}
          pillarHeight={0.82}
          noiseIntensity={0.018}
        />

        {/* Soft Radial Vignette matching Hero */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(circle_at_center,transparent_28%,#02040a_96%)] opacity-85"
        />

        {/* Subtle Top Scroll Progress */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-40 h-[2px] bg-slate-900">
          <motion.div
            style={{ scaleX: progressScaleX, transformOrigin: '0% 50%' }}
            className="h-full w-full bg-gradient-to-r from-sky-400 via-cyan-300 to-indigo-400"
          />
        </div>

        {/* Clean Top Navigation Header matching SectionHeading */}
        <div className="absolute inset-x-0 top-6 z-40 mx-auto flex w-full max-w-6xl items-center justify-between px-4 sm:px-8 lg:px-12">
          <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-sky-400">
            <span className="rounded border border-sky-500/20 bg-sky-500/10 px-2 py-0.5 text-sky-400">
              02
            </span>
            <span className="hidden sm:inline text-slate-300">Technical Stack</span>
            <span className="hidden md:inline-block h-px w-8 bg-sky-500/40" />
          </div>

          <div className="flex items-center gap-1 rounded-full border border-slate-800/80 bg-slate-950/80 p-1 backdrop-blur-md">
            {(
              [
                { id: 1, label: 'Languages' },
                { id: 2, label: 'AI & ML' },
                { id: 3, label: 'Security & Ops' },
              ] as const
            ).map((tab) => {
              const isCurrent = activeStage === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => scrollToStage(tab.id)}
                  className={`cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-200 font-['Plus_Jakarta_Sans'] ${
                    isCurrent
                      ? 'bg-sky-500/20 text-sky-300 border border-sky-400/30 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 border border-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* STAGE 1: CORE LANGUAGES (Python, Java, SQL) */}
        <motion.div
          style={{ opacity: stage1Opacity, scale: stage1Scale, filter: stage1Filter }}
          className={`relative z-20 mx-auto w-full max-w-6xl ${
            activeStage === 1 ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-sky-400">
            <span>Foundations</span>
            <span className="h-px w-8 bg-sky-500/40" />
          </div>

          <ScrollReveal
            mode="reveal"
            enableBlur={true}
            blurStrength={6}
            baseOpacity={0.35}
            className="mt-3 font-['Outfit'] text-4xl font-extrabold tracking-tight text-slate-100 sm:text-5xl md:text-6xl"
          >
            Core Languages
          </ScrollReveal>

          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-400 leading-relaxed">
            The primary languages powering my machine learning models, backend services, and data systems.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {CORE_LANGUAGES.map((lang) => (
              <SpotlightCard
                key={lang.name}
                spotlightColor="rgba(56, 189, 248, 0.14)"
                tiltEnabled={true}
                className="rounded-2xl border-slate-800/80 bg-slate-950/75 p-7 hover:border-sky-500/40"
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-2.5">
                    {lang.icon}
                  </div>
                  <span className="text-xs font-medium text-sky-400/80">
                    {lang.role}
                  </span>
                </div>

                <h3 className="mt-5 font-['Outfit'] text-2xl font-bold text-slate-100">
                  {lang.name}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {lang.detail}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </motion.div>

        {/* STAGE 2: INTELLIGENCE LAYER (AI, Graph ML & RAG) */}
        <motion.div
          style={{ opacity: stage2Opacity, y: stage2Y, filter: stage2Filter }}
          className={`absolute inset-x-0 z-20 mx-auto w-full max-w-6xl px-4 sm:px-8 lg:px-12 pt-8 pb-6 ${
            activeStage === 2 ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-cyan-400">
            <span>Intelligence Layer</span>
            <span className="h-px w-8 bg-cyan-500/40" />
          </div>

          <ScrollReveal
            mode="scrub"
            enableBlur={true}
            blurStrength={6}
            baseOpacity={0.2}
            progress={scrollYProgress}
            progressRange={[0.28, 0.4]}
            className="mt-3 font-['Outfit'] text-4xl font-extrabold tracking-tight text-slate-100 sm:text-5xl md:text-6xl"
          >
            AI, Graph ML & Retrieval
          </ScrollReveal>

          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-400 leading-relaxed">
            Architectures for relational graph learning, grounded retrieval, and interpretable predictions.
          </p>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {AI_GROUPS.map((group) => (
              <SpotlightCard
                key={group.title}
                shape="beam"
                spotlightColor="rgba(56, 189, 248, 0.16)"
                grain={0.05}
                className="rounded-2xl border-slate-800/80 bg-slate-950/80 p-6 hover:border-sky-500/40"
              >
                <div className="flex items-center justify-between">
                  <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-2.5">
                    {group.icon}
                  </div>
                  <span className="text-xs font-medium text-sky-400/80">
                    {group.category}
                  </span>
                </div>

                <h3 className="mt-5 font-['Outfit'] text-xl font-bold text-slate-100">
                  {group.title}
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/40 hover:text-sky-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <p className="mt-4 border-t border-slate-800/80 pt-3.5 text-xs sm:text-sm leading-relaxed text-slate-400">
                  {group.detail}
                </p>
              </SpotlightCard>
            ))}
          </div>
        </motion.div>

        {/* STAGE 3: SECURITY & INFRASTRUCTURE */}
        <motion.div
          style={{ opacity: stage3Opacity, y: stage3Y, filter: stage3Filter }}
          className={`absolute inset-x-0 z-20 mx-auto w-full max-w-6xl px-4 sm:px-8 lg:px-12 pt-8 pb-6 ${
            activeStage === 3 ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          {/* Subtle Sky/Cyan Scan Line */}
          <motion.div
            style={{ top: sweepTop, opacity: sweepOpacity }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 z-30 h-[1px] bg-gradient-to-r from-transparent via-sky-400 to-transparent shadow-[0_0_14px_2px_rgba(56,189,248,0.45)]"
          />

          <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-widest text-indigo-400">
            <span>Protection & Runtime</span>
            <span className="h-px w-8 bg-indigo-500/40" />
          </div>

          <ScrollReveal
            mode="scrub"
            enableBlur={true}
            blurStrength={6}
            baseOpacity={0.2}
            progress={scrollYProgress}
            progressRange={[0.64, 0.76]}
            className="mt-3 font-['Outfit'] text-4xl font-extrabold tracking-tight text-slate-100 sm:text-5xl md:text-6xl"
          >
            Security & Infrastructure
          </ScrollReveal>

          <div className="mt-7 grid gap-5 lg:grid-cols-2">
            {/* Security Perimeter */}
            <SpotlightCard
              spotlightColor="rgba(56, 189, 248, 0.14)"
              className="rounded-2xl border-slate-800/80 bg-slate-950/80 p-6"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-2.5">
                  <ShieldCheck className="h-5 w-5 text-sky-400" />
                </div>
                <div>
                  <h3 className="font-['Outfit'] text-lg font-bold text-slate-100">
                    Application & Cloud Security
                  </h3>
                  <p className="text-xs text-slate-400">
                    Hardening APIs, identity flows, and cloud attack surfaces
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {SECURITY_CONTROLS.map((sec) => (
                  <span
                    key={sec}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-sky-500/20 bg-sky-500/[0.06] px-3 py-1.5 text-xs font-medium text-sky-100 transition-colors hover:border-sky-400/50 hover:bg-sky-500/15"
                  >
                    <Lock className="h-3 w-3 text-sky-400/80 shrink-0" />
                    <ScrambledText
                      duration={0.7}
                      scrambleChars="01#/*"
                      trigger={scanTriggered}
                    >
                      {sec}
                    </ScrambledText>
                  </span>
                ))}
              </div>
            </SpotlightCard>

            {/* Backend, Data & Ops */}
            <SpotlightCard
              spotlightColor="rgba(99, 102, 241, 0.14)"
              className="rounded-2xl border-slate-800/80 bg-slate-950/80 p-6"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl border border-slate-800 bg-slate-900/90 p-2.5">
                  <Server className="h-5 w-5 text-indigo-400" />
                </div>
                <div>
                  <h3 className="font-['Outfit'] text-lg font-bold text-slate-100">
                    Backend, Data & DevOps
                  </h3>
                  <p className="text-xs text-slate-400">
                    Frameworks, databases, and shipping infrastructure
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {RUNTIME_STACK.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-slate-800 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-indigo-400/40 hover:text-slate-100"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          </div>
        </motion.div>

        {/* Minimal Scroll Prompt (fades out once scrolling begins) */}
        <motion.div
          style={{ opacity: scrollCueOpacity }}
          className="pointer-events-none absolute bottom-24 left-1/2 z-30 -translate-x-1/2 flex flex-col items-center gap-1.5"
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400">
            Scroll to explore
          </span>
          <div className="h-5 w-[1px] bg-gradient-to-b from-sky-400/70 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsDirectorScroll;
