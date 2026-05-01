import type { Metadata } from "next";

import { ArticleList } from "@/components/blog/ArticleList";
import { FetchErrorBanner } from "@/components/blog/FetchErrorBanner";
import { Pagination } from "@/components/blog/Pagination";
import { getBlogs } from "@/lib/microcms";
import { defaultOgImagePath } from "@/lib/site";

export const metadata: Metadata = {
  title: "すべての記事",
  description: "my notes に投稿されたすべての記事一覧です。",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: "すべての記事",
    description: "my notes に投稿されたすべての記事一覧です。",
    url: "/blog",
    images: [{ url: defaultOgImagePath, alt: "my notes" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "すべての記事 | my notes",
    description: "my notes に投稿されたすべての記事一覧です。",
    images: [defaultOgImagePath],
  },
};

const LIMIT = 9;

type Props = {
  searchParams: Promise<{ page?: string }>;
};

export default async function BlogListPage({ searchParams }: Props) {
  const { page: raw } = await searchParams;
  const parsed = parseInt(raw ?? "1", 10);
  const currentPage = Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
  const offset = (currentPage - 1) * LIMIT;

  const { contents, totalCount, fetchFailed } = await getBlogs({
    limit: LIMIT,
    offset,
  });

  return (
    <div>
      {/* ページヘッダー */}
      <div className="mb-10 border-b pb-8" style={{ borderColor: "var(--color-border-warm)" }}>
        <h1
          className="font-serif text-3xl font-normal"
          style={{ color: "var(--color-text-primary)" }}
        >
          すべての記事
        </h1>
        {!fetchFailed && (
          <p
            className="mt-2 text-sm"
            style={{ color: "var(--color-text-muted)" }}
          >
            全 {totalCount} 件
          </p>
        )}
      </div>

      <FetchErrorBanner show={fetchFailed} className="mb-8" />

      {/* 記事グリッド */}
      <ArticleList articles={contents} className="mb-12" />

      {/* ページネーション */}
      <Pagination
        totalCount={totalCount}
        currentPage={currentPage}
        limit={LIMIT}
        pathname="/blog"
      />
    </div>
  );
}
