import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ArticleList } from "@/components/blog/ArticleList";
import { FetchErrorBanner } from "@/components/blog/FetchErrorBanner";
import { Pagination } from "@/components/blog/Pagination";
import { getBlogsByCategoryId, getCategoryBySlug } from "@/lib/microcms";
import { defaultOgImagePath } from "@/lib/site";

const LIMIT = 9;

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
};

/* ─── generateMetadata ─────────────────────────────── */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) return { title: "カテゴリが見つかりません" };
  const title = `${category.name}の記事`;
  const description = `${category.name} カテゴリの記事一覧です。`;
  const path = `/category/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      images: [{ url: defaultOgImagePath, alt: "my notes" }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | my notes`,
      description,
      images: [defaultOgImagePath],
    },
  };
}

/* ─── Page ─────────────────────────────────────────── */
export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const { page: raw } = await searchParams;

  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const parsed = parseInt(raw ?? "1", 10);
  const currentPage = Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
  const offset = (currentPage - 1) * LIMIT;

  const { contents, totalCount, fetchFailed } = await getBlogsByCategoryId(
    category.id,
    { limit: LIMIT, offset }
  );

  const pathname = `/category/${slug}`;

  return (
    <div>
      {/* パンくず */}
      <nav
        className="mb-8 flex items-center gap-2 text-sm"
        style={{ color: "var(--color-text-muted)" }}
        aria-label="パンくずリスト"
      >
        <Link href="/" className="transition-opacity hover:opacity-60">
          ホーム
        </Link>
        <span aria-hidden>/</span>
        <Link href="/blog" className="transition-opacity hover:opacity-60">
          ブログ
        </Link>
        <span aria-hidden>/</span>
        <span style={{ color: "var(--color-text-secondary)" }}>
          {category.name}
        </span>
      </nav>

      {/* ページヘッダー */}
      <div
        className="mb-10 border-b pb-8"
        style={{ borderColor: "var(--color-border-warm)" }}
      >
        <p
          className="mb-1 text-xs font-medium uppercase tracking-widest"
          style={{ color: "var(--color-text-muted)" }}
        >
          Category
        </p>
        <h1
          className="font-serif text-3xl font-normal"
          style={{ color: "var(--color-text-primary)" }}
        >
          {category.name}の記事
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
        pathname={pathname}
      />
    </div>
  );
}
