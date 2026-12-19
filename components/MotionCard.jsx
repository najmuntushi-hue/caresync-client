"use client";
import { motion } from "motion/react";

export default function MotionCard({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay }}
      whileHover={{ y: -6, boxShadow: "0 12px 24px rgba(15, 118, 110, 0.18)" }}
    >
      {children}
    </motion.div>
  );
}
