"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Plus_Jakarta_Sans } from "next/font/google";
import {
  BookOpen,
  FlaskConical,
  GraduationCap,
  RefreshCw,
  Search,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease } },
};

/*
  The portrait wrapper is 130% as tall as the circle. The circle sits in the
  bottom 100%, so the top 30% of the photo (head + hair) "pops out" above it.
  The mask keeps everything above the circle's centre line, and below that
  line it only keeps what falls inside the circle.
*/
const POP_MASK =
  "linear-gradient(#000, #000) top / 100% 61.54% no-repeat, radial-gradient(ellipse 50% 38.46% at 50% 61.54%, #000 99%, transparent 100%)";

/* ---------- content ---------- */
const priorities = [
  "Strengthening my understanding of computer engineering.",
  "Exploring electronics and microcontroller programming.",
  "Developing programming skills using C/C++ and Python.",
  "Understanding embedded systems architecture.",
  "Exploring artificial intelligence and connected devices.",
];

const education = {
  institution: "Obafemi Awolowo University",
  programme: "Computer Engineering",
  // Add real courses / certifications here. The "Relevant courses" line only
  // appears when this array has items, so no placeholder text is shown.
  courses: [] as string[],
};

type Step = { title: string; text: string; icon: LucideIcon };

const steps: Step[] = [
  {
    title: "Explore",
    text: "Understand the problem and research possible solutions.",
    icon: Search,
  },
  {
    title: "Understand",
    text: "Learn the underlying principles, components, and technologies.",
    icon: BookOpen,
  },
  {
    title: "Experiment",
    text: "Test ideas through practical exercises and prototypes.",
    icon: FlaskConical,
  },
  {
    title: "Improve",
    text: "Analyze results, identify limitations, and refine the solution.",
    icon: RefreshCw,
  },
];

/* ---------- sub-header used by each block ---------- */
function BlockLabel({ children }: { children: string }) {
  return (
    <div className="mb-5 flex items-center gap-4">
      <span className="text-sm font-semibold uppercase tracking-[0.45em] text-white sm:text-base">
        {children}
      </span>
      <span className="h-px w-28 bg-gradient-to-r from-cyan-400 to-transparent" />
    </div>
  );
}

/* ---------- MY LEARNING JOURNEY ---------- */
function LearningBlock({ reduce }: { reduce: boolean }) {
  const initial = reduce ? false : "hidden";

  return (
    <div className="grid items-start gap-16 lg:grid-cols-2 lg:gap-20">
      {/* left: story + education */}
      <motion.div
        variants={container}
        initial={initial}
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div variants={fadeUp}>
          <BlockLabel>Learning</BlockLabel>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          className="text-[clamp(2rem,3.6vw,3.4rem)] font-extrabold leading-[1.1] tracking-[-0.04em]"
        >
          My Learning{" "}
          <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Journey
          </span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="mt-3 text-lg font-semibold text-slate-100 sm:text-xl"
        >
          Every expert starts with a question. Every engineer starts by
          learning.
        </motion.p>

        <motion.p
          variants={fadeUp}
          className="mt-5 max-w-[620px] text-base leading-relaxed text-slate-300 sm:text-lg"
        >
          My journey into engineering is built around curiosity, continuous
          learning, and the desire to understand the technology shaping our
          world.
        </motion.p>

        <motion.p
          variants={fadeUp}
          className="mt-4 max-w-[620px] text-base leading-relaxed text-slate-300 sm:text-lg"
        >
          I&apos;m developing my knowledge through academic study, independent
          research, practical exercises, and personal exploration.
        </motion.p>

        {/* education */}
        <motion.div variants={fadeUp} className="relative mt-10 max-w-[620px]">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-cyan-400/70 via-blue-500/30 to-transparent"
          />
          <div className="flex items-center gap-5 py-6">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-cyan-400/60 bg-[#020817] shadow-[0_0_22px_rgba(0,217,245,0.35)]">
              <GraduationCap
                size={26}
                strokeWidth={2}
                className="text-cyan-300"
              />
            </div>
            <div className="min-w-0">
              <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-cyan-300/90">
                Education
              </div>
              <div className="mt-1 text-lg font-extrabold leading-snug tracking-[-0.02em] text-white sm:text-xl">
                {education.institution}
              </div>
              <div className="text-sm font-semibold text-cyan-200 sm:text-base">
                {education.programme}
              </div>
              {education.courses.length > 0 && (
                <div className="mt-2 text-sm leading-relaxed text-slate-300">
                  <span className="font-semibold text-slate-100">
                    Relevant courses:
                  </span>{" "}
                  {education.courses.join(", ")}
                </div>
              )}
            </div>
          </div>
          <span
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-cyan-400/40 via-blue-500/20 to-transparent"
          />
        </motion.div>
      </motion.div>

      {/* right: priorities + what's next */}
      <div>
        <motion.h3
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease }}
          className="mb-2 font-mono text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300 sm:text-sm"
        >
          {"> My current learning priorities"}
        </motion.h3>

        <ul>
          {priorities.map((item, i) => (
            <motion.li
              key={item}
              initial={reduce ? false : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.8 }}
              transition={{ duration: 0.6, ease, delay: i * 0.08 }}
              className="relative flex items-start gap-5 py-5"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-cyan-400/50 via-blue-500/20 to-transparent"
              />
              <span className="font-mono text-sm font-bold tabular-nums text-cyan-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.7)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="text-base font-semibold leading-snug text-slate-100 sm:text-lg">
                {item}
              </span>
            </motion.li>
          ))}
          <li
            aria-hidden="true"
            className="h-px w-full bg-gradient-to-r from-cyan-400/50 via-blue-500/20 to-transparent"
          />
        </ul>

        {/* what comes next */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease }}
          className="relative mt-10 pl-6"
        >
          <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-cyan-300 via-blue-500 to-indigo-500 shadow-[0_0_18px_rgba(0,217,245,0.8)]" />
          <h3 className="text-xl font-extrabold tracking-[-0.03em] sm:text-2xl">
            What comes{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-blue-500 bg-clip-text text-transparent">
              next?
            </span>
          </h3>
          <p className="mt-2 max-w-[560px] text-base font-medium leading-relaxed text-slate-100 sm:text-lg">
            My goal is to gradually move from understanding engineering
            concepts to designing, developing, testing, and improving complete
            intelligent systems.
          </p>
        </motion.div>
      </div>
    </div>
  );
}

