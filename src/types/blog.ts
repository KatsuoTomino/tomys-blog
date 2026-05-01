/** microCMS 画像フィールド（APIレスポンス） */
export type MicroCMSImage = {
  url: string;
  width: number;
  height: number;
};

/** microCMS リスト型コンテンツの共通フィールド */
export type MicroCMSBase = {
  id: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  revisedAt: string;
};

export type Category = MicroCMSBase & {
  name: string;
  slug?: string;  // microCMS に slug フィールドがない場合は id で代替
  color?: string; // カラーキー（work / tech / daily / reading など）
};

export type Tag = MicroCMSBase & {
  name: string;
  slug: string;
};

export type Blog = MicroCMSBase & {
  title: string;
  /** リッチエディタ（HTML） */
  body: string;
  /** 記事概要 */
  description?: string;
  thumbnail?: MicroCMSImage;
  /** microCMS フィールド名は "categories"（単数ではなく複数形） */
  categories?: Category;
  tags?: Tag[];
};

export type BlogListResponse = {
  contents: Blog[];
  totalCount: number;
  offset: number;
  limit: number;
};
