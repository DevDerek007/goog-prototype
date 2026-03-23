import type { Variants } from "framer-motion";

// ─── Container Variants ───

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

export const fastStaggerContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

// ─── Item Variants ───

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 200 } },
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -50 },
  show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 200 } },
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 50 },
  show: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 200 } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 200 } },
};

// ─── Special Animations ───

export const springBounce: Variants = {
  hidden: { scale: 0, rotate: -20 },
  show: { scale: 1, rotate: 0, transition: { type: "spring", bounce: 0.6, delay: 0.4 } },
};

export const bossHit: Variants = {
  idle: { x: 0 },
  hit: {
    x: [0, -10, 10, -5, 5, 0],
    transition: { duration: 0.4 },
  },
};

export const comboFill: Variants = {
  empty: { scale: 1, backgroundColor: "rgb(30 41 59)" },
  filled: {
    scale: [1, 1.2, 1],
    rotate: [0, 10, -10, 0],
    transition: { duration: 0.4 },
  },
};

export const pulseGlow = {
  animate: {
    boxShadow: [
      "0 0 0 0 rgba(99, 102, 241, 0)",
      "0 0 20px 10px rgba(99, 102, 241, 0.3)",
      "0 0 0 0 rgba(99, 102, 241, 0)",
    ],
    transition: { duration: 2, repeat: Infinity },
  },
};

// ─── Transition Presets ───

export const conicSpin = {
  animate: { rotate: 360 },
  transition: { duration: 25, repeat: Infinity, ease: "linear" as const },
};

export const gentleFloat = {
  animate: { y: [0, -10, 0] },
  transition: { duration: 4, repeat: Infinity },
};

export const slowSpin = (duration: number = 40) => ({
  animate: { rotate: 360 },
  transition: { duration, repeat: Infinity, ease: "linear" as const },
});

export const reverseSpin = (duration: number = 50) => ({
  animate: { rotate: -360 },
  transition: { duration, repeat: Infinity, ease: "linear" as const },
});