/* ---------- HOW I APPROACH ENGINEERING ---------- */
function ApproachBlock({ reduce }: { reduce: boolean }) {
  const initial = reduce ? false : "hidden";

  return (
    <div>
      <motion.div
        variants={container}
        initial={initial}
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div variants={fadeUp}>
          <BlockLabel>Approach</BlockLabel>
        </motion.div>

        <motion.h2
          variants={fadeUp}
          className="text-[clamp(2rem,3.6vw,3.4rem)] font-extrabold leading-[1.1] tracking-[-0.04em]"
        >
          How I Approach{" "}
          <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Engineering
          </span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="mt-5 max-w-[760px] text-base leading-relaxed text-slate-300 sm:text-lg"
        >
          I believe engineering is more than knowing how to use tools or write
          code. It involves understanding problems, asking the right questions,
          experimenting with possible solutions, and learning from the results.
        </motion.p>
      </motion.div>

      {/* process line */}
      <div className="relative mt-14">
        {/* vertical line (mobile) */}
        <motion.span
          aria-hidden="true"
          className="absolute bottom-8 left-8 top-8 w-px origin-top bg-gradient-to-b from-cyan-400 via-blue-500/60 to-cyan-400/20 lg:hidden"
          initial={reduce ? false : { scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, ease }}
        />
        {/* horizontal line (desktop) */}
        <motion.span
          aria-hidden="true"
          className="absolute left-8 right-8 top-8 hidden h-px origin-left bg-gradient-to-r from-cyan-400 via-blue-500/60 to-cyan-400/30 lg:block"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.4, ease }}
        />

        <ol className="relative grid gap-10 lg:grid-cols-4 lg:gap-8">
          {steps.map(({ title, text, icon: Icon }, i) => (
            <motion.li
              key={title}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, ease, delay: i * 0.15 }}
              className="flex gap-5 lg:flex-col lg:gap-6"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-cyan-400/60 bg-[#020817] shadow-[0_0_26px_rgba(0,217,245,0.35)]">
                <Icon size={26} strokeWidth={2} className="text-cyan-300" />
              </div>

              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-cyan-300/90">
                  STEP_{String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-1 bg-gradient-to-r from-white to-cyan-300 bg-clip-text text-2xl font-extrabold tracking-[-0.03em] text-transparent">
                  {title}
                </h3>
                <p className="mt-2 max-w-[300px] text-sm leading-relaxed text-slate-300 sm:text-base">
                  {text}
                </p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>

      {/* closing statement */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.8, ease }}
        className="relative mt-14 pl-6"
      >
        <span className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-cyan-300 via-blue-500 to-indigo-500 shadow-[0_0_18px_rgba(0,217,245,0.8)]" />
        <p className="max-w-[820px] text-base font-medium leading-relaxed text-slate-100 sm:text-lg">
          I see every project as an opportunity to develop not only technical
          skills but also the ability to think critically and approach problems
          creatively.
        </p>
      </motion.div>
    </div>
  );
}

