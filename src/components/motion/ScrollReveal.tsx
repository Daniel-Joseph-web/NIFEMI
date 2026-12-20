"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

type Direction = "up" | "left" | "right";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
  distance?: number;
  duration?: number;
  amount?: number;
};

const revealEase = [0.22, 1, 0.36, 1] as const;

export default function ScrollReveal({
  children,
  className,
  delay = 0,
  direction = "up",
  distance = 18,
  duration = 0.62,
  amount = 0.18,
}: ScrollRevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const horizontalOffset = direction === "left" ? -distance : direction === "right" ? distance : 0;
  const verticalOffset = direction === "up" ? distance : 0;

  return (
    <motion.div
      initial={
        prefersReducedMotion
          ? false
          : { opacity: 0, x: horizontalOffset, y: verticalOffset }
      }
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{
        duration: prefersReducedMotion ? 0 : duration,
        delay: prefersReducedMotion ? 0 : delay,
        ease: revealEase,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
