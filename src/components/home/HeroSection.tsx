"use client";

import { motion } from "framer-motion";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export function HeroSection() {
  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="py-16 sm:py-24"
    >
      <motion.h1
        variants={item}
        className="font-serif text-5xl font-normal leading-tight tracking-tight sm:text-6xl"
        style={{ color: "var(--color-text-primary)" }}
      >
        My Notes
      </motion.h1>
      <motion.p
        variants={item}
        className="mt-4 text-lg"
        style={{ color: "var(--color-text-secondary)" }}
      >
        仕事・技術・日常のメモ帳
      </motion.p>
      <motion.div
        variants={item}
        className="mt-8 h-px w-16"
        style={{ backgroundColor: "var(--color-border-warm)" }}
      />
    </motion.section>
  );
}
