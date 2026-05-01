"use client";

import Image from "next/image";
import Link from "next/link";
import { format } from "date-fns";
import { ja } from "date-fns/locale";
import { motion } from "framer-motion";
import type { Blog } from "@/types/blog";
import { CategoryBadge } from "@/components/blog/CategoryBadge";

type ArticleCardProps = {
  blog: Blog;
};

export function ArticleCard({ blog }: ArticleCardProps) {
  const date = blog.publishedAt
    ? format(new Date(blog.publishedAt), "yyyy年MM月dd日", { locale: ja })
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{
        y: -4,
        boxShadow:
          "0 12px 32px -8px rgba(44,43,41,0.14), 0 4px 12px -4px rgba(44,43,41,0.08)",
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      style={{
        backgroundColor: "var(--color-bg-card)",
        border: "1px solid var(--color-border-warm)",
        borderRadius: "12px",
      }}
      className="group relative overflow-hidden"
    >
      {/* ── カード全体を覆うメインリンク（z-0 で背面） ── */}
      <Link
        href={`/blog/${blog.id}`}
        className="absolute inset-0 z-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        aria-label={blog.title}
      />

      {/* ── カードコンテンツ（リンクの外に置く）── */}
      <div className="pointer-events-none flex flex-col">
        {/* サムネイル */}
        <div
          className="relative aspect-[16/9] w-full overflow-hidden"
          style={{
            backgroundColor: blog.thumbnail?.url
              ? undefined
              : "var(--color-bg-muted)",
          }}
        >
          {blog.thumbnail?.url ? (
            <Image
              src={blog.thumbnail.url}
              alt={blog.title}
              fill
              unoptimized
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <span
                className="font-serif text-3xl"
                style={{ color: "var(--color-text-muted)" }}
                aria-hidden
              >
                ✦
              </span>
            </div>
          )}
        </div>

        {/* 本文エリア */}
        <div className="flex flex-1 flex-col gap-2 p-4">
          {/* カテゴリバッジ（z-10 でメインリンクの上に出してクリック可能にする） */}
          {blog.categories && (
            <div className="pointer-events-auto relative z-10">
              <CategoryBadge category={blog.categories} size="sm" />
            </div>
          )}

          {/* タイトル */}
          <h2
            className="line-clamp-2 font-serif text-[18px] font-normal leading-snug"
            style={{ color: "var(--color-text-primary)" }}
          >
            {blog.title}
          </h2>

          {/* 概要 */}
          {blog.description && (
            <p
              className="line-clamp-3 text-sm leading-relaxed"
              style={{ color: "var(--color-text-secondary)" }}
            >
              {blog.description}
            </p>
          )}

          {/* フッター: 日付 + 矢印 */}
          <div className="mt-auto flex items-center justify-between pt-3">
            {date ? (
              <time
                dateTime={blog.publishedAt}
                className="text-xs tabular-nums"
                style={{ color: "var(--color-text-muted)" }}
              >
                {date}
              </time>
            ) : (
              <span />
            )}
            <span
              className="text-base transition-transform duration-300 group-hover:translate-x-1"
              style={{ color: "var(--color-accent-warm)" }}
              aria-hidden
            >
              →
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
