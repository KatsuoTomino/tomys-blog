import type { MetadataRoute } from "next";

import { getAllBlogIds, getCategories } from "@/lib/microcms";
import { getSiteUrl } from "@/lib/site";

/** 検索エンジン向け URL 一覧の再生成間隔（秒） @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap */
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl().origin;

  const staticEntries: MetadataRoute.Sitemap = [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${base}/blog`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${base}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.5,
    },
  ];

  let blogEntries: MetadataRoute.Sitemap = [];
  try {
    const ids = await getAllBlogIds();
    blogEntries = ids.map((id) => ({
      url: `${base}/blog/${id}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));
  } catch {
    // microCMS 未設定・ビルド時 API 失敗時は静的 URL のみ（ローカル検証用）
  }

  let categoryEntries: MetadataRoute.Sitemap = [];
  try {
    const { contents } = await getCategories();
    categoryEntries = contents.map((c) => ({
      url: `${base}/category/${c.slug ?? c.id}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }));
  } catch {
    // 同上
  }

  return [...staticEntries, ...blogEntries, ...categoryEntries];
}
