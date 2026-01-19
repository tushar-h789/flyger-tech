import { Variants } from "framer-motion";

/**
 * Centralized card animation variants
 * Use these animations for all cards across the website
 */

// Container animation for card grids
export const cardContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

// Individual card animation - opens with scale, fade, and slide
export const cardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 40,
    scale: 0.85,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

// Content container inside card - waits for card to open
export const cardContentVariants: Variants = {
  hidden: {
    opacity: 0,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.3,
    },
  },
};

// Individual content items (icon, title, description, etc.)
export const cardItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 15,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

// Viewport configuration for scroll-triggered animations
// Set once: false to trigger animation every time section comes into view
export const cardViewportConfig = {
  once: false,
  amount: 0.15,
  margin: "0px 0px -50px 0px",
} as const;
