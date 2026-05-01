/**
 * 本番の絶対 URL（OGP・canonical 等）用。
 * 本番では `NEXT_PUBLIC_SITE_URL`（例: https://example.com）を推奨。
 * @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata#metadatabase
 */
export function getSiteUrl(): URL {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (fromEnv) {
    return new URL(fromEnv.endsWith("/") ? fromEnv.slice(0, -1) : fromEnv);
  }
  if (process.env.VERCEL_URL) {
    return new URL(`https://${process.env.VERCEL_URL}`);
  }
  return new URL("http://localhost:3000");
}

/** OGP / Twitter カード用の共通画像（`src/app/icon.png` → `/icon.png`） */
export const defaultOgImagePath = "/icon.png" as const;
