import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/lib/site";

/** クローラー向けルールと sitemap の場所 @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots */
export default function robots(): MetadataRoute.Robots {
  const site = getSiteUrl();
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${site.origin}/sitemap.xml`,
  };
}
