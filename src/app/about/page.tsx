import type { Metadata } from "next";
import { AboutContent } from "@/components/about/AboutContent";

export const metadata: Metadata = {
  title: "About",
  description: "プロフィール・このブログについて",
};

export default function AboutPage() {
  return <AboutContent />;
}
