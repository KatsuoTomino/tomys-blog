import type { Metadata } from "next";
import { Noto_Sans_JP, Playfair_Display } from "next/font/google";

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { defaultOgImagePath, getSiteUrl } from "@/lib/site";

import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const siteUrl = getSiteUrl();
const siteName = "my notes";
const defaultDescription = "日々の気づきや技術・読書の記録";

/** Search Console 用。Git に載せないため環境変数のみ。未設定時は meta を出さない。 @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata#verification */
const googleSiteVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: defaultDescription,
  /** タブ／ブックマーク用アイコンは `src/app/favicon.ico`・`icon.png`・`apple-icon.png` のファイル規約で付与 @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/app-icons */
  applicationName: siteName,
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName,
    title: siteName,
    description: defaultDescription,
    images: [{ url: defaultOgImagePath, alt: siteName }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description: defaultDescription,
    images: [defaultOgImagePath],
  },
  robots: { index: true, follow: true },
  ...(googleSiteVerification
    ? {
        verification: {
          google: googleSiteVerification,
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${notoSansJP.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
