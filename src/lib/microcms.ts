import {
  createClient,
  type CustomRequestInit,
  type MicroCMSQueries,
} from "microcms-js-sdk";

import type { Blog, BlogListResponse, Category, Tag } from "@/types/blog";

const BLOG_ENDPOINT = "articles" as const;
const CATEGORY_ENDPOINT = "categories" as const;
const TAG_ENDPOINT = "tags" as const;

function requireEnv(name: "MICROCMS_SERVICE_DOMAIN" | "MICROCMS_API_KEY"): string {
  const value = process.env[name];
  if (value === undefined || value === "") {
    throw new Error(`${name} is not defined`);
  }
  return value;
}

/** 環境変数未設定など、起動時に放置できない設定エラー */
function isConfigError(e: unknown): boolean {
  return (
    e instanceof Error &&
    (e.message.includes("MICROCMS_SERVICE_DOMAIN") ||
      e.message.includes("MICROCMS_API_KEY"))
  );
}

function logMicrocmsFailure(context: string, error: unknown): void {
  const msg = error instanceof Error ? error.message : String(error);
  console.warn(`[microcms] ${context} failed:`, msg);
}

function getClient() {
  return createClient({
    serviceDomain: requireEnv("MICROCMS_SERVICE_DOMAIN"),
    apiKey: requireEnv("MICROCMS_API_KEY"),
  });
}

/**
 * ISR: 60 秒ごとに再検証。
 * Next.js が fetch に付与する `next` は RequestInit の標準型に無いため、SDK の CustomRequestInit として渡す。
 * @see https://nextjs.org/docs/app/building-your-application/data-fetching/fetching-caching-and-revalidating
 */
function fetchRevalidate60(): CustomRequestInit {
  return { next: { revalidate: 60 } } as CustomRequestInit;
}

/** プレビュー（draftKey）時はキャッシュしない */
function fetchDraftPreview(): CustomRequestInit {
  return { next: { revalidate: 0 } } as CustomRequestInit;
}

const defaultBlogQueries = {
  limit: 9,
  orders: "-publishedAt",
  depth: 2,  // カテゴリ・タグ参照を展開
} as const satisfies Partial<MicroCMSQueries>;

function emptyBlogListResponse(queries?: MicroCMSQueries): BlogListResponse {
  const limit = queries?.limit ?? defaultBlogQueries.limit;
  const offset = queries?.offset ?? 0;
  return { contents: [], totalCount: 0, limit, offset };
}

export type BlogListFetchResult = BlogListResponse & {
  /** API / ネットワーク失敗時に true（空の contents を返している） */
  fetchFailed?: boolean;
};

export async function getBlogs(
  queries?: MicroCMSQueries
): Promise<BlogListFetchResult> {
  try {
    const client = getClient();
    const data = await client.getList<Blog>({
      endpoint: BLOG_ENDPOINT,
      queries: { ...defaultBlogQueries, ...queries },
      customRequestInit: fetchRevalidate60(),
    });
    return data;
  } catch (e) {
    if (isConfigError(e)) throw e;
    logMicrocmsFailure("getBlogs", e);
    return { ...emptyBlogListResponse(queries), fetchFailed: true };
  }
}

/**
 * @param id コンテンツ ID
 * @param draftKey プレビュー用（microCMS の下書きキー）。指定時は `revalidate: 0` で取得
 */
export async function getBlog(
  id: string,
  draftKey?: string
): Promise<Blog | null> {
  try {
    const client = getClient();
    const queries: MicroCMSQueries = { depth: 2 };
    if (draftKey !== undefined && draftKey !== "") {
      queries.draftKey = draftKey;
    }

    return await client.getListDetail<Blog>({
      endpoint: BLOG_ENDPOINT,
      contentId: id,
      queries,
      customRequestInit: draftKey ? fetchDraftPreview() : fetchRevalidate60(),
    });
  } catch (e) {
    if (isConfigError(e)) throw e;
    logMicrocmsFailure("getBlog", e);
    return null;
  }
}

