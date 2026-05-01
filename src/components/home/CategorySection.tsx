"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { Category } from "@/types/blog";

const COLOR_MAP: Record<string, { bg: string; text: string; border: string }> = {
  work: {
    bg: "rgba(107,124,92,0.1)",
    text: "var(--color-category-work)",
    border: "rgba(107,124,92,0.3)",
  },
  tech: {
    bg: "rgba(92,107,124,0.1)",
    text: "var(--color-category-tech)",
    border: "rgba(92,107,124,0.3)",
  },
  daily: {
    bg: "rgba(124,107,92,0.1)",
    text: "var(--color-category-daily)",
    border: "rgba(124,107,92,0.3)",
  },
  reading: {
    bg: "rgba(124,92,107,0.1)",
    text: "var(--color-category-reading)",
    border: "rgba(124,92,107,0.3)",
  },
};

const DEFAULT_COLOR = {
  bg: "rgba(139,115,85,0.1)",
  text: "var(--color-accent-warm)",
  border: "rgba(139,115,85,0.3)",
};

type CategorySectionProps = {
  categories: Category[];
};

export function CategorySection({ categories }: CategorySectionProps) {
  if (categories.length === 0) return null;

  return (
    <section className="py-12">
      <h2
        className="mb-6 font-serif text-2xl font-normal"
        style={{ color: "var(--color-text-primary)" }}
      >
        カテゴリ
      </h2>
      <motion.ul
        className="flex flex-wrap gap-3"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-40px" }}
        variants={{
          hidden: {},
          show: { transition: { staggerChildren: 0.08 } },
        }}
      >
        {categories.map((cat) => {
          const key = (cat.slug ?? "").toLowerCase();
          const colors = COLOR_MAP[key] ?? DEFAULT_COLOR;
          return (
            <motion.li
              key={cat.id}
              variants={{
                hidden: { opacity: 0, scale: 0.92 },
                show: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: "easeOut" as const } },
              }}
            >
              <Link
                href={`/category/${cat.slug ?? cat.id}`}
                className="inline-flex items-center rounded-full border px-4 py-2 text-sm font-medium transition-opacity hover:opacity-70"
                style={{
                  backgroundColor: colors.bg,
                  color: colors.text,
                  borderColor: colors.border,
                }}
              >
                {cat.name}
              </Link>
            </motion.li>
          );
        })}
      </motion.ul>
    </section>
  );
}
