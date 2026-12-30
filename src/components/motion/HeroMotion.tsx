"use client";

import { motion, useReducedMotion } from "framer-motion";

const revealEase = [0.22, 1, 0.36, 1] as const;

type AnimatedHeroTitleProps = { title: string };
type AnimatedHeroWatermarkProps = { label: string };

export function AnimatedHeroTitle({ title }: AnimatedHeroTitleProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = title.trim().split(/\s+/).filter(Boolean);
  const accentStart = Math.max(0, words.length - Math.min(2, words.length));

  return (
    <h1 className="mt-5 max-w-[560px] text-balance font-serif text-[clamp(3.3rem,6.1vw,5.8rem)] font-normal leading-[0.98] tracking-[-0.065em] text-ink sm:mt-6">
      <span className="sr-only">{title}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <motion.span
            key={`${word}-${index}`}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.72,
              delay: prefersReducedMotion ? 0 : 0.14 + index * 0.12,
              ease: revealEase,
            }}
            className={`mr-[0.23em] inline-block last:mr-0 ${index >= accentStart ? "hero-gradient-text" : ""}`}
          >
            {word}
          </motion.span>
        ))}
      </span>
    </h1>
  );
}

export function AnimatedHeroWatermark({ label }: AnimatedHeroWatermarkProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.p
      aria-hidden="true"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, delay: prefersReducedMotion ? 0 : 0.25, ease: revealEase }}
      className="hero-watermark pointer-events-none absolute left-1/2 top-[1%] z-0 hidden -translate-x-1/2 whitespace-nowrap font-serif text-[clamp(9rem,17vw,15rem)] font-normal leading-[0.85] tracking-[-0.09em] lg:block"
    >
      {label.toUpperCase()}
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