export async function getCategories(): Promise<{ contents: Category[] }> {
  try {
    const client = getClient();
    const res = await client.getList<Category>({
      endpoint: CATEGORY_ENDPOINT,
      customRequestInit: fetchRevalidate60(),
    });
    return { contents: res.contents };
  } catch (e) {
    if (isConfigError(e)) throw e;
    logMicrocmsFailure("getCategories", e);
    return { contents: [] };
  }
}

export async function getAllBlogIds(): Promise<string[]> {
  try {
    const client = getClient();
    return await client.getAllContentIds({
      endpoint: BLOG_ENDPOINT,
      customRequestInit: fetchRevalidate60(),
    });
  } catch (e) {
    if (isConfigError(e)) throw e;
    logMicrocmsFailure("getAllBlogIds", e);
    return [];
  }
}

/**
 * スラッグ（または ID）でカテゴリを 1 件取得。
 * microCMS に slug フィールドがない場合は id で直接取得するフォールバックあり。
 */
export async function getCategoryBySlug(
  slugOrId: string
): Promise<Category | null> {
  try {
    const client = getClient();

    // まず slug フィールドで検索
    const bySlug = await client.getList<Category>({
      endpoint: CATEGORY_ENDPOINT,
      queries: { filters: `slug[equals]${slugOrId}`, limit: 1 },
      customRequestInit: fetchRevalidate60(),
    });
    if (bySlug.contents[0]) return bySlug.contents[0];

    // slug が存在しない場合は ID で直接取得
    try {
      const byId = await client.getListDetail<Category>({
        endpoint: CATEGORY_ENDPOINT,
        contentId: slugOrId,
        customRequestInit: fetchRevalidate60(),
      });
      return byId ?? null;
    } catch {
      return null;
    }
  } catch (e) {
    if (isConfigError(e)) throw e;
    logMicrocmsFailure("getCategoryBySlug", e);
    return null;
  }
}

export async function getTags(): Promise<{ contents: Tag[] }> {
  try {
    const client = getClient();
    const res = await client.getList<Tag>({
      endpoint: TAG_ENDPOINT,
      customRequestInit: fetchRevalidate60(),
    });
    return { contents: res.contents };
  } catch (e) {
    if (isConfigError(e)) throw e;
    logMicrocmsFailure("getTags", e);
    return { contents: [] };
  }
}

/**
 * 前後記事を 1 件ずつ取得
 * - prev: 同じ publishedAt より古い最新 1 件
 * - next: 同じ publishedAt より新しい最古 1 件
 */
export async function getAdjacentBlogs(
  publishedAt: string
): Promise<{ prev: Blog | null; next: Blog | null }> {
  try {
    const client = getClient();
    const [prevRes, nextRes] = await Promise.all([
      client.getList<Blog>({
        endpoint: BLOG_ENDPOINT,
        queries: {
          limit: 1,
          orders: "-publishedAt",
          filters: `publishedAt[less_than]${publishedAt}`,
          fields: ["id", "title", "publishedAt"].join(","),
        },
        customRequestInit: fetchRevalidate60(),
      }),
      client.getList<Blog>({
        endpoint: BLOG_ENDPOINT,
        queries: {
          limit: 1,
          orders: "publishedAt",
          filters: `publishedAt[greater_than]${publishedAt}`,
          fields: ["id", "title", "publishedAt"].join(","),
        },
        customRequestInit: fetchRevalidate60(),
      }),
    ]);
    return {
      prev: prevRes.contents[0] ?? null,
      next: nextRes.contents[0] ?? null,
    };
  } catch (e) {
    if (isConfigError(e)) throw e;
    logMicrocmsFailure("getAdjacentBlogs", e);
    return { prev: null, next: null };
  }
}

/** カテゴリ ID で記事を絞り込み（`getBlogs` のデフォルト limit / orders を継承） */
export async function getBlogsByCategoryId(
  categoryId: string,
  queries?: MicroCMSQueries
): Promise<BlogListFetchResult> {
  return getBlogs({
    filters: `categories[equals]${categoryId}`,
    ...queries,
  });
}
