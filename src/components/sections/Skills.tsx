"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { Plus_Jakarta_Sans } from "next/font/google";
import {
  Activity,
  Binary,
  Bot,
  BrainCircuit,
  CircuitBoard,
  Code,
  Cpu,
  FileText,
  FlaskConical,
  Puzzle,
  RadioTower,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const ease = [0.22, 1, 0.36, 1] as const;

/* Solid navy blue background for the whole section. Change this one value
   to adjust the shade (e.g. "#001f3f" darker, "#0f2a66" lighter). */
const NAVY = "#0a1a44";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
};

/* Brand logos come from the Devicon CDN. To avoid the network request,
   download the SVGs into /public/images/icons and change DEVICON below. */
const DEVICON = (name: string) =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${name}/${name}-original.svg`;

type Skill = {
  label: string;
  level: number; // 0-100, how much she knows it. EDIT THESE to your real levels.
  logos?: string[]; // devicon names
  icon?: LucideIcon; // fallback for concepts without a logo
};

type Category = {
  number: string;
  title: string;
  skills: Skill[];
};

const categories: Category[] = [
  {
    number: "01",
    title: "Programming & Development",
    skills: [
      { label: "C / C++", level: 70, logos: ["c", "cplusplus"] },
      { label: "Python", level: 75, logos: ["python"] },
      { label: "Programming fundamentals", level: 80, icon: Code },
      { label: "Problem-solving and logical thinking", level: 85, icon: Puzzle },
    ],
  },
  {
    number: "02",
    title: "Electronics & Embedded Systems",
    skills: [
      { label: "Basic electronic components", level: 75, icon: CircuitBoard },
      { label: "Digital electronics fundamentals", level: 70, icon: Binary },
      { label: "Microcontroller concepts", level: 65, icon: Cpu },
      { label: "Sensors and actuators", level: 65, icon: Activity },
    ],
  },
  {
    number: "03",
    title: "Intelligent Technologies",
    skills: [
      { label: "Artificial Intelligence fundamentals", level: 60, icon: BrainCircuit },
      { label: "Internet of Things concepts", level: 60, icon: RadioTower },
      { label: "Robotics fundamentals", level: 55, icon: Bot },
      { label: "Automation", level: 60, icon: Workflow },
    ],
  },
  {
    number: "04",
    title: "Development Tools",
    skills: [
      { label: "Git and GitHub", level: 70, logos: ["git", "github"] },
      { label: "Arduino IDE", level: 75, logos: ["arduino"] },
      { label: "Technical documentation", level: 80, icon: FileText },
      { label: "Research and experimentation", level: 75, icon: FlaskConical },
    ],
  },
];

/* ---------- loading hook: progress counts 0 -> 100 once in view ----------
   Every bar and percent in a row is derived from this one progress value
   (displayed = level * progress / 100), so they all load together.
   With reduced motion the final values are derived, so no setState runs
   synchronously inside the effect. */
function useBoot(
  ref: RefObject<HTMLElement | null>,
  reduce: boolean,
  delay: number,
  duration: number
) {
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const [animProgress, setAnimProgress] = useState(0);
  const [animDone, setAnimDone] = useState(false);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, 100, {
      duration,
      delay,
      ease: "easeInOut",
      onUpdate: (v) => setAnimProgress(v),
      onComplete: () => setAnimDone(true),
    });
    return () => controls.stop();
  }, [inView, reduce, delay, duration]);

  return {
    inView,
    progress: reduce ? (inView ? 100 : 0) : animProgress,
    done: reduce ? inView : animDone,
  };
}

/* ---------- claymorphism logo chip ---------- */
function ClayChip({ skill }: { skill: Skill }) {
  const { logos, icon: Icon } = skill;
  return (
    <motion.div
      whileHover={{ y: -4, rotate: -4, scale: 1.08 }}
      transition={{ type: "spring", stiffness: 300, damping: 14 }}
      className="flex h-[54px] w-[54px] shrink-0 items-center justify-center gap-0.5 rounded-[18px]"
      style={{
        background:
          "linear-gradient(145deg, #f6faff 0%, #d3e3ff 55%, #aac7ff 100%)",
        boxShadow: `
          8px 10px 18px rgba(0, 0, 0, 0.55),
          -3px -3px 10px rgba(80, 160, 255, 0.25),
          inset 4px 4px 8px rgba(255, 255, 255, 0.95),
          inset -5px -6px 10px rgba(40, 90, 200, 0.35)
        `,
      }}
    >
      {logos ? (
        logos.map((name) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={name}
            src={DEVICON(name)}
            alt=""
            loading="lazy"
            className={
              logos.length > 1 ? "h-[20px] w-[20px]" : "h-[30px] w-[30px]"
            }
          />
        ))
      ) : Icon ? (
        <Icon size={26} strokeWidth={2} className="text-[#0a3796]" />
      ) : null}
    </motion.div>
  );
}

/* ---------- one skill: chip + name + live % + its own loader bar ---------- */
function SkillMeter({
  skill,
  index,
  progress,
  done,
  inView,
  reduce,
}: {
  skill: Skill;
  index: number;
  progress: number;
  done: boolean;
  inView: boolean;
  reduce: boolean;
}) {
  const shown = (skill.level * progress) / 100;

  return (
    <motion.li
      initial={reduce ? false : { opacity: 0, x: -16 }}
      animate={inView ? { opacity: 1, x: 0 } : undefined}
      transition={{ duration: 0.5, ease, delay: index * 0.1 }}
      className="flex items-center gap-4"
    >
      <ClayChip skill={skill} />

      <div className="min-w-0 flex-1">
        <div className="mb-2 flex items-baseline justify-between gap-3">
          <span className="text-sm font-semibold leading-snug text-slate-100 sm:text-base">
            {skill.label}
          </span>
          <span
            className={`shrink-0 font-mono text-xs font-bold tabular-nums sm:text-sm ${
              done
                ? "text-emerald-300 drop-shadow-[0_0_8px_rgba(110,231,183,0.7)]"
                : "text-cyan-300"
            }`}
          >
            {String(Math.round(shown)).padStart(2, "0")}%
          </span>
        </div>

        <div className="relative h-[4px] w-full rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400"
            style={{
              width: `${shown}%`,
              boxShadow: "0 0 10px rgba(0,217,245,0.8)",
            }}
          />
          {!done && inView && (
            <span
              aria-hidden="true"
              className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
              style={{
                left: `${shown}%`,
                boxShadow: "0 0 12px 3px rgba(34,211,238,0.9)",
              }}
            />
          )}
        </div>
      </div>
    </motion.li>
  );
}

/* ---------- one open "module" row (no card) ---------- */
function ModuleRow({
  category,
  reduce,
}: {
  category: Category;
  reduce: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { inView, progress, done } = useBoot(ref, reduce, 0.2, 1.8);

  const avg =
    category.skills.reduce((sum, s) => sum + s.level, 0) /
    category.skills.length;
  const avgShown = Math.round((avg * progress) / 100);

  return (
    <div ref={ref} className="relative py-10 sm:py-12">
      {/* top rule draws itself in */}
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-cyan-400 via-blue-500/60 to-transparent"
        initial={reduce ? false : { scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : undefined}
        transition={{ duration: 1, ease, delay: 0.05 }}
      />

      <div className="grid items-start gap-8 lg:grid-cols-[minmax(260px,340px)_1fr] lg:gap-14">
        {/* left: module header + average level */}
        <div>
          <div className="mb-3 flex items-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.25em]">
            <span className="text-cyan-300/90">MODULE_{category.number}</span>
            <span className="h-px flex-1 bg-white/10" />
            <span
              className={
                done
                  ? "text-emerald-300 drop-shadow-[0_0_8px_rgba(110,231,183,0.8)]"
                  : "text-cyan-200"
              }
            >
              {done ? "READY" : "LOADING…"}
            </span>
          </div>

          <div className="flex items-end gap-2">
            <span
              className={`bg-gradient-to-b from-white via-cyan-300 to-blue-500 bg-clip-text text-6xl font-extrabold leading-none tracking-[-0.05em] text-transparent tabular-nums sm:text-7xl ${
                done ? "drop-shadow-[0_0_18px_rgba(0,217,245,0.55)]" : ""
              }`}
            >
              {String(avgShown).padStart(2, "0")}
            </span>
            <span className="pb-1 font-mono text-xl font-bold text-cyan-300 sm:text-2xl">
              %
            </span>
            <span className="pb-2 pl-1 font-mono text-[10px] uppercase tracking-[0.25em] text-slate-400">
              avg
            </span>
          </div>

          <h3 className="mt-6 text-xl font-extrabold leading-tight tracking-[-0.03em] text-white sm:text-2xl">
            <span className="mr-2 bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              {category.number} —
            </span>
            {category.title}
          </h3>
        </div>

        {/* right: every skill has its own loader */}
        <ul className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {category.skills.map((skill, i) => (
            <SkillMeter
              key={skill.label}
              skill={skill}
              index={i}
              progress={progress}
              done={done}
              inView={inView}
              reduce={reduce}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Skills() {
  const reduce = useReducedMotion() ?? false;
  const initial = reduce ? false : "hidden";

  return (
    <section
      id="skills"
      className={`${jakarta.className} relative isolate w-full overflow-hidden py-24 text-white sm:py-32`}
      style={{ backgroundColor: NAVY }}
    >
      {/* moving cyber grid (floor) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[55%] overflow-hidden"
        style={{
          maskImage: "linear-gradient(to top, #000 0%, transparent 85%)",
          WebkitMaskImage: "linear-gradient(to top, #000 0%, transparent 85%)",
        }}
      >
        <motion.div
          className="absolute -inset-x-1/2 inset-y-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,217,245,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,245,0.55) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            transform: "perspective(500px) rotateX(62deg)",
            transformOrigin: "bottom",
            opacity: 0.22,
          }}
          animate={reduce ? undefined : { backgroundPositionY: ["0px", "64px"] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* CRT scanlines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] opacity-60"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.03) 0px, rgba(255,255,255,0.03) 1px, transparent 1px, transparent 4px)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-[4.7%]">
        <motion.div
          variants={container}
          initial={initial}
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* header */}
          <motion.div variants={fadeUp} className="mb-5 flex items-center gap-4">
            <span className="text-sm font-semibold uppercase tracking-[0.45em] text-white sm:text-base">
              Skills
            </span>
            <span className="h-px w-28 bg-gradient-to-r from-cyan-400 to-transparent" />
            <span className="hidden font-mono text-xs uppercase tracking-[0.25em] text-cyan-300/80 sm:inline">
              {"> skills.load()"}
              <motion.span
                className="ml-1 inline-block h-3 w-1.5 bg-cyan-300 align-middle"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              />
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp}
            className="text-[clamp(2rem,3.8vw,3.6rem)] font-extrabold leading-[1.1] tracking-[-0.04em]"
          >
            Technical{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Skills
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="mt-3 text-lg font-semibold text-slate-100 sm:text-xl"
          >
            Building the foundation for intelligent engineering.
          </motion.p>

          <motion.p
            variants={fadeUp}
            className="mt-3 max-w-[680px] text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            I&apos;m continuously developing my technical knowledge across
            software, electronics, and intelligent systems.
          </motion.p>
        </motion.div>

        {/* modules: open rows, no cards */}
        <div className="mt-14">
          {categories.map((c) => (
            <ModuleRow key={c.number} category={c} reduce={reduce} />
          ))}
          <div className="h-px w-full bg-gradient-to-r from-cyan-400/60 via-blue-500/30 to-transparent" />
        </div>
      </div>
    </section>
  );
}