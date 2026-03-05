import { motion } from "motion/react";

export const DoodleArrow = ({ className = "" }) => (
  <svg viewBox="0 0 100 100" className={`doodle-path ${className}`}>
    <motion.path
      d="M10,50 Q40,10 90,50 M70,35 L90,50 L70,65"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
    />
  </svg>
);

export const DoodleCircle = ({ className = "" }) => (
  <svg viewBox="0 0 100 100" className={`doodle-path ${className}`}>
    <motion.path
      d="M50,10 A40,40 0 1,1 49.9,10"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      transition={{ duration: 2, ease: "easeInOut" }}
    />
  </svg>
);

export const DoodleSparkle = ({ className = "" }) => (
  <svg viewBox="0 0 100 100" className={`doodle-path ${className}`}>
    <motion.path
      d="M50,10 L55,45 L90,50 L55,55 L50,90 L45,55 L10,50 L45,45 Z"
      initial={{ pathLength: 0, scale: 0 }}
      whileInView={{ pathLength: 1, scale: 1 }}
      transition={{ duration: 1, ease: "backOut" }}
    />
  </svg>
);

export const DoodleZigZag = ({ className = "" }) => (
  <svg viewBox="0 0 100 20" className={`doodle-path ${className}`}>
    <motion.path
      d="M0,10 L10,0 L20,10 L30,0 L40,10 L50,0 L60,10 L70,0 L80,10 L90,0 L100,10"
      initial={{ pathLength: 0 }}
      whileInView={{ pathLength: 1 }}
      transition={{ duration: 1.5, ease: "linear" }}
    />
  </svg>
);
