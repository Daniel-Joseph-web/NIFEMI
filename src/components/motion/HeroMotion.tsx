"use client";

import { motion, useReducedMotion } from "framer-motion";

const titleWords = ["Software", "meets", "the", "real", "world."];
const revealEase = [0.22, 1, 0.36, 1] as const;

export function AnimatedHeroTitle() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <h1 className="mt-5 max-w-[560px] text-balance font-serif text-[clamp(3.3rem,6.1vw,5.8rem)] font-normal leading-[0.98] tracking-[-0.065em] text-ink sm:mt-6">
      <span className="sr-only">Software meets the real world.</span>
      <span aria-hidden="true">
        {titleWords.map((word, index) => (
          <motion.span
            key={word}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.72,
              delay: prefersReducedMotion ? 0 : 0.14 + index * 0.12,
              ease: revealEase,
            }}
            className={`mr-[0.23em] inline-block last:mr-0 ${index > 2 ? "hero-gradient-text" : ""}`}
          >
            {word}
          </motion.span>
        ))}
      </span>
    </h1>
  );
}

export function AnimatedHeroWatermark() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.p
      aria-hidden="true"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: prefersReducedMotion ? 0 : 0.25, ease: revealEase }}
      className="hero-watermark pointer-events-none absolute left-1/2 top-[1%] z-0 hidden -translate-x-1/2 whitespace-nowrap font-serif text-[clamp(9rem,17vw,15rem)] font-normal leading-[0.85] tracking-[-0.09em] lg:block"
    >
      NIFEMI
    </motion.p>
  );
}

export function AnimatedHeroGlow() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className="hero-glow absolute inset-0 rounded-full"
      initial={prefersReducedMotion ? false : { opacity: 0.55, scale: 0.94 }}
      animate={
        prefersReducedMotion
          ? { opacity: 0.8, scale: 1 }
          : { opacity: [0.55, 0.9, 0.55], scale: [0.94, 1.04, 0.94] }
      }
      transition={
        prefersReducedMotion
          ? { duration: 0.2 }
          : { duration: 8, repeat: Infinity, ease: "easeInOut" }
      }
    />
  );
}
