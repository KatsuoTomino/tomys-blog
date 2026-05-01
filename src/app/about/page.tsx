import type { Metadata } from "next";
import { AboutContent } from "@/components/about/AboutContent";
import { defaultOgImagePath } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: "プロフィール・このブログについて",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About",
    description: "プロフィール・このブログについて",
    url: "/about",
    images: [{ url: defaultOgImagePath, alt: "my notes" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About | my notes",
    description: "プロフィール・このブログについて",
    images: [defaultOgImagePath],
  },
};

export default function AboutPage() {
  return <AboutContent />;
}
