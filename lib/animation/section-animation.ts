import { Variants } from "framer-motion";

/**
 * Centralized animations for two-column sections
 * (Image on left/right + Content on right/left)
 * Use these animations for all similar sections across the website
 */

// Container animation for two-column sections
export const sectionContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

// Left side image/content animation
// Fade in with scale (zoom in) and slide up effect
export const sectionLeftVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.85,
    y: 40,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 1.0,
      ease: [0.16, 1, 0.3, 1] as const,
      opacity: {
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1] as const,
      },
      scale: {
        duration: 1.0,
        ease: [0.16, 1, 0.3, 1] as const,
      },
      y: {
        duration: 1.0,
        ease: [0.16, 1, 0.3, 1] as const,
      },
      filter: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  },
};

// Right side content animation
// Fade in with scale (zoom in) and slide up effect
export const sectionRightVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.9,
    y: 50,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 1.0,
      ease: [0.16, 1, 0.3, 1] as const,
      opacity: {
        duration: 0.9,
        ease: [0.16, 1, 0.3, 1] as const,
      },
      scale: {
        duration: 1.0,
        ease: [0.16, 1, 0.3, 1] as const,
      },
      y: {
        duration: 1.0,
        ease: [0.16, 1, 0.3, 1] as const,
      },
      filter: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  },
};

// Stat/Info card overlay animation
// Fade in with scale and slide up
export const sectionStatCardVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 30,
    scale: 0.8,
    filter: "blur(6px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      delay: 0.5,
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

// Content items animation (headline, text, etc.)
// Fade in with scale and slide up
export const sectionContentItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 25,
    scale: 0.95,
    filter: "blur(4px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      delay: 0.4,
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

// Feature/List item animation (for staggered list items)
// Fade in with scale and slide up
export const sectionFeatureItemVariants: Variants = {
  hidden: {
    opacity: 0,
    y: 20,
    scale: 0.95,
    filter: "blur(4px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: {
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

// Viewport configuration for scroll-triggered animations
// Set once: false to trigger animation every time section comes into view
export const sectionViewportConfig = {
  once: false,
  amount: 0.15,
  margin: "0px 0px -50px 0px",
} as const;
