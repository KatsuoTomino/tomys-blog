import { cn } from "@/lib/utils";

type ArticleBodyProps = {
  content: string;
  className?: string;
};

/**
 * microCMS リッチエディタ HTML を描画。
 * スタイルは globals.css の .article-body で定義。
 * @see https://react.dev/reference/react-dom/components/dangerouslySetInnerHTML
 */
export function ArticleBody({ content, className }: ArticleBodyProps) {
  return (
    <div
      className={cn("article-body", className)}
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
