import type { Metadata } from "next";
import Link from "next/link";

import { HeroSection } from "@/components/home/HeroSection";
import { CategorySection } from "@/components/home/CategorySection";
import { ArticleList } from "@/components/blog/ArticleList";
import { FetchErrorBanner } from "@/components/blog/FetchErrorBanner";
import { getBlogs, getCategories } from "@/lib/microcms";
import { defaultOgImagePath } from "@/lib/site";

export const metadata: Metadata = {
  title: "My Notes",
  description: "仕事・技術・日常のメモ帳",
  alternates: { canonical: "/" },
  openGraph: {
    title: "My Notes",
    description: "仕事・技術・日常のメモ帳",
    url: "/",
    images: [{ url: defaultOgImagePath, alt: "my notes" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "My Notes",
    description: "仕事・技術・日常のメモ帳",
    images: [defaultOgImagePath],
  },
};

/** 環境変数が未設定の開発環境でもビルドを通すため動的レンダリング */
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [{ contents: blogs, fetchFailed }, { contents: categories }] =
    await Promise.all([
      getBlogs({ limit: 6 }),
      getCategories(),
    ]);

  return (
    <>
      {/* 1. ヒーロー */}
      <HeroSection />

      {/* 2. 最新記事 */}
      <section className="pb-16">
        <div className="mb-8 flex items-baseline justify-between">
          <h2
            className="font-serif text-2xl font-normal"
            style={{ color: "var(--color-text-primary)" }}
          >
            最近の記事
          </h2>
          <Link
            href="/blog"
            className="text-sm transition-opacity hover:opacity-60"
            style={{ color: "var(--color-accent-warm)" }}
          >
            すべて見る →
          </Link>
        </div>

        <FetchErrorBanner show={fetchFailed} className="mb-6" />

        <ArticleList articles={blogs} />
      </section>

      {/* 3. カテゴリ */}
      <div
        className="h-px w-full"
        style={{ backgroundColor: "var(--color-border-warm)" }}
      />
      <CategorySection categories={categories} />
    </>
  );
}
