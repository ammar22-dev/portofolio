import { motion, useReducedMotion } from 'framer-motion';

/**
 * Restrained scroll-reveal wrapper aligned with MOTION 2 dial.
 * Honors prefers-reduced-motion cleanly.
 */
export function Reveal({ children, delay = 0, className = '', y = 10 }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.32, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