/* ---------- ABOUT (everything in one section) ---------- */
export default function About() {
  const reduce = useReducedMotion() ?? false;
  const initial = reduce ? false : "hidden";

  return (
    <section
      id="about"
      className={`${jakarta.className} relative isolate w-full overflow-hidden bg-[#020817] py-24 text-white sm:py-32`}
    >
      {/* faint circuit grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,217,245,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,217,245,1) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse at 30% 20%, #000 0%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 30% 20%, #000 0%, transparent 70%)",
        }}
      />

      {/* neon glows further down the section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: `
            radial-gradient(ellipse 35% 18% at 90% 48%, rgba(0,217,245,0.12), transparent 70%),
            radial-gradient(ellipse 35% 18% at 6% 78%, rgba(0,100,255,0.14), transparent 70%)
          `,
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-[4.7%]">
        {/* ================= INTRO: portrait + text ================= */}
        <div className="grid items-center gap-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-10">
          {/* ---------- PORTRAIT IN CIRCLE ---------- */}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.9, ease }}
            className="flex justify-center pt-[12%] lg:pt-[8%]"
          >
            <div className="relative aspect-square w-[min(80vw,460px)]">
              {/* outer glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-10 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle, rgba(0,140,255,0.45) 0%, rgba(0,217,245,0.12) 45%, transparent 70%)",
                  filter: "blur(30px)",
                }}
              />

              {/* spinning gradient ring */}
              <motion.div
                aria-hidden="true"
                className="absolute -inset-[5px] rounded-full"
                style={{
                  background:
                    "conic-gradient(from 0deg, #00d9f5, #0073ff, #020817 35%, #0073ff 60%, #00d9f5 80%, #020817 95%, #00d9f5)",
                }}
                animate={reduce ? undefined : { rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
              />

              {/* circle body */}
              <div
                aria-hidden="true"
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "radial-gradient(circle at 50% 30%, #0a3a8a 0%, #05204f 45%, #020b20 100%)",
                  boxShadow:
                    "inset 0 0 60px rgba(0,217,245,0.25), 0 0 50px rgba(0,115,255,0.35)",
                }}
              />

              {/* dotted orbit */}
              <div
                aria-hidden="true"
                className="absolute -inset-5 rounded-full border border-dashed border-cyan-400/30"
              />

              {/* portrait: needs a transparent-background PNG */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/about.png"
                alt="Nifemi"
                className="absolute bottom-0 left-0 h-[130%] w-full object-cover object-top"
                style={{
                  WebkitMask: POP_MASK,
                  mask: POP_MASK,
                  filter: "drop-shadow(0 10px 25px rgba(0,0,0,0.45))",
                }}
              />
            </div>
          </motion.div>

          {/* ---------- TEXT ---------- */}
          <motion.div
            variants={container}
            initial={initial}
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="max-w-[640px]"
          >
            <motion.div variants={fadeUp}>
              <BlockLabel>About Me</BlockLabel>
            </motion.div>

            <motion.h2
              variants={fadeUp}
              className="text-[clamp(2rem,3.6vw,3.4rem)] font-extrabold leading-[1.1] tracking-[-0.04em]"
            >
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Nifemi
              </span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="mt-6 text-base leading-relaxed text-slate-200 sm:text-lg"
            >
              An aspiring{" "}
              <span className="font-semibold text-white">
                Embedded Systems and AI Engineer
              </span>{" "}
              with a growing interest in the technologies that connect
              software, electronics, and intelligent machines.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              What fascinates me about engineering is the ability to transform
              an idea into something tangible: a device that responds to its
              environment, a system that solves a problem, or technology that
              makes everyday life better.
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              I&apos;m currently building my foundation in computer
              engineering, exploring embedded systems, artificial intelligence,
              robotics, and the Internet of Things (IoT).
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              My journey is still unfolding, and I see every new concept,
              experiment, and challenge as an opportunity to become a better
              engineer.
            </motion.p>

            {/* WHAT DRIVES ME */}
            <motion.div
              variants={fadeUp}
              className="relative mt-9 rounded-[36px] px-7 py-8 sm:px-10 sm:py-9"
              style={{
                background:
                  "linear-gradient(145deg, #0e4aa8 0%, #0a3a8a 45%, #072b6b 100%)",
                boxShadow: `
                  14px 18px 32px rgba(0, 0, 0, 0.55),
                  -8px -8px 22px rgba(40, 130, 255, 0.18),
                  inset 6px 6px 14px rgba(120, 190, 255, 0.35),
                  inset -8px -10px 18px rgba(2, 14, 50, 0.65)
                `,
              }}
            >
              <h3 className="mb-3 text-sm font-bold uppercase tracking-[0.3em] text-cyan-300">
                What drives me
              </h3>
              <p className="text-base font-medium leading-relaxed text-white sm:text-lg">
                A desire to understand how things work, explore what&apos;s
                possible, and eventually contribute to technologies that make a
                meaningful difference.
              </p>
            </motion.div>
          </motion.div>
        </div>

        {/* ================= LEARNING JOURNEY ================= */}
        <div className="relative mt-24 pt-20 sm:mt-28 sm:pt-24">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-cyan-400/70 via-blue-500/30 to-transparent"
          />
          <LearningBlock reduce={reduce} />
        </div>

        {/* ================= APPROACH ================= */}
        <div className="relative mt-24 pt-20 sm:mt-28 sm:pt-24">
          <span
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-cyan-400/70 via-blue-500/30 to-transparent"
          />
          <ApproachBlock reduce={reduce} />
        </div>
      </div>
    </section>
  );
}