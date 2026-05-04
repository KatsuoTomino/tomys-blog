import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { format } from "date-fns";
import { ja } from "date-fns/locale";

import { ArticleBody } from "@/components/blog/ArticleBody";
import { CategoryBadge } from "@/components/blog/CategoryBadge";
import { ArticleJsonLd } from "@/components/seo/ArticleJsonLd";
import { getAllBlogIds, getAdjacentBlogs, getBlog } from "@/lib/microcms";
import { defaultOgImagePath } from "@/lib/site";

/** ISR: 60 秒ごとに再検証 */
export const revalidate = 60;

type Props = { params: Promise<{ id: string }> };

/* ─── generateStaticParams ─────────────────────────── */
export async function generateStaticParams() {
  const ids = await getAllBlogIds();
  return ids.map((id) => ({ id }));
}

/* ─── generateMetadata ─────────────────────────────── */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const blog = await getBlog(id);
  if (!blog) return { title: "記事が見つかりません" };

  const description = blog.description ?? blog.title;
  const path = `/blog/${id}`;
  const ogImage = blog.thumbnail?.url
    ? { url: blog.thumbnail.url, alt: blog.title }
    : { url: defaultOgImagePath, alt: "my notes" };
  return {
    title: blog.title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: blog.title,
      description,
      type: "article",
      publishedTime: blog.publishedAt,
      modifiedTime: blog.revisedAt,
      url: path,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description,
      images: [ogImage.url],
    },
  };
}

/* ─── Page ─────────────────────────────────────────── */
export default async function BlogDetailPage({ params }: Props) {
  const { id } = await params;

  const blog = await getBlog(id);
  if (!blog) notFound();

  const { prev, next } = await getAdjacentBlogs(blog.publishedAt);

  const date = format(new Date(blog.publishedAt), "yyyy年MM月dd日", {
    locale: ja,
  });

  return (
    <div className="mx-auto max-w-3xl">
      <ArticleJsonLd blog={blog} />
      {/* 1. パンくずリスト */}
      <nav
        aria-label="パンくずリスト"
        className="mb-8 flex items-center gap-2 text-sm"
        style={{ color: "var(--color-text-muted)" }}
      >
        <Link href="/" className="transition-opacity hover:opacity-60">
          ホーム
        </Link>
        <span aria-hidden>/</span>
        <Link href="/blog" className="transition-opacity hover:opacity-60">
          ブログ
        </Link>
        <span aria-hidden>/</span>
        <span
          className="line-clamp-1 max-w-[200px]"
          style={{ color: "var(--color-text-secondary)" }}
        >
          {blog.title}
        </span>
      </nav>

      <article>
        {/* 2. カテゴリバッジ + 公開日 */}
        <div className="mb-4 flex flex-wrap items-center gap-3">
          {blog.categories && (
            <CategoryBadge category={blog.categories} size="md" />
          )}
          <time
            dateTime={blog.publishedAt}
            className="text-sm tabular-nums"
            style={{ color: "var(--color-text-muted)" }}
          >
            {date}
          </time>
        </div>

        {/* 3. 記事タイトル */}
        <h1
          className="mb-8 font-serif text-3xl font-normal leading-snug sm:text-4xl"
          style={{ color: "var(--color-text-primary)" }}
        >
          {blog.title}
        </h1>

        {/* 4. サムネイル画像 */}
        {blog.thumbnail?.url && (
          <div className="relative mb-10 aspect-[16/9] w-full overflow-hidden rounded-xl">
            <Image
              src={blog.thumbnail.url}
              alt={blog.title}
              fill
              unoptimized
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
            />
          </div>
        )}

        {/* 5. タグ一覧 */}
        {blog.tags && blog.tags.length > 0 && (
          <div className="mb-10 flex flex-wrap gap-2">
            {blog.tags.map((tag) => (
              <span
                key={tag.id}
                className="inline-flex items-center rounded-full border px-3 py-0.5 text-xs"
                style={{
                  borderColor: "var(--color-border-warm)",
                  color: "var(--color-text-secondary)",
                  backgroundColor: "var(--color-bg-muted)",
                }}
              >
                # {tag.name}
              </span>
            ))}
          </div>
        )}

        {/* 6. 記事本文 */}
        <ArticleBody content={blog.body} />
      </article>

      {/* 区切り線 */}
      <div
        className="my-16 h-px"
        style={{ backgroundColor: "var(--color-border-warm)" }}
      />

      {/* 7. 前後記事ナビゲーション */}
      <nav
        aria-label="前後の記事"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            href={`/blog/${prev.id}`}
            className="group flex flex-col gap-1 rounded-xl border p-4 transition-colors hover:bg-bg-muted"
            style={{ borderColor: "var(--color-border-warm)" }}
          >
            <span
              className="text-xs"
              style={{ color: "var(--color-text-muted)" }}
            >
              ← 前の記事
            </span>
            <span
              className="line-clamp-2 text-sm font-medium leading-snug transition-opacity group-hover:opacity-70"
              style={{ color: "var(--color-text-primary)" }}
            >
              {prev.title}
            </span>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            href={`/blog/${next.id}`}
            className="group flex flex-col items-end gap-1 rounded-xl border p-4 transition-colors hover:bg-bg-muted sm:col-start-2"
            style={{ borderColor: "var(--color-border-warm)" }}
          >
            <span
              className="text-xs"
              style={{ color: "var(--color-text-muted)" }}
            >
              次の記事 →
            </span>
            <span
              className="line-clamp-2 text-right text-sm font-medium leading-snug transition-opacity group-hover:opacity-70"
              style={{ color: "var(--color-text-primary)" }}
            >
              {next.title}
            </span>
          </Link>
        ) : null}
      </nav>
    </div>
  );
}
