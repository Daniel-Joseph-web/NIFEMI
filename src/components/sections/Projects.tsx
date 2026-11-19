"use client";


import { useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { Plus_Jakarta_Sans } from "next/font/google";
import { CheckCircle2, FlaskConical, Hammer } from "lucide-react";
import type { LucideIcon } from "lucide-react";


const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});


const ease = [0.22, 1, 0.36, 1] as const;


const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.16, delayChildren: 0.1 } },
};


const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
};


type Kind = "completed" | "experiments" | "building";


type Category = {
  number: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  kind: Kind;
  accent: string; // rgba, used for border + spotlight
  projects: { name: string; description: string }[];
};


/* Replace the placeholder projects with your real ones
   (or move this array into src/data/portfolio.ts). */
const categories: Category[] = [
  {
    number: "01",
    title: "Completed Projects",
    subtitle: "Things I have actually built or completed.",
    icon: CheckCircle2,
    kind: "completed",
    accent: "rgba(0, 217, 245, 0.75)",
    projects: [
      {
        name: "Project Title",
        description: "Example project description goes here.",
      },
      {
        name: "Project Title",
        description: "Example project description goes here.",
      },
    ],
  },
  {
    number: "02",
    title: "Experiments & Explorations",
    subtitle: "Small technical experiments that show what I am learning.",
    icon: FlaskConical,
    kind: "experiments",
    accent: "rgba(60, 150, 255, 0.8)",
    projects: [
      {
        name: "Experiment Title",
        description: "Example project description goes here.",
      },
      {
        name: "Experiment Title",
        description: "Example project description goes here.",
      },
    ],
  },
  {
    number: "03",
    title: "Currently Building",
    subtitle: "Projects I am actively developing.",
    icon: Hammer,
    kind: "building",
    accent: "rgba(110, 120, 255, 0.8)",
    projects: [
      {
        name: "Project Title",
        description: "Example project description goes here.",
      },
      {
        name: "Project Title",
        description: "Example project description goes here.",
      },
    ],
  },
];


/* ---------- hover variants (propagate from the card to its children) ---------- */
const iconV: Variants = {
  rest: { rotate: 0, scale: 1 },
  hover: {
    rotate: [0, -14, 14, -6, 0],
    scale: 1.18,
    transition: { duration: 0.7, ease },
  },
};


const numberV: Variants = {
  rest: { opacity: 0.35, y: 0 },
  hover: { opacity: 0.8, y: -6, transition: { duration: 0.4, ease } },
};


const itemV: Variants = {
  rest: { x: 0, opacity: 0.8 },
  hover: (i: number) => ({
    x: 8,
    opacity: 1,
    transition: { duration: 0.4, ease, delay: i * 0.08 },
  }),
};


const spotlightV: Variants = {
  rest: { opacity: 0 },
  hover: { opacity: 1, transition: { duration: 0.3 } },
};


/* ---------- per-category footer animations ---------- */
function CompletedFooter() {
  return (
    <div className="flex items-center gap-3">
      <svg width="30" height="30" viewBox="0 0 28 28" fill="none">
        <motion.path
          d="M14 2a12 12 0 1 0 0 24a12 12 0 1 0 0-24"
          stroke="#22d3ee"
          strokeWidth="2.2"
          strokeLinecap="round"
          variants={{
            rest: { pathLength: 0.22, opacity: 0.5 },
            hover: { pathLength: 1, opacity: 1, transition: { duration: 0.9, ease } },
          }}
        />
        <motion.path
          d="M8 14.5l4 4 8-9"
          stroke="#67e8f9"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          variants={{
            rest: { pathLength: 0, opacity: 0 },
            hover: {
              pathLength: 1,
              opacity: 1,
              transition: { duration: 0.5, ease, delay: 0.55 },
            },
          }}
        />
      </svg>
      <span className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-200">
        Shipped
      </span>
    </div>
  );
}


