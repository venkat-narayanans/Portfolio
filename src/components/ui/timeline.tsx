"use client";

import {
  type CSSProperties,
  useLayoutEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function useGSAP(
  callback: () => void | (() => void),
  options?: {
    dependencies?: unknown[];
    scope?: { current: Element | null } | Element | null;
  }
) {
  const deps = options?.dependencies ?? [];
  const scope = options?.scope;
  const ctxRef = useRef<gsap.Context | null>(null);
  const cleanupRef = useRef<(() => void) | undefined>(undefined);

  useLayoutEffect(() => {
    const el =
      scope && typeof scope === "object" && "current" in scope
        ? scope.current
        : (scope as Element | null);
    ctxRef.current = gsap.context(() => {}, el ?? undefined);
    return () => {
      cleanupRef.current?.();
      cleanupRef.current = undefined;
      ctxRef.current?.revert();
      ctxRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useLayoutEffect(() => {
    if (!ctxRef.current) return;
    cleanupRef.current?.();
    const ret = ctxRef.current.add(callback);
    cleanupRef.current = typeof ret === "function" ? ret : undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export type JourneyItem = {
  id: string;
  order: number;
  year: string;
  month: string;
  content: string;
  badge?: string;
  title?: string;
  subtitle?: string;
  location?: string;
};

export type TimelineProps = {
  title?: string;
  periodLabel?: string;
  textColor?: string;
  mutedTextColor?: string;
  activeColor?: string;
  backgroundColor?: string;
  imageUrl?: string;
  imageAlt?: string;
  duration?: number;
  scrollDuration?: number;
  topItems?: JourneyItem[];
  bottomItems?: JourneyItem[];
};

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {};

  const mediaQueryList = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQueryList.addEventListener("change", callback);

  return () => mediaQueryList.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false;

  return window.matchMedia?.(REDUCED_MOTION_QUERY)?.matches ?? false;
}

function getServerReducedMotionSnapshot() {
  return false;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );
}

const defaultTopJourneyData: JourneyItem[] = [
  {
    id: "2010-stansford",
    order: 1,
    year: "2010 — 2020",
    month: "June",
    badge: "EDUCATION",
    title: "Stansford International HSS",
    subtitle: "Class 1 — 10 • Puducherry",
    content: "Where my academic journey began and the foundation for everything that followed was built.",
  },
  {
    id: "2023-smvec",
    order: 3,
    year: "2023 — 2027",
    month: "August",
    badge: "B.TECH IT",
    title: "Sri Manakula Vinayagar Eng. College",
    subtitle: "B.Tech IT • Puducherry",
    content: "Building foundation in technology while exploring AI/ML, software development, intelligent systems & emerging tech.",
  },
];

const defaultBottomJourneyData: JourneyItem[] = [
  {
    id: "2021-aditya",
    order: 2,
    year: "2021 — 2023",
    month: "June",
    badge: "EDUCATION",
    title: "Aditya Vidyashram",
    subtitle: "Classes 11 — 12 • Puducherry",
    content: "Two years of higher secondary education, building a stronger interest in technology & problem-solving.",
  },
  {
    id: "2025-petrichor",
    order: 4,
    year: "Jul 2025 — Nov 2025",
    month: "July",
    badge: "INTERNSHIP",
    title: "Petrichor Techlutions Pvt. Ltd.",
    subtitle: "Junior AI Intern • Jul 2025 — Nov 2025",
    content: "Worked on AI/ML projects involving computer vision, machine learning, database design, and intelligent applications.",
  },
  {
    id: "2024-hackathons-wins",
    order: 5,
    year: "2024 — Present",
    month: "December",
    badge: "HACKATHONS & 5 WINS",
    title: "Hackathons & 5 Wins",
    subtitle: "Multiple Participations • 5 Victory Titles",
    content: "Participated in multiple hackathons, collaborating in teams under tight time constraints, achieving 5 hackathon wins as a builder & problem solver.",
  },
];

export default function Timeline({
  title = "From Classrooms to Building in the Real World",
  periodLabel = "2010 — PRESENT",
  textColor = "var(--color-foreground, #f8fafc)",
  mutedTextColor = "var(--color-muted-foreground, #94a3b8)",
  activeColor = "#0ea5e9",
  backgroundColor = "var(--color-background, #02040a)",
  imageUrl = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80",
  imageAlt = "Venkat Narayan building projects and collaborating in hackathons",
  topItems = defaultTopJourneyData,
  bottomItems = defaultBottomJourneyData,
}: TimelineProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const wholeSliderRef = useRef<HTMLDivElement>(null);
  const reducedMotion = usePrefersReducedMotion();

  const sectionStyle: CSSProperties = {
    color: textColor,
    backgroundColor,
  };
  const activeStyle: CSSProperties = {
    backgroundColor: activeColor,
  };
  const mutedTextStyle: CSSProperties = {
    color: mutedTextColor,
  };

  const topJourneyData = topItems;
  const bottomJourneyData = bottomItems;

  const allJourneyItems: JourneyItem[] = [
    ...topJourneyData,
    ...bottomJourneyData,
  ].sort((a, b) => a.order - b.order);

  // Unified Master Timeline for Horizontal Travel & Item Reveals
  useGSAP(() => {
    const section = sectionRef.current;
    if (!section) return;

    const items = allJourneyItems;
    const isMobile = window.innerWidth < 600;

    // Set initial hidden state for all items
    items.forEach((item) => {
      const isTop = topJourneyData.some((topItem) => topItem.id === item.id);

      if (reducedMotion) {
        gsap.set(`.jl-${item.id}`, { scaleY: 1 });
        gsap.set(`.jd-${item.id}`, { scale: 1 });
        gsap.set(`.card-${item.id}`, { opacity: 1, y: 0 });
      } else {
        gsap.set(`.jl-${item.id}`, {
          scaleY: 0,
          transformOrigin: isTop ? "bottom bottom" : "top top",
        });
        gsap.set(`.jd-${item.id}`, { scale: 0 });
        gsap.set(`.card-${item.id}`, {
          opacity: 0,
          y: isTop ? -20 : 20,
        });
      }
    });

    if (reducedMotion) {
      gsap.set(".journey-line", { width: "100%" });
      return;
    }

    const slidePercent = isMobile ? -62 : -54;

    // Master Scroll-linked Timeline
    const masterTl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
      },
      defaults: { ease: "none" },
    });

    // 1. Animate horizontal slide over entire timeline duration
    masterTl.fromTo(
      wholeSliderRef.current,
      { xPercent: 0 },
      { xPercent: slidePercent, duration: 1 },
      0
    );

    // 2. Animate central line growth
    masterTl.fromTo(
      ".journey-line",
      { width: "0%" },
      { width: isMobile ? "82%" : "96%", duration: 1 },
      0
    );

    // 3. Keyframe item reveals synchronized with horizontal position
    const timestamps = isMobile
      ? [0.08, 0.24, 0.42, 0.60, 0.78]
      : [0.06, 0.22, 0.40, 0.58, 0.76];

    items.forEach((item, idx) => {
      const startTime = timestamps[idx] || 0.06 + idx * 0.18;
      const revealDuration = 0.10;

      masterTl.to(
        `.jl-${item.id}`,
        { scaleY: 1, duration: revealDuration, ease: "power1.out" },
        startTime
      );
      masterTl.to(
        `.jd-${item.id}`,
        { scale: 1, duration: revealDuration * 0.8, ease: "back.out(1.7)" },
        startTime
      );
      masterTl.to(
        `.card-${item.id}`,
        {
          opacity: 1,
          y: 0,
          duration: revealDuration * 1.2,
          ease: "power2.out",
        },
        startTime + 0.02
      );
    });

    const handleResize = () => {
      ScrollTrigger.refresh();
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, { dependencies: [reducedMotion, allJourneyItems], scope: sectionRef });

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="h-[170vw] max-[600px]:h-[380vh] w-full relative"
      style={sectionStyle}
    >
      <div className="h-screen w-screen sticky top-0 pt-[6vh] overflow-hidden">
        <div
          ref={wholeSliderRef}
          className="mr-[2vw] flex h-[82vh] w-[210vw] items-center gap-[4vw] px-[4vw] max-[600px]:w-[680vw] max-[600px]:px-[6vw]"
        >
          {/* Main Visual Cover */}
          <div className="h-[75%] w-[24vw] overflow-hidden rounded-2xl border border-sky-500/20 shadow-2xl shadow-sky-950/40 max-[600px]:h-[55vw] max-[600px]:w-[80vw] max-[600px]:rounded-3xl shrink-0">
            <img
              src={imageUrl}
              alt={imageAlt}
              draggable={false}
              className="h-full w-full object-cover"
            />
          </div>

          {/* Horizontal Track Canvas */}
          <div className="relative h-full w-full flex flex-col justify-between">
            {/* Center Horizontal Timeline Line */}
            <div className="w-full absolute left-0 top-1/2 -translate-y-1/2 flex items-center h-fit z-10 pointer-events-none">
              <div
                className="h-3 w-3 max-[600px]:h-2.5 max-[600px]:w-2.5 rounded-full shadow-[0_0_12px_rgba(14,165,233,0.9)] shrink-0"
                style={activeStyle}
              ></div>
              <div
                className="h-0.5 w-[0%] rounded-full journey-line shadow-[0_0_10px_rgba(14,165,233,0.7)]"
                style={activeStyle}
              ></div>
              <div
                className="h-3 w-3 max-[600px]:h-2.5 max-[600px]:w-2.5 rounded-full shadow-[0_0_12px_rgba(14,165,233,0.9)] shrink-0"
                style={activeStyle}
              ></div>
            </div>

            {/* TOP ROW CONTENT */}
            <div className="h-[46%] w-full flex items-end justify-start gap-x-[16vw] max-[600px]:gap-x-[35vw]">
              {/* Timeline Header Title Box */}
              <div className="w-[18vw] pb-6 max-[600px]:w-[60vw] shrink-0">
                <h2 className="text-2xl lg:text-3xl font-bold tracking-tight leading-snug text-slate-100 max-[600px]:text-2xl">
                  {title}
                </h2>
              </div>

              {/* Top Items Track */}
              <div className="flex h-full gap-x-[22vw] max-[600px]:gap-x-[40vw]">
                {topJourneyData.map((item) => (
                  <div
                    key={`top-${item.id}`}
                    className="relative h-full w-[26vw] px-4 flex flex-col justify-end pb-8 max-[600px]:w-[65vw] shrink-0"
                  >
                    {/* Stem Line & Dot */}
                    <div className="w-full absolute left-0 bottom-0 top-0 h-full pointer-events-none z-20">
                      <div
                        className={`h-3 w-3 max-[600px]:h-2.5 max-[600px]:w-2.5 -translate-x-1/2 absolute bottom-0 left-0 rounded-full jd-${item.id} shadow-[0_0_12px_rgba(14,165,233,1)]`}
                        style={activeStyle}
                      ></div>
                      <div
                        className={`h-full w-0.5 absolute bottom-0 left-0 origin-bottom rounded-full jl-${item.id}`}
                        style={activeStyle}
                      ></div>
                    </div>

                    {/* Card Content Box */}
                    <div className={`card-${item.id} space-y-2 pl-4 max-[600px]:space-y-1.5`}>
                      {item.badge && (
                        <span className="inline-block rounded-full bg-sky-500/10 border border-sky-500/30 px-2.5 py-0.5 font-mono text-[10px] lg:text-xs text-sky-400 font-semibold tracking-wider uppercase">
                          {item.badge}
                        </span>
                      )}
                      <h4 className="text-lg lg:text-xl font-bold text-slate-100 leading-tight">
                        {item.title ? item.title : `${item.year} ${item.month}`}
                      </h4>
                      {item.subtitle && (
                        <p className="font-mono text-xs text-sky-300/90 font-medium">
                          {item.subtitle}
                        </p>
                      )}
                      <p className="text-xs lg:text-sm leading-relaxed font-light" style={mutedTextStyle}>
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* BOTTOM ROW CONTENT */}
            <div className="h-[46%] w-full flex items-start justify-start">
              {/* Period Label Box */}
              <div className="w-[18vw] pt-6 max-[600px]:w-[50vw] shrink-0">
                <p className="font-mono text-xs lg:text-sm tracking-[0.2em] font-semibold uppercase text-sky-400">
                  {periodLabel}
                </p>
              </div>

              {/* Bottom Items Track (Staggered offset with ml-[14vw]) */}
              <div className="flex h-full gap-x-[18vw] ml-[14vw] max-[600px]:gap-x-[40vw] max-[600px]:ml-[15vw]">
                {bottomJourneyData.map((item) => (
                  <div
                    key={`bottom-${item.id}`}
                    className="relative h-full w-[26vw] px-4 flex flex-col justify-start pt-8 max-[600px]:w-[65vw] shrink-0"
                  >
                    {/* Stem Line & Dot */}
                    <div className="w-full absolute left-0 top-0 bottom-0 h-full pointer-events-none z-20">
                      <div
                        className={`h-3 w-3 max-[600px]:h-2.5 max-[600px]:w-2.5 -translate-x-1/2 absolute top-0 left-0 rounded-full jd-${item.id} shadow-[0_0_12px_rgba(14,165,233,1)]`}
                        style={activeStyle}
                      ></div>
                      <div
                        className={`h-full w-0.5 absolute top-0 left-0 origin-top rounded-full jl-${item.id}`}
                        style={activeStyle}
                      ></div>
                    </div>

                    {/* Card Content Box */}
                    <div className={`card-${item.id} space-y-2 pl-4 max-[600px]:space-y-1.5`}>
                      {item.badge && (
                        <span className="inline-block rounded-full bg-sky-500/10 border border-sky-500/30 px-2.5 py-0.5 font-mono text-[10px] lg:text-xs text-sky-400 font-semibold tracking-wider uppercase">
                          {item.badge}
                        </span>
                      )}
                      <h4 className="text-lg lg:text-xl font-bold text-slate-100 leading-tight">
                        {item.title ? item.title : `${item.year} ${item.month}`}
                      </h4>
                      {item.subtitle && (
                        <p className="font-mono text-xs text-sky-300/90 font-medium">
                          {item.subtitle}
                        </p>
                      )}
                      <p className="text-xs lg:text-sm leading-relaxed font-light" style={mutedTextStyle}>
                        {item.content}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
