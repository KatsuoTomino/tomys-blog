import Link from "next/link";
import { cn } from "@/lib/utils";

type PaginationProps = {
  totalCount: number;
  currentPage: number;
  limit?: number;
  /** ページクエリを付与するベース URL。例: `/blog` */
  pathname: string;
  className?: string;
};

function pageHref(pathname: string, page: number): string {
  if (page <= 1) return pathname;
  return `${pathname}?page=${page}`;
}

/**
 * 表示するページ番号の配列を生成。
 * 例: currentPage=5, totalPages=10 → [1, "…", 3,4,5,6,7, "…", 10]
 */
function buildPageList(
  currentPage: number,
  totalPages: number
): (number | "…")[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages: (number | "…")[] = [1];
  const left = Math.max(2, currentPage - 2);
  const right = Math.min(totalPages - 1, currentPage + 2);

  if (left > 2) pages.push("…");
  for (let p = left; p <= right; p++) pages.push(p);
  if (right < totalPages - 1) pages.push("…");
  pages.push(totalPages);
  return pages;
}

export function Pagination({
  totalCount,
  currentPage,
  limit = 9,
  pathname,
  className,
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalCount / limit));
  if (totalPages <= 1) return null;

  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;
  const pageList = buildPageList(currentPage, totalPages);

  /* ── ベーススタイル ── */
  const baseItem =
    "inline-flex h-9 min-w-9 items-center justify-center rounded-lg border px-2 text-sm font-medium transition-colors";

  const activeStyle = {
    backgroundColor: "var(--color-accent-warm)",
    borderColor: "var(--color-accent-warm)",
    color: "#FAFAF8",
  };

  const inactiveStyle = {
    backgroundColor: "var(--color-bg-card)",
    borderColor: "var(--color-border-warm)",
    color: "var(--color-text-secondary)",
  };

  const disabledStyle = {
    backgroundColor: "var(--color-bg-muted)",
    borderColor: "var(--color-border-warm)",
    color: "var(--color-text-muted)",
    pointerEvents: "none" as const,
    opacity: 0.5,
  };

  return (
    <nav
      aria-label="ページネーション"
      className={cn("flex items-center justify-center gap-1.5 flex-wrap", className)}
    >
      {/* 前へ */}
      {hasPrev ? (
        <Link
          href={pageHref(pathname, currentPage - 1)}
          className={baseItem}
          style={inactiveStyle}
          aria-label="前のページへ"
        >
          ←
        </Link>
      ) : (
        <span className={baseItem} style={disabledStyle} aria-hidden>
          ←
        </span>
      )}

      {/* ページ番号 */}
      {pageList.map((p, i) =>
        p === "…" ? (
          <span
            key={`ellipsis-${i}`}
            className="inline-flex h-9 min-w-9 items-center justify-center text-sm"
            style={{ color: "var(--color-text-muted)" }}
            aria-hidden
          >
            …
          </span>
        ) : p === currentPage ? (
          <span
            key={p}
            className={baseItem}
            style={activeStyle}
            aria-current="page"
          >
            {p}
          </span>
        ) : (
          <Link
            key={p}
            href={pageHref(pathname, p)}
            className={cn(baseItem, "hover:bg-bg-muted")}
            style={inactiveStyle}
            aria-label={`${p} ページへ`}
          >
            {p}
          </Link>
        )
      )}

      {/* 次へ */}
      {hasNext ? (
        <Link
          href={pageHref(pathname, currentPage + 1)}
          className={baseItem}
          style={inactiveStyle}
          aria-label="次のページへ"
        >
          →
        </Link>
      ) : (
        <span className={baseItem} style={disabledStyle} aria-hidden>
          →
        </span>
      )}
    </nav>
  );
}
