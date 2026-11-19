"use client";


import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ArrowRight } from "lucide-react";


const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});


const ease = [0.22, 1, 0.36, 1] as const;


const container: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.2,
    },
  },
};


const fadeUp: Variants = {
  hidden: { opacity: 0, y: 25 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease },
  },
};


const lineReveal: Variants = {
  hidden: { opacity: 0, y: 35 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease },
  },
};


export default function Hero() {
  const reduce = useReducedMotion();
  const initial = reduce ? false : "hidden";


  return (
    <section
      id="home"
      className={`${jakarta.className} relative isolate min-h-[100svh] w-full overflow-hidden bg-[#020817] text-white`}
    >
      {/* ==========================================
          1. BACKGROUND IMAGE (bottom layer)
          /images/background.png already contains the
          NIFEMI watermark and the circuit lines
      ========================================== */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-no-repeat"
        style={{
          backgroundImage: "url('/images/background.png')",
          backgroundSize: "cover",
          backgroundPosition: "center 35%",
        }}
      />


      {/* ==========================================
          2. BLUE GLOW BEHIND THE PORTRAIT
      ========================================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background: `
            radial-gradient(
              ellipse 24% 44% at 63% 52%,
              rgba(0, 115, 255, 0.35) 0%,
              rgba(0, 85, 220, 0.20) 42%,
              transparent 78%
            ),
            radial-gradient(
              ellipse 35% 55% at 68% 59%,
              rgba(0, 155, 255, 0.20) 0%,
              transparent 76%
            ),
            radial-gradient(
              ellipse 18% 40% at 52% 55%,
              rgba(0, 200, 255, 0.13),
              transparent 75%
            )
          `,
          filter: "blur(20px)",
        }}
      />


      {/* CINEMATIC BLUE LIGHTING (also behind the portrait) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[2]"
        style={{
          background:
            "radial-gradient(ellipse at 75% 52%, rgba(0, 90, 255, 0.15), transparent 48%)",
        }}
      />


      {/* ==========================================
          3. HERO IMAGE OVERLAY (on top of background)
          /images/hero.png (transparent cut-out)
      ========================================== */}
      <div
        aria-hidden="true"
        className="hero-artwork absolute inset-0 z-[3] bg-no-repeat"
        style={{
          backgroundImage: "url('/images/hero.png')",
          backgroundSize: "cover",
          backgroundPosition: "center 35%",
          transform: "translateY(0.5in)", // Moved 1 inch up from 1.5in
        }}
      />


      {/* ==========================================
          4. LEFT DARK GRADIENT (keeps text readable)
      ========================================== */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[4]"
        style={{
          background:
            "linear-gradient(90deg, rgba(2,8,23,0.55) 0%, rgba(2,8,23,0.45) 24%, rgba(2,8,23,0.2) 43%, rgba(2,8,23,0.05) 60%, transparent 76%)",
        }}
      />


      {/* TOP FADE */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-32 bg-gradient-to-b from-[#020817]/30 to-transparent" />


      {/* BOTTOM FADE */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-44 bg-gradient-to-t from-[#020817]/95 to-transparent" />


      {/* ==========================================
          5. HERO TEXT
      ========================================== */}
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1600px] items-center px-6 pb-36 pt-32 sm:px-10 lg:px-[4.7%] lg:pb-40 lg:pt-28">
        <motion.div
          variants={container}
          initial={initial}
          animate="show"
          className="w-full max-w-[680px]"
        >
          {/* INTRO LABEL */}
          <motion.div
            variants={fadeUp}
            className="mb-6 flex items-center gap-4 sm:mb-7"
          >
            <span className="text-sm font-semibold uppercase tracking-[0.45em] text-white sm:text-base">
              Aspiring
            </span>
            <span className="h-px w-28 bg-cyan-400" />
          </motion.div>


          {/* MAIN HEADING */}
          <h1 className="font-extrabold leading-[1.08] tracking-[-0.045em]">
            <span className="block overflow-hidden pb-1 text-[clamp(2.25rem,4vw,4.1rem)]">
              <motion.span
                variants={lineReveal}
                className="inline-block"
              >
                Embedded Systems &amp;
              </motion.span>
            </span>


            <span className="block overflow-hidden pb-2 text-[clamp(2.7rem,5vw,5rem)]">
              <motion.span
                variants={lineReveal}
                className="inline-block"
              >
                <span className="text-cyan-400">AI</span> Engineer
              </motion.span>
            </span>
          </h1>


          {/* DESCRIPTION */}
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-[490px] text-base leading-relaxed text-slate-100 sm:text-xl lg:text-[26px]"
          >
            Building intelligent systems
            <br />
            where software meets hardware.
          </motion.p>


          {/* CALL TO ACTION */}
          <motion.div variants={fadeUp} className="mt-8 sm:mt-9">
            <Link
              href="#projects"
              className="group inline-flex items-center gap-4 rounded-full bg-cyan-400 px-9 py-[18px] text-base font-bold text-[#001326] shadow-[0_0_35px_rgba(0,217,245,0.3)] transition-all duration-300 hover:-translate-y-1 hover:bg-cyan-300 hover:shadow-[0_0_45px_rgba(0,217,245,0.5)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
            >
              Explore My Work
              <ArrowRight
                size={21}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}