import Link from "next/link";
import type { Category } from "@/types/blog";

/**
 * microCMS の category.slug をキーに背景色・文字色をマッピング。
 * color フィールドは hex (#6B7C5C) なので色キーとしては使わない。
 */
const COLOR_MAP: Record<string, { bg: string; text: string }> = {
  work:    { bg: "rgba(107,124,92,0.12)",  text: "var(--color-category-work)" },
  tech:    { bg: "rgba(92,107,124,0.12)",  text: "var(--color-category-tech)" },
  daily:   { bg: "rgba(124,107,92,0.12)",  text: "var(--color-category-daily)" },
  reading: { bg: "rgba(124,92,107,0.12)",  text: "var(--color-category-reading)" },
};

const DEFAULT_COLOR = {
  bg: "rgba(139,115,85,0.12)",
  text: "var(--color-accent-warm)",
};

function categoryHref(category: Category): string {
  return `/category/${category.slug ?? category.id}`;
}

type CategoryBadgeProps = {
  category?: Category;
  size?: "sm" | "md";
  className?: string;
};

export function CategoryBadge({
  category,
  size = "sm",
  className,
}: CategoryBadgeProps) {
  if (!category) return null;

  // slug をキーに色を決定（color は hex 値なのでキーとして使わない）
  const key = (category.slug ?? "").toLowerCase();
  const colors = COLOR_MAP[key] ?? DEFAULT_COLOR;

  const sizeClass =
    size === "md"
      ? "px-3 py-1 text-xs font-medium"
      : "px-2.5 py-0.5 text-[11px] font-medium";

  return (
    <Link
      href={categoryHref(category)}
      className={`inline-flex items-center rounded-full transition-opacity hover:opacity-75 ${sizeClass} ${className ?? ""}`}
      style={{ backgroundColor: colors.bg, color: colors.text }}
    >
      {category.name}
    </Link>
  );
}
