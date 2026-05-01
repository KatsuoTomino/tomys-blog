import type { Blog } from "@/types/blog";
import { ArticleCard } from "@/components/blog/ArticleCard";
import { cn } from "@/lib/utils";

type ArticleListProps = {
  articles: Blog[];
  className?: string;
};

export function ArticleList({ articles, className }: ArticleListProps) {
  if (articles.length === 0) {
    return (
      <p className="rounded-lg border border-dashed py-12 text-center text-muted-foreground">
        記事がありません。
      </p>
    );
  }

  return (
    <ul className={cn("grid gap-6 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {articles.map((article) => (
        <li key={article.id}>
          <ArticleCard blog={article} />
        </li>
      ))}
    </ul>
  );
}
