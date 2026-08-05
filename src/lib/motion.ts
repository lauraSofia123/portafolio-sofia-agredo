import { useReducedMotion } from "framer-motion";

interface FadeUpOptions {
  stagger?: number;
  distance?: number;
  duration?: number;
}

/**
 * Variants compartidos de fade-up para animaciones con framer-motion.
 * Respeta prefers-reduced-motion en toda la aplicación.
 */
export function useFadeUpVariants({
  stagger = 0.1,
  distance = 16,
  duration = 0.45,
}: FadeUpOptions = {}) {
  const shouldReduceMotion = useReducedMotion();

  return {
    containerVariants: {
      hidden: { opacity: 0 },
      show: {
        opacity: 1,
        transition: { staggerChildren: shouldReduceMotion ? 0 : stagger },
      },
    },
    itemVariants: {
      hidden: { opacity: 0, y: shouldReduceMotion ? 0 : distance },
      show: {
        opacity: 1,
        y: 0,
        transition: {
          duration: shouldReduceMotion ? 0.01 : duration,
          ease: "easeOut",
        },
      },
    },
  };
}