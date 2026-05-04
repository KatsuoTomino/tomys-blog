import { getSiteUrl } from "@/lib/site";
import type { Blog } from "@/types/blog";

type ArticleJsonLdProps = {
  blog: Blog;
};

/**
 * Article（BlogPosting）構造化データ。
 * @see https://developers.google.com/search/docs/appearance/structured-data/article
 */
export function ArticleJsonLd({ blog }: ArticleJsonLdProps) {
  const site = getSiteUrl();
  const url = new URL(`/blog/${blog.id}`, site).href;
  const image = blog.thumbnail?.url;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.description ?? blog.title,
    datePublished: blog.publishedAt,
    dateModified: blog.revisedAt ?? blog.updatedAt,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    url,
    ...(image ? { image: [image] } : {}),
    publisher: {
      "@type": "Organization",
      name: "my notes",
      logo: {
        "@type": "ImageObject",
        url: new URL("/icon.png", site).href,
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