function ExperimentsFooter() {
  const bubbles = [
    { left: "8%", size: 8 },
    { left: "24%", size: 12 },
    { left: "42%", size: 7 },
    { left: "58%", size: 14 },
    { left: "76%", size: 9 },
    { left: "90%", size: 6 },
  ];
  return (
    <div className="relative h-14 overflow-hidden">
      {bubbles.map((b, i) => (
        <motion.span
          key={i}
          className="absolute bottom-0 rounded-full border border-sky-300/70 bg-sky-400/25"
          style={{ left: b.left, width: b.size, height: b.size }}
          variants={{
            rest: { y: 0, opacity: 0 },
            hover: {
              y: -56,
              opacity: [0, 1, 0],
              transition: {
                duration: 1.5 + i * 0.18,
                repeat: Infinity,
                ease: "easeOut",
                delay: i * 0.12,
              },
            },
          }}
        />
      ))}
      <span className="absolute bottom-0 left-0 text-xs font-semibold uppercase tracking-[0.25em] text-sky-200">
        Experimenting
      </span>
    </div>
  );
}


function BuildingFooter() {
  return (
    <div>
      <div className="mb-3 flex items-center gap-2">
        <motion.span
          className="h-2.5 w-2.5 rounded-full bg-indigo-300"
          animate={{ scale: [1, 1.6, 1], opacity: [1, 0.4, 1] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          style={{ boxShadow: "0 0 12px rgba(165,180,252,0.9)" }}
        />
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-indigo-200">
          In progress
        </span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="relative h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-400"
          variants={{
            rest: { width: "22%" },
            hover: { width: "72%", transition: { duration: 1.2, ease } },
          }}
        >
          <motion.span
            className="absolute inset-y-0 w-8 bg-gradient-to-r from-transparent via-white/60 to-transparent"
            animate={{ x: [-40, 260] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      </div>
    </div>
  );
}


function Footer({ kind }: { kind: Kind }) {
  if (kind === "completed") return <CompletedFooter />;
  if (kind === "experiments") return <ExperimentsFooter />;
  return <BuildingFooter />;
}


/* ---------- frosted glass card ---------- */
function GlassCard({ category, reduce }: { category: Category; reduce: boolean }) {
  const { number, title, subtitle, icon: Icon, kind, accent, projects } = category;
  const [size, setSize] = useState({ w: 1, h: 1 });


  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const nx = useMotionValue(0.5);
  const ny = useMotionValue(0.5);


  const rotateX = useSpring(useTransform(ny, [0, 1], [9, -9]), {
    stiffness: 160,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(nx, [0, 1], [-9, 9]), {
    stiffness: 160,
    damping: 18,
  });


  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${px}px ${py}px, ${accent.replace(
    /[\d.]+\)$/,
    "0.28)"
  )}, transparent 65%)`;


  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setSize({ w: rect.width, h: rect.height });
    px.set(x);
    py.set(y);
    nx.set(x / rect.width);
    ny.set(y / rect.height);
  }


  function onLeave() {
    nx.set(0.5);
    ny.set(0.5);
  }


  return (
    <motion.div variants={fadeUp} style={{ perspective: 1100 }} className="h-full">
      <motion.div
        initial="rest"
        animate="rest"
        whileHover="hover"
        onMouseMove={reduce ? undefined : onMove}
        onMouseLeave={reduce ? undefined : onLeave}
        style={
          reduce
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        variants={{
          rest: {
            borderColor: "rgba(255,255,255,0.14)",
            y: 0,
          },
          hover: { borderColor: accent, y: -6 },
        }}
        transition={{ duration: 0.35, ease }}
        className="group relative flex h-full min-h-[460px] flex-col overflow-hidden rounded-[32px] border p-7 backdrop-blur-2xl sm:p-8"
        data-size={`${size.w}x${size.h}`}
      >
        {/* frosted glass body */}
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 55%, rgba(120,180,255,0.06) 100%)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.28), inset 0 -20px 40px rgba(0,60,160,0.12), 0 25px 60px rgba(0,0,0,0.45)",
          }}
        />


        {/* cursor spotlight */}
        {!reduce && (
          <motion.div
            aria-hidden="true"
            variants={spotlightV}
            className="pointer-events-none absolute inset-0"
            style={{ background: spotlight }}
          />
        )}


        {/* content */}
        <div className="relative z-10 flex h-full flex-col" style={{ transform: "translateZ(30px)" }}>
          <div className="mb-6 flex items-start justify-between">
            <motion.div
              variants={iconV}
              className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md"
              style={{ boxShadow: `0 0 28px ${accent.replace(/[\d.]+\)$/, "0.35)")}` }}
            >
              <Icon size={28} strokeWidth={1.8} className="text-cyan-200" />
            </motion.div>


            <motion.span
              variants={numberV}
              className="text-6xl font-extrabold leading-none tracking-[-0.05em]"
              style={{
                color: "transparent",
                WebkitTextStroke: "1.5px rgba(160,210,255,0.9)",
              }}
            >
              {number}
            </motion.span>
          </div>


          <h3 className="text-2xl font-extrabold leading-tight tracking-[-0.03em] text-white">
            {title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">{subtitle}</p>


          <ul className="mt-6 space-y-3">
            {projects.map((p, i) => (
              <motion.li
                key={i}
                custom={i}
                variants={itemV}
                className="rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3 backdrop-blur-md"
              >
                <p className="text-sm font-bold text-white">{p.name}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-300">
                  {p.description}
                </p>
              </motion.li>
            ))}
          </ul>


          <div className="mt-auto pt-8">
            <Footer kind={kind} />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}


export default function Projects() {
  const reduce = useReducedMotion() ?? false;
  const initial = reduce ? false : "hidden";


  return (
    <section
      id="projects"
      className={`${jakarta.className} relative isolate w-full overflow-hidden bg-[#020817] py-24 text-white sm:py-32`}
    >
      {/* glowing orbs behind the glass so the frosting is visible */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-[4%] top-[28%] z-0 h-72 w-72 rounded-full bg-cyan-400/30 blur-[90px]"
        animate={reduce ? undefined : { y: [0, -40, 0], x: [0, 25, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-[38%] top-[45%] z-0 h-80 w-80 rounded-full bg-blue-600/35 blur-[100px]"
        animate={reduce ? undefined : { y: [0, 30, 0], x: [0, -30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-[30%] z-0 h-72 w-72 rounded-full bg-indigo-500/35 blur-[90px]"
        animate={reduce ? undefined : { y: [0, -30, 0], x: [0, -20, 0] }}
        transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
      />


      {/* faint circuit grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,217,245,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,245,1) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(ellipse at 50% 50%, #000 0%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 50% 50%, #000 0%, transparent 72%)",
        }}
      />


      <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-[4.7%]">
        <motion.div
          variants={container}
          initial={initial}
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
        >
          {/* heading */}
          <motion.div variants={fadeUp} className="mb-5 flex items-center gap-4">
            <span className="text-sm font-semibold uppercase tracking-[0.45em] text-white sm:text-base">
              Projects
            </span>
            <span className="h-px w-28 bg-gradient-to-r from-cyan-400 to-transparent" />
          </motion.div>


          <motion.h2
            variants={fadeUp}
            className="max-w-[760px] text-[clamp(2rem,3.6vw,3.4rem)] font-extrabold leading-[1.1] tracking-[-0.04em]"
          >
            What I&apos;ve built, what I&apos;m testing, and{" "}
            <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
              what&apos;s next
            </span>
          </motion.h2>


          {/* cards */}
          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {categories.map((c) => (
              <GlassCard key={c.number} category={c} reduce={reduce} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}